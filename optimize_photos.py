"""
Быстрый скрипт подготовки фоток перед заливкой на GitHub / Cloudflare.
Запусти из корня проекта:
    python optimize_photos.py

Что делает:
1. Проходит по всем папкам photos/01 .. photos/12.
2. Поворачивает фотки правильно по EXIF (чтобы не лежали боком с телефона).
3. Сжимает большие фото до макс. 1280px по длинной стороне в .jpg (качество 84): вес падает в 5-10 раз, и финальное сердце грузится мгновенно на мобильном интернете.
4. Собирает media.json в корень проекта (чтобы сайт вообще не тратил лимит GitHub API и работал на Cloudflare Pages).

Если Pillow не установлен: pip install pillow
(Для .heic с iPhone дополнительно: pip install pillow-heif)
"""

import json
import os
from datetime import datetime, timezone

try:
    from PIL import Image, ImageOps
except ImportError:
    print("Не установлен Pillow! Установи командой: pip install pillow")
    raise SystemExit(1)

try:
    import pillow_heif
    pillow_heif.register_heif_opener()
    HEIF_OK = True
except ImportError:
    HEIF_OK = False

MAX_SIDE = 1280
JPEG_QUALITY = 84
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"}
KEEP_MEDIA_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".mp4", ".webm", ".mov", ".m4v"}
AUDIO_EXTS = {".mp3", ".m4a", ".ogg", ".wav", ".aac", ".opus"}


def main():
    root = os.path.dirname(os.path.abspath(__file__))
    photos_root = os.path.join(root, "photos")
    audio_root = os.path.join(root, "audio")

    optimized = 0
    saved_bytes = 0
    manifest_files = []

    if os.path.isdir(photos_root):
        for m in range(1, 13):
            folder_name = f"{m:02d}"
            mdir = os.path.join(photos_root, folder_name)
            if not os.path.isdir(mdir):
                continue

            for fname in sorted(os.listdir(mdir)):
                if fname.startswith("."):
                    continue
                fpath = os.path.join(mdir, fname)
                if not os.path.isfile(fpath):
                    continue

                base, ext = os.path.splitext(fname)
                low = ext.lower()

                if low in (".heic", ".heif") and not HEIF_OK:
                    print(f"[ПРОПУСК] {folder_name}/{fname}: для .heic установи 'pip install pillow-heif' или сохрани в .jpg")
                    continue

                if low in IMAGE_EXTS:
                    before = os.path.getsize(fpath)
                    try:
                        with Image.open(fpath) as im:
                            im = ImageOps.exif_transpose(im)
                            if im.mode in ("RGBA", "P", "LA"):
                                bg = Image.new("RGB", im.size, (255, 255, 255))
                                bg.paste(im.convert("RGBA"), mask=im.convert("RGBA").split()[-1])
                                im = bg
                            else:
                                im = im.convert("RGB")

                            w, h = im.size
                            if max(w, h) > MAX_SIDE:
                                scale = MAX_SIDE / float(max(w, h))
                                im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)

                            out_name = base + ".jpg"
                            out_path = os.path.join(mdir, out_name)
                            im.save(out_path, "JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True)

                        if out_path != fpath and os.path.exists(fpath):
                            os.remove(fpath)

                        after = os.path.getsize(out_path)
                        saved_bytes += max(0, before - after)
                        optimized += 1
                        manifest_files.append(f"photos/{folder_name}/{out_name}")
                    except Exception as e:
                        print(f"[ОШИБКА] {folder_name}/{fname}: {e}")
                elif low in KEEP_MEDIA_EXTS:
                    manifest_files.append(f"photos/{folder_name}/{fname}")

    if os.path.isdir(audio_root):
        for fname in sorted(os.listdir(audio_root)):
            if fname.startswith("."):
                continue
            fpath = os.path.join(audio_root, fname)
            if os.path.isfile(fpath) and os.path.splitext(fname)[1].lower() in AUDIO_EXTS:
                manifest_files.append(f"audio/{fname}")

    manifest_path = os.path.join(root, "media.json")
    payload = {
        "year": 2026,
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "files": sorted(set(manifest_files)),
    }
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Готово! Сжато фоток: {optimized}, сэкономлено: {saved_bytes / (1024 * 1024):.1f} МБ")
    print(f"Записан media.json ({len(payload['files'])} файлов). Можно заливать в репу!")


if __name__ == "__main__":
    main()
