// 16-битный пиксель-арт движок (60 FPS): кэш слоёв, направленные тени от луны, пре-рендер свечений и параллакс
window.PixelArt = (() => {
  const RAW_SPRITES = {"zhenya_idle":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#96a0b5","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_blink":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSSSSSSSSSO..","..OSSEESSSEESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_walkA":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OSjJJJZZJJJjJO.",".OsjjJJZZJJjjkO.","..OOjjJZZJJjOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"zhenya_walkB":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjSO.",".OkjjJJZZJJjjsO.",".OsOjjJZZJJjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_idle":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_blink":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhHSSSSSSHhHO.",".OHhSEESSSEEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_walkA":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OJjOWdZZGWjJSO.",".OSjOGdJJdGjjSO.",".OsOOjjZZjjOOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_walkB":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJJO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"pine_tall":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":[".........OO.........","........OWWO........",".......OWWWWO.......",".......OwWLLwO......","......OggGLLgOO.....",".....OOgGGLLggOO....","....OWWWGGLGWWWWO...","....OwWggGLLgWwWO...","...OggGGGLGGGggOO...","...OggGGLGLLGggOO...","..OWWWggGGLLgWWWWO..","..OwWWgGGLGGGWWwWO..",".OgggGGLGGLGGgggOO..",".OggGGLLGGGLGGggOO..","OWWWWgGGLLGGGgWWWWO.","OwWWwggGGLGGggwWWwO.",".OgggGGLGGLLGGgggO..",".OOgggGGLLGGGgggOO..","..OOgggGGLGGgggOO...","...OOwggGGggwOOO....",".....OOOtTTOOO......",".......OtTTO........",".......OtTTO........",".......OtTTO........",".......OOOOO........"]},"pine_small":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":["......OO......",".....OWWO.....","....OWWWWO....","....OwLLwO....","...OgGLLGgO...","..OWWGLLGWO...","..OwggGGgwO...",".OggGGLLggO...",".OWggGGLgWO...","OgggGGLGgggO..","OwggGGLLggwO..",".OOggGGLggOO..","..OOgGGggOO...","....OOtTOO....",".....OtTO.....",".....OtTO.....",".....OOOO....."]},"bare_tree":{"palette":{"O":"#18141c","B":"#524b59","b":"#322d38","W":"#eef2f9"},"rows":["....O......O....","...OBO..O.OWO...","..OWBO.OBO.OBO..","..O.OBOOBOOBO...",".....OBBBObO..O.",".O...ObbBOBO.OWO","OWO...ObOBOOOBO.",".OBO..ObBBbOBO..","..OBO.OBbbBBO...","...OBOObBBbO....","....OBBBbbO.....",".....OBbbO......",".....ObBBO......",".....ObBBO......",".....ObBBO......",".....ObBBO......","....ObbBbbO.....","....ObbBbbO.....","....OOOOOOO....."]},"xmas_1":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........YY........",".......YYYY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgRGLGgO.....","....OWWGGLLwWO....","...OggGGLCYggOO...","...OggGGGLGGgOO...","..OWWWgGGPggWWWO..","..OgGRGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGRgWWWO..","OgggGCLGGGGLGgggOO","OggGYGGLGGLGPgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"xmas_2":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........yY........",".......YeeY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgPGLGgO.....","....OWWGGLLwWO....","...OggGGLRYggOO...","...OggGGGLGGgOO...","..OWWWgGGCggWWWO..","..OgGPGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGPgWWWO..","OgggGRLGGGGLGgggOO","OggGYGGLGGLGCgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"lamp":{"palette":{"O":"#14131c","M":"#383d4d","m":"#232633","Y":"#fff1a6","y":"#ffcb47","W":"#eef4fc"},"rows":["....WWW....","...OOOOO...","..OMMMmMO..",".OOMYYYYOO.","..OYYYYyO..","..OYyYYyO..","..OOyyyyO..","...OMmmO...","....OMO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","...OMmMO...","..OMMmmMO..","..OOOOOOO.."]},"snowman":{"palette":{"O":"#18141c","W":"#f5f8fd","w":"#c2cde0","R":"#d93d54","r":"#9e263b","N":"#f28729","B":"#5a3a26","K":"#18141c"},"rows":["....OOOOOO....","...OWWWWWWO...","..OWWKWKWWWO..","..OWWWNNWWWO..","...OwWWWWwO...","...ORRRRRRO...","..OORrRRrrOO..",".BOOWWWWrROOB.","B.OWWKKWWwO.B.","..OWWWWWWWwO..","..OWWWKKWWwO..","..OwwWWWwwOO..","...OwwwwwwO...","....OOOOOO...."]},"cabin_1":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOGPBPBGPPBGPBGGPBPBGPPBGPBGO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"cabin_2":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOBGPBGPBGPBGBBGPBGPBGPBGPBBO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"chest_closed":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OGBBBBBBBBBBGO.",".OGBBBBGGGBBBGO.",".OgggggGYGggggO.",".OBBBBBgKgBBBBO.",".OBbbbbGGGbbbBO.",".OBBBBBBBBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"chest_gold":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OYYYYYYYYYYO..",".OYGGGGGGGGGGYO.",".OYGGgYYYYgGGYO.",".OYGGGGYYGGGGYO.",".OggGGGYYGGGggO.",".OGGGGGgKgGGGGO.",".OGggggGGGgggGO.",".OGGGGGGGGGGGGO.",".OGggggggggggGO.",".OYgGGGGGGGGgYO.","..OOOOOOOOOOOO.."]},"chest_open":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OggGGGGGGGGggO.",".OYYYYYYYYYYYYO.",".OGgYYYYYYYYgGO.",".OBBggggggggBBO.",".OBbbbbbbbbbbBO.",".OBBBBBggBBBBBO.",".OBBBBBgKBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"gift_final":{"palette":{"O":"#18141c","R":"#e83858","r":"#a81e3a","L":"#ff6682","G":"#ffd44d","g":"#cc881c","Y":"#fff4b8"},"rows":[".....OOOO....OOOO.....","....OGYYGO..OGYYGO....","....OGggGO..OGggGO....",".....OGGGOOOGGGGO.....","..OOOOOOGYYYYGOOOOOO..",".ORRRRRROGGGGORRRRRRO.",".OLLLLLLOGGGGOLRLLRLO.",".ORRRRRROGGGGORRRRRRO.",".OrrrrrrOGgggOrrrrrrO.","..OrrrrrOGgggOrrrrrO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OGGGGGOGGGGOGGGGGO..","..OgggggOGgggOgggggO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OrrrrrOGgggOrrrrrO..","..OrrrrrOGgggOrrrrrO..","...OOOOOOOOOOOOOOOO..."]},"signpost":{"palette":{"O":"#18141c","B":"#8f5e3b","b":"#5e3b24","P":"#e8dcc4","W":"#eef3fa","k":"#38313b"},"rows":["..OOWWWWWWWOO..",".OBBBBBBBBBbBO.",".OBPPkPkPPkPBO.",".OBPPkPkPPkPBO.",".OBPPPPPPPPPbO.",".OBbbbbbbbbbBO.","..OOOOObBOOOO..","......OBbO.....","......OBbO.....","......OBbO.....","......OBbO.....","......OOOO....."]},"mailbox":{"palette":{"O":"#18141c","R":"#d93f58","r":"#99253a","W":"#f4f7fc","H":"#ff8ca3","B":"#6b4c3a"},"rows":["..OOOOOOO...",".ORRRRRWWO..","ORRRRRRRWWO.","ORrHHrRRrRO.","ORHHHHHRrrO.","ORrHHHrRrrO.","ORrrrrrRrrO.",".OOOOOOOOO..","....OBO.....","....OBO.....","....OBO.....","....OOO....."]},"bush_berry":{"palette":{"O":"#18141c","G":"#28614e","g":"#194034","W":"#eef3fa","R":"#e0405a"},"rows":["...OOWWWOO....","..OWWGGGWWOO..",".OGGGGRGGGWWO.","OggGRGGGGggGGO","OgggGGGGGGRggO",".OOgggGGgggOO.","...OOOOOOOO..."]},"bush_autumn":{"palette":{"O":"#18141c","A":"#e07b39","a":"#a84a24","Y":"#f5c151","W":"#eef3fa","R":"#d93b50"},"rows":["...OOWWWOO....","..OWWAAAYYOO..",".OAAYAAAAaWWO.","OaaAYAAaAAaaAO","OaaaAARRRaaaAO",".OOaOWWWOOaOO.","...OOOOOOOO..."]},"bench":{"palette":{"O":"#18141c","B":"#8f5b3a","b":"#5e3820","W":"#eef4fc","M":"#353642"},"rows":["..OOWWWWWWWWOO..",".OBBBBBBBBBBBBO.",".ObbbbbbbbbbbbO.",".OBBBBBBBBBBBBO.",".OOWWWWWWWWWWOO.","ObbbbbbbbbbbbbbO",".OMOOOOOOOOOOMO.",".OM..........MO.",".OO..........OO."]},"campfire_1":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":[".....YY.....","....YFFY....","...YFRRFY...","..OFRYYRFO..","..BBRFFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"campfire_2":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":["....YY......","...YFFY.Y...","...FRRFFY...","..OFRYYRFO..","..BBFRFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"cat_1":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO..O.","OCECPCECO.CO","OCWWCWcCO.CO",".OCCCCcOO.CO",".OWWWCCcO.CO",".OCCCCccO.CO",".OcccCCCcOO.","..OO.OOOOO.."]},"cat_2":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO.O..","OCECPCECOcO.","OCWWCWcCOcO.",".OCCCCcOOcO.",".OWWWCCcOcO.",".OCCCCccOcO.",".OcccCCCcO..","..OO.OOOOO.."]},"pumpkin":{"palette":{"O":"#18141c","G":"#3c7a48","P":"#f08024","p":"#b85414","Y":"#fff08a"},"rows":[".....OO.....","....OGGO....","..OOOGOOOO..",".OPpPPPPPpO.","OPpPYpPYpPpO","OPpPPpPPPpPO","OPpPYppYPpPO","OpPppYYppPpO",".OOpPPPPpOO.","..OOOOOOOO.."]},"woodpile":{"palette":{"O":"#18141c","W":"#eef4fc","B":"#825031","b":"#54311c","C":"#c9a67d"},"rows":["..OOWWWWWWOO..",".OWWBBBBBBWWO.","OCCCCOBBBCCCCO","OCbCCOBbOCbCCO","OCCCCObbOCCCCO","ObbbOCCCCObbbO","ObbOCbCCbCObbO","OOOOOOOOOOOOOO"]},"garland_1":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMYMOMRMOMCMOMYMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]},"garland_2":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMCMOMYMOMRMOMCMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]},"spring_tree":{"palette":{"O":"#18141c","P":"#f29cb8","p":"#c76788","L":"#ffd4e4","W":"#fff5f8","T":"#6b4732","t":"#472c1e"},"rows":["......OOOOOOOO......","....OOPPLLLLPPOO....","...OPLWWLLLLWWLPO...","..OPLWLLPPPPLLWLPPO.",".OPLLLPPpPPpPPLLLPO.",".OPWLLPppPPppPLLWPO.","OPLLPPPpPPPPpPPPLLPO","OPpPPpPPPWWPPPpPPpPO","OpPPppPPLLLLPppPPppO","OppPppPPPLPPPppPpppO",".OpppppPPppPPpppppO.","..OOppppppppppppOO..","....OOOOppTTOOOO....",".......OtTTO........",".......OtTTO........",".......OtTTO........","......OOtTTOO.......","......OtTTTtO.......","......OOOOOOO......."]},"autumn_tree":{"palette":{"O":"#18141c","A":"#e6782e","a":"#ad451c","Y":"#f7be43","R":"#d93d48","W":"#eef3fa","T":"#5c3c29","t":"#3d2518"},"rows":["......OOOOOOOO......","....OOYYAAAAYYOO....","...OYYWAAYYAAWYYO...","..OYAAAYARRAYYAAYO..",".OYAAaAARRRRAaAAAYO.",".OAAaaAAARRAAAaaAAO.","OAaAAaAAYAAYAAaAAaAO","OaaAAaaAAYYAAaaAAaaO","OaaaAaaARRRRaaAaaaaO","OaaaaaaaRRRRaaaaaaaO",".OaaaaaaRaaRaaaaaaO.","..OOaaaaaaaaaaaaOO..","....OOOOatTTOOOO....",".......OtTTO........",".......OtTTO........",".......OtTTO........","......OOtTTOO.......","......OtTTTtO.......","......OOOOOOO......."]},"fence":{"palette":{"O":"#18141c","W":"#eef4fc","B":"#8f5d3e","b":"#5e3a24"},"rows":[".OWO........OWO.",".OBO........OBO.","OOBBOOWWWWOOBBOO","OBBBBBBBBBBBBBBO",".ObO........ObO.","OBBBBBBBBBBBBBBO",".ObO........ObO.",".ObO........ObO.",".OOO........OOO."]},"flowers":{"palette":{"G":"#397a4f","g":"#235235","P":"#ff8cb0","Y":"#ffe066","W":"#ffffff","C":"#7ad6f5"},"rows":["..P......C..",".PYP....CWC.","..P..Y...C..",".gGgGYG.gGg.","..G..G...G..",".gGg.gG.gGg."]},"arch_1":{"palette":{"O":"#18141c","B":"#7d4d32","b":"#4f2e1c","G":"#245e49","g":"#173d30","W":"#eef4fc","Y":"#ffe066","R":"#ff5978","C":"#5ce1f5"},"rows":["....OOWWWWWWWWWWWWWWWWWWWWOO....","..OOWWGGGGGGGGGGGGGGGGGGGGWWOO..",".OWGggGYGGGRGGGCGGGYGGGRGGGggWO.",".OGggGGGGGGGGGGGGGGGGGGGGGGGggO.",".OGgOOgGRGGGYGGGCGGGRGGGYGgOOgO.",".OGOO.OOOOOOOOOOOOOOOOOOOO.OOGO.",".OBO..O..................O..OBO.",".OBO..O..................O..OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".ObO........................ObO.",".ObO........................ObO.","OObOO......................OObOO","OOOOO......................OOOOO"]},"arch_2":{"palette":{"O":"#18141c","B":"#7d4d32","b":"#4f2e1c","G":"#245e49","g":"#173d30","W":"#eef4fc","Y":"#ffe066","R":"#ff5978","C":"#5ce1f5"},"rows":["....OOWWWWWWWWWWWWWWWWWWWWOO....","..OOWWGGGGGGGGGGGGGGGGGGGGWWOO..",".OWGggGCGGGYGGGRGGGCGGGYGGGggWO.",".OGggGGGGGGGGGGGGGGGGGGGGGGGggO.",".OGgOOgGYGGGCGGGRGGGYGGGCGgOOgO.",".OGOO.OOOOOOOOOOOOOOOOOOOO.OOGO.",".OBO..O..................O..OBO.",".OBO..O..................O..OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".ObO........................ObO.",".ObO........................ObO.","OObOO......................OObOO","OOOOO......................OOOOO"]},"bday_bouquet":{"palette":{"O":"#18141c","R":"#ff4f79","P":"#ff94b2","p":"#d6335c","W":"#fff5f8","Y":"#ffd954","G":"#2d7a4f","g":"#1b5235","K":"#e8d4b4","k":"#bfa580"},"rows":["....OO....OO....","...OPWO..OWPO...","..OPRROOORRRPO..",".OPWROPRPOYRRPO.",".ORpRORWROPRpRO.",".OGpRROPROORpGO.","..OGGppRRppGGO..","..OgGGGppGGGgO..","...OOKKKKKKOO...","...OKkKKKKkKO...","....OKKYYKKO....","....OKYOOYKO....",".....OKYYKO.....",".....OKkKKO.....",".....OkKKkO.....","......OOOO......"]},"bday_cake_1":{"palette":{"O":"#18141c","Y":"#fff29c","F":"#ff9a2e","C":"#ff6b8b","W":"#fff7f0","w":"#e8d8cc","P":"#ffa6c1","p":"#d96c8e","B":"#f2c68d","R":"#e83858","T":"#8c5838","t":"#5c3721"},"rows":["...Y...Y...Y....","...F...F...F....","...C...C...C....","...W...W...W....","..OOROWWWRWOO...",".OWWWWWWWWWWWWO.",".OWwWWwWWwWWwWO.",".OPPPPPPPPPPPPO.",".OBBBBBBBBBBBBO.",".OPpPPPPPPPPpPO.",".OBBBBBBBBBBBBO.","OOTTTTTTTTTTTTOO",".OOttttttttttOO.","...OOOOOOOOOO..."]},"bday_cake_2":{"palette":{"O":"#18141c","Y":"#fff29c","F":"#ff9a2e","C":"#ff6b8b","W":"#fff7f0","w":"#e8d8cc","P":"#ffa6c1","p":"#d96c8e","B":"#f2c68d","R":"#e83858","T":"#8c5838","t":"#5c3721"},"rows":["....Y.Y.....Y...","...Y...F...Y....","...C...C...C....","...W...W...W....","..OOROWWWRWOO...",".OWWWWWWWWWWWWO.",".OWwWWwWWwWWwWO.",".OPPPPPPPPPPPPO.",".OBBBBBBBBBBBBO.",".OPpPPPPPPPPpPO.",".OBBBBBBBBBBBBO.","OOTTTTTTTTTTTTOO",".OOttttttttttOO.","...OOOOOOOOOO..."]},"bunny_1":{"palette":{"O":"#18141c","W":"#fafcff","w":"#cad4e6","P":"#ff9cb5","E":"#18141c"},"rows":["..OO..OO..",".OWPOOWPO.",".OWWWWWWO.","OOWEWwWWOO","OPWWWWWWwO",".OWWWWWWwO",".OwwWWwwwO","..OO..OO.."]},"bunny_2":{"palette":{"O":"#18141c","W":"#fafcff","w":"#cad4e6","P":"#ff9cb5","E":"#18141c"},"rows":["..OO..OO..",".OWPOOWPO.",".OWWWWWWO.","OOWEWwWWOO","OPWWWWWWwO","OOWWWWWwwO",".OO....OO.",".........."]}};
  const STAMPS = {};
  const SHADOWS = {};
  const GLOWS = {};

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.imageSmoothingEnabled = false;
    return { c, cx };
  }

  function compileSprite(name, def) {
    const h = def.rows.length;
    const w = def.rows[0].length;
    const { c, cx } = makeCanvas(w, h);
    for (let y = 0; y < h; y++) {
      const row = def.rows[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.' || !def.palette[ch]) continue;
        cx.fillStyle = def.palette[ch];
        cx.fillRect(x, y, 1, 1);
      }
    }
    STAMPS[name] = c;

    // Пре-рендер направленной пиксельной тени от луны (наклон влево-вниз, 1 drawImage в 60fps!)
    const shH = Math.max(4, Math.round(h * 0.42));
    const skewX = Math.round(shH * 0.75);
    const shW = w + skewX + 2;
    const { c: sc, cx: scx } = makeCanvas(shW, shH + 1);
    scx.fillStyle = 'rgba(22, 28, 52, 0.34)';
    for (let y = 0; y < h; y++) {
      const row = def.rows[y];
      const distFromBase = h - 1 - y;
      const sy = Math.round(distFromBase * 0.42);
      const shiftX = Math.round(distFromBase * 0.32);
      for (let x = 0; x < w; x++) {
        if (row[x] === '.' || !def.palette[row[x]]) continue;
        if (distFromBase > h * 0.68 && ((x + y) & 1) === 1) continue;
        const sx = x + skewX - shiftX;
        if (sx >= 0 && sx < shW && sy >= 0 && sy <= shH) {
          scx.fillRect(sx, sy, 1, 1);
        }
      }
    }
    SHADOWS[name] = { canvas: sc, anchorX: Math.round(w / 2) + skewX };
  }

  Object.keys(RAW_SPRITES).forEach(k => compileSprite(k, RAW_SPRITES[k]));

  function bakeGlow(key, radius, innerR, colorOuter, colorInner) {
    const size = radius * 2 + 1;
    const { c, cx } = makeCanvas(size, size);
    const r2o = radius * radius;
    const r2i = innerR * innerR;
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > r2o) continue;
        if (d2 <= r2i) {
          if (((dx + dy) & 1) === 0 || d2 <= r2i * 0.45) {
            cx.fillStyle = colorInner;
            cx.fillRect(radius + dx, radius + dy, 1, 1);
          }
        } else if ((dx & 1) === 0 && (dy & 1) === 0) {
          cx.fillStyle = colorOuter;
          cx.fillRect(radius + dx, radius + dy, 1, 1);
        }
      }
    }
    GLOWS[key] = c;
  }

  bakeGlow('lamp_top', 15, 7, 'rgba(255,222,126,0.28)', 'rgba(255,244,176,0.34)');
  bakeGlow('lamp_ground', 18, 9, 'rgba(255,212,118,0.26)', 'rgba(255,232,155,0.24)');
  bakeGlow('fire', 15, 7, 'rgba(255,142,52,0.32)', 'rgba(255,214,112,0.30)');
  bakeGlow('pumpkin', 10, 5, 'rgba(255,172,62,0.28)', 'rgba(255,222,120,0.30)');
  bakeGlow('cabin', 19, 9, 'rgba(255,212,108,0.26)', 'rgba(255,226,136,0.25)');
  bakeGlow('xmas', 17, 8, 'rgba(255,222,124,0.24)', 'rgba(255,244,170,0.24)');
  bakeGlow('arch', 20, 10, 'rgba(255,220,128,0.24)', 'rgba(255,242,170,0.24)');
  bakeGlow('chest', 15, 7, 'rgba(255,212,92,0.30)', 'rgba(255,238,148,0.30)');
  bakeGlow('gift_on', 26, 13, 'rgba(255,108,145,0.40)', 'rgba(255,216,115,0.38)');
  bakeGlow('gift_off', 16, 8, 'rgba(255,226,154,0.22)', 'rgba(255,236,182,0.18)');
  bakeGlow('moon', 17, 10, 'rgba(255,244,198,0.14)', 'rgba(255,248,218,0.20)');
  bakeGlow('bday', 18, 9, 'rgba(255,148,186,0.34)', 'rgba(255,232,150,0.34)');

  function drawGlow(ctx, key, cx, cy, alpha = 1) {
    const g = GLOWS[key];
    if (!g) return;
    if (alpha < 0.99) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.drawImage(g, Math.round(cx - g.width / 2), Math.round(cy - g.height / 2));
      ctx.restore();
    } else {
      ctx.drawImage(g, Math.round(cx - g.width / 2), Math.round(cy - g.height / 2));
    }
  }

  function drawCastShadow(ctx, name, cx, bottomY, alpha = 1) {
    const sh = SHADOWS[name];
    if (!sh) return;
    if (alpha < 0.99) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(sh.canvas, Math.round(cx - sh.anchorX), Math.round(bottomY - 1));
      ctx.restore();
    } else {
      ctx.drawImage(sh.canvas, Math.round(cx - sh.anchorX), Math.round(bottomY - 1));
    }
  }

  function drawStamp(ctx, name, cx, bottomY, flipX = false, castShadow = true) {
    const stamp = STAMPS[name];
    if (!stamp) return;
    if (castShadow) drawCastShadow(ctx, name, cx, bottomY);
    const x = Math.round(cx - stamp.width / 2);
    const y = Math.round(bottomY - stamp.height);
    if (flipX) {
      ctx.save();
      ctx.translate(Math.round(cx), y);
      ctx.scale(-1, 1);
      ctx.drawImage(stamp, Math.round(-stamp.width / 2), 0);
      ctx.restore();
    } else {
      ctx.drawImage(stamp, x, y);
    }
  }

  function drawPixelEllipse(ctx, cx, cy, rx, ry, color) {
    ctx.fillStyle = color;
    const x0 = Math.round(cx);
    const y0 = Math.round(cy);
    for (let dy = -ry; dy <= ry; dy++) {
      const span = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry + 0.01))));
      if (span > 0) ctx.fillRect(x0 - span, y0 + dy, span * 2, 1);
    }
  }

  const LAYER_CACHE = {
    hy: -1,
    mountainTile: null,
    mountainW: 368,
    ridgeTile: null,
    ridgeW: 280,
    ridgeLights: [],
    skyStrips: []
  };

  const SKY_PALETTES = [
    ['#131b30', '#1c2847', '#2b3d66', '#3e527d'],
    ['#181b36', '#282952', '#3d3c6b', '#574e80'],
    ['#101d33', '#1a314f', '#27486b', '#3b6182'],
    ['#1a162e', '#2d2344', '#473357', '#634661'],
    ['#10182e', '#1a284a', '#293c69', '#3f5785']
  ];

  function ensureLayerCache(horizonY) {
    const hy = Math.round(horizonY);
    if (LAYER_CACHE.hy === hy && LAYER_CACHE.mountainTile) return;
    LAYER_CACHE.hy = hy;

    LAYER_CACHE.skyStrips = SKY_PALETTES.map(cols => {
      const { c, cx } = makeCanvas(2, hy + 4);
      const bandH = Math.max(8, Math.ceil((hy + 4) / cols.length));
      for (let i = 0; i < cols.length; i++) {
        const y0 = i * bandH;
        const y1 = Math.min(hy + 3, (i + 1) * bandH);
        cx.fillStyle = cols[i];
        cx.fillRect(0, y0, 2, Math.max(0, y1 - y0));
        if (i > 0 && y0 < hy) {
          cx.fillStyle = cols[i - 1];
          cx.fillRect(i & 1, y0, 1, 1);
          cx.fillRect((i + 1) & 1, y0 + 1, 1, 1);
        }
      }
      return c;
    });

    const mW = LAYER_CACHE.mountainW;
    const mH = 54;
    const { c: mc, cx: mcx } = makeCanvas(mW, mH);
    const peaks = [
      { x: 46, h: 36, hw: 48 },
      { x: 138, h: 46, hw: 58 },
      { x: 230, h: 30, hw: 44 },
      { x: 322, h: 42, hw: 54 }
    ];
    peaks.forEach(pk => {
      for (let r = 0; r < pk.h; r++) {
        const cw = Math.round((r / pk.h) * pk.hw);
        const y = mH - pk.h + r;
        for (const ox of [-mW, 0, mW]) {
          const px = pk.x + ox;
          if (px + cw < 0 || px - cw > mW) continue;
          mcx.fillStyle = '#202b4a';
          mcx.fillRect(px - cw, y, cw, 1);
          mcx.fillStyle = '#2d3f66';
          mcx.fillRect(px, y, cw, 1);
          if (r < pk.h * 0.36) {
            const cap = Math.max(1, cw - (r & 1));
            mcx.fillStyle = '#c5d2e8';
            mcx.fillRect(px - Math.floor(cap * 0.68), y, Math.floor(cap * 0.68), 1);
            mcx.fillStyle = '#edf4fc';
            mcx.fillRect(px, y, cap, 1);
          }
        }
      }
    });
    LAYER_CACHE.mountainTile = mc;

    const rW = LAYER_CACHE.ridgeW;
    const rH = 22;
    const { c: rc, cx: rcx } = makeCanvas(rW, rH);
    rcx.fillStyle = '#1b263b';
    rcx.fillRect(0, rH - 6, rW, 6);
    LAYER_CACHE.ridgeLights = [];
    for (let i = 0; i < rW / 7; i++) {
      const bx = i * 7 + 3;
      const th = 6 + ((i * 17) % 9);
      rcx.fillStyle = i % 3 === 0 ? '#24354f' : '#19263b';
      for (let r = 0; r < th; r++) {
        const hw = Math.floor(r * 0.56) + 1;
        rcx.fillRect(bx - hw, rH - 5 - th + r, hw * 2, 1);
      }
      if ((i * 23) % 13 === 0) {
        LAYER_CACHE.ridgeLights.push({ x: bx, y: rH - 4, seed: i });
      }
    }
    LAYER_CACHE.ridgeTile = rc;
  }

  function drawParallaxBackdrop(ctx, w, h, horizonY, camX, worldW, time) {
    const hy = Math.round(horizonY);
    ensureLayerCache(hy);

    const progress = Math.max(0, Math.min(1, camX / Math.max(1, worldW - w)));
    const pIdx = Math.min(4, Math.floor(progress * 4.2));
    const skyColors = SKY_PALETTES[pIdx];

    const strip = LAYER_CACHE.skyStrips[pIdx];
    ctx.drawImage(strip, 0, 0, 2, hy + 3, 0, 0, w, hy + 3);

    const auroraShift = camX * 0.08;
    for (let x = 0; x < w; x += 4) {
      const wx = x + auroraShift;
      const wave = Math.sin(wx * 0.026 + time * 0.00075) + Math.sin(wx * 0.058 - time * 0.00048) * 0.58;
      if (wave > 0.34) {
        const topY = Math.max(6, Math.round(hy * 0.14 + Math.sin(wx * 0.02) * 7));
        const len = Math.round(10 + (wave - 0.34) * 20);
        ctx.fillStyle = 'rgba(104, 240, 200, 0.14)';
        ctx.fillRect(x, topY, 3, Math.round(len * 0.5));
        ctx.fillStyle = 'rgba(120, 184, 255, 0.10)';
        ctx.fillRect(x, topY + Math.round(len * 0.5), 3, Math.round(len * 0.5));
      }
    }

    const starShift = camX * 0.06;
    const starCount = Math.floor(w / 6);
    for (let i = 0; i < starCount; i++) {
      const sx = Math.floor((((i * 97.13) * w - starShift) % w + w) % w);
      const sy = Math.floor(((i * 41.77) % 1) * Math.max(12, hy - 14));
      const tw = Math.sin(time * 0.0024 + i * 2.3);
      ctx.fillStyle = tw > 0.6 ? '#fff8d4' : (tw > -0.15 ? '#c8d6f5' : '#6c7ba3');
      ctx.fillRect(sx, sy, 1, 1);
      if (i % 14 === 0 && tw > 0.8) {
        ctx.fillStyle = 'rgba(255, 248, 212, 0.55)';
        ctx.fillRect(sx - 1, sy, 3, 1);
        ctx.fillRect(sx, sy - 1, 1, 3);
      }
    }

    const shootCycle = (time % 6800) / 6800;
    if (shootCycle < 0.085) {
      const st = shootCycle / 0.085;
      const sx = Math.round(w * (0.22 + st * 0.38));
      const sy = Math.round(hy * (0.12 + st * 0.36));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx, sy, 2, 2);
      ctx.fillStyle = 'rgba(255, 244, 196, 0.7)';
      ctx.fillRect(sx - 3, sy - 2, 3, 1);
      ctx.fillStyle = 'rgba(255, 244, 196, 0.32)';
      ctx.fillRect(sx - 7, sy - 4, 4, 1);
    }

    const moonX = Math.round(w * 0.82 - (camX * 0.025) % 40);
    const moonY = Math.max(16, Math.round(hy * 0.34));
    drawGlow(ctx, 'moon', moonX, moonY, 0.9 + 0.1 * Math.sin(time * 0.002));
    drawPixelEllipse(ctx, moonX, moonY, 6, 6, '#fff4c6');
    drawPixelEllipse(ctx, moonX + 3, moonY - 1, 5, 5, skyColors[1]);

    const cloudOffset = Math.floor(time * 0.005 - camX * 0.12);
    ctx.fillStyle = 'rgba(92, 108, 148, 0.42)';
    for (let c = 0; c < 4; c++) {
      const span = w + 70;
      const cx = ((((c * 118 + cloudOffset) % span) + span) % span) - 35;
      const cy = Math.max(10, Math.round(hy * (0.24 + (c % 3) * 0.16)));
      ctx.fillRect(cx, cy + 2, 28, 3);
      ctx.fillRect(cx + 5, cy, 18, 3);
      ctx.fillRect(cx + 9, cy - 2, 10, 2);
    }

    const mW = LAYER_CACHE.mountainW;
    const mTile = LAYER_CACHE.mountainTile;
    const mOff = -((Math.floor(camX * 0.18) % mW + mW) % mW);
    for (let x = mOff; x < w; x += mW) {
      ctx.drawImage(mTile, x, hy - mTile.height + 2);
    }

    const rW = LAYER_CACHE.ridgeW;
    const rTile = LAYER_CACHE.ridgeTile;
    const rOff = -((Math.floor(camX * 0.42) % rW + rW) % rW);
    for (let x = rOff; x < w; x += rW) {
      ctx.drawImage(rTile, x, hy - rTile.height + 3);
      for (const lg of LAYER_CACHE.ridgeLights) {
        const lx = x + lg.x;
        if (lx < -2 || lx > w + 2) continue;
        const flick = Math.sin(time * 0.004 + lg.seed) > -0.5;
        ctx.fillStyle = flick ? '#ffd66b' : '#b88332';
        ctx.fillRect(lx, hy - rTile.height + 3 + lg.y, 2, 2);
      }
    }

    ctx.fillStyle = '#c4ccda';
    ctx.fillRect(0, hy + 2, w, h - hy);
    ctx.fillStyle = '#d3dae7';
    ctx.fillRect(0, hy + 2, w, Math.round((h - hy) * 0.24));
    ctx.fillStyle = '#b4bdd0';
    ctx.fillRect(0, Math.round(h - (h - hy) * 0.22), w, Math.round((h - hy) * 0.24));
    ctx.fillStyle = '#edf2fa';
    ctx.fillRect(0, hy + 1, w, 2);
    ctx.fillStyle = 'rgba(32, 42, 68, 0.2)';
    ctx.fillRect(0, hy + 3, w, 3);

    const driftStep = 88;
    const d0 = Math.floor(camX / driftStep) - 1;
    const d1 = Math.ceil((camX + w) / driftStep) + 1;
    for (let i = d0; i <= d1; i++) {
      const dx = Math.round(i * driftStep + ((Math.abs(i * 31) % 28) - 14) - camX);
      const dy = Math.round(hy + 15 + (Math.abs(i * 47) % Math.max(20, h - hy - 30)));
      const rx = 20 + (Math.abs(i * 13) % 15);
      drawPixelEllipse(ctx, dx - 2, dy + 2, rx, 5, '#acb5c9');
      drawPixelEllipse(ctx, dx, dy, rx - 2, 4, '#dfe5f2');
    }

    const sparkStep = 28;
    const s0 = Math.floor(camX / sparkStep);
    const s1 = Math.ceil((camX + w) / sparkStep);
    for (let i = s0; i <= s1; i++) {
      const sx = Math.round(i * sparkStep + (Math.abs(i * 19) % 18) - camX);
      const sy = Math.round(hy + 8 + (Math.abs(i * 71) % Math.max(16, h - hy - 14)));
      const blink = Math.sin(time * 0.0038 + i * 1.9) > 0.72;
      ctx.fillStyle = blink ? '#ffffff' : '#aab3c7';
      ctx.fillRect(sx, sy, 1, 1);
    }
  }

  function drawCreekAndBridge(ctx, bridgeX, bridgeY, horizonY, bufH, time) {
    const bx = Math.round(bridgeX);
    const by = Math.round(bridgeY);

    for (let y = Math.round(horizonY + 3); y < bufH; y++) {
      const sway = Math.round(Math.sin(y * 0.045) * 6);
      const cx = bx + sway;
      const halfW = 8 + Math.floor((y - horizonY) * 0.025);
      ctx.fillStyle = '#eef3fa';
      ctx.fillRect(cx - halfW - 2, y, halfW * 2 + 4, 1);
      ctx.fillStyle = '#5c93b5';
      ctx.fillRect(cx - halfW, y, halfW * 2, 1);
      ctx.fillStyle = '#84bedb';
      ctx.fillRect(cx - halfW + 2, y, Math.max(2, halfW * 2 - 4), 1);
      ctx.fillStyle = 'rgba(26, 40, 68, 0.25)';
      ctx.fillRect(cx - halfW, y, 2, 1);
      if ((y + Math.floor(time * 0.015)) % 9 === 0) {
        ctx.fillStyle = '#e6f7ff';
        ctx.fillRect(cx - 3 + ((y * 3) % 5), y, 4, 1);
      }
    }

    const bw = 34;
    const x0 = bx - Math.floor(bw / 2);
    ctx.fillStyle = 'rgba(18, 28, 48, 0.42)';
    ctx.fillRect(x0 - 2, by + 6, bw, 6);

    ctx.fillStyle = '#18141c';
    ctx.fillRect(x0, by - 13, bw, 4);
    ctx.fillStyle = '#8f5d3e';
    ctx.fillRect(x0 + 1, by - 12, bw - 2, 2);
    ctx.fillStyle = '#eef4fc';
    ctx.fillRect(x0 + 2, by - 13, bw - 4, 1);

    ctx.fillStyle = '#18141c';
    ctx.fillRect(x0 - 1, by - 6, bw + 2, 13);
    for (let px = x0; px < x0 + bw; px += 4) {
      ctx.fillStyle = ((px - x0) % 8 === 0) ? '#996644' : '#855537';
      ctx.fillRect(px, by - 5, 3, 11);
      ctx.fillStyle = '#5c3822';
      ctx.fillRect(px + 3, by - 5, 1, 11);
    }

    [x0 + 1, x0 + 11, x0 + 21, x0 + bw - 4].forEach(px => {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(px, by - 15, 4, 21);
      ctx.fillStyle = '#6e4329';
      ctx.fillRect(px + 1, by - 14, 2, 19);
      ctx.fillStyle = '#eef4fc';
      ctx.fillRect(px, by - 15, 4, 2);
    });
  }

  function drawIcePond(ctx, cx, cy, time) {
    drawPixelEllipse(ctx, cx - 2, cy + 2, 21, 8, 'rgba(30, 42, 68, 0.22)');
    drawPixelEllipse(ctx, cx, cy, 20, 8, '#eef3fa');
    drawPixelEllipse(ctx, cx, cy, 18, 6, '#75acc8');
    drawPixelEllipse(ctx, cx - 2, cy - 1, 14, 4, '#9fd0e8');
    ctx.fillStyle = '#eaf8ff';
    const shimmer = Math.round(Math.sin(time * 0.003) * 2);
    ctx.fillRect(cx - 8 + shimmer, cy - 2, 6, 1);
    ctx.fillRect(cx - 5, cy - 1, 2, 1);
    ctx.fillRect(cx + 3 - shimmer, cy + 1, 6, 1);
  }

  function drawRoad(ctx, samples, camX, bufW, visitedCount) {
    if (!samples || samples.length < 2) return;

    const startX = samples[0].x;
    const iMin = Math.max(0, Math.floor((camX - 24 - startX) / 2));
    const iMax = Math.min(samples.length - 1, Math.ceil((camX + bufW + 24 - startX) / 2));

    for (let i = iMin; i <= iMax; i += 2) {
      const sx = Math.round(samples[i].x - camX);
      const sy = Math.round(samples[i].y);
      ctx.fillStyle = '#e9eef7';
      ctx.fillRect(sx - 4, sy - 9, 9, 18);
      ctx.fillStyle = '#a7b1c7';
      ctx.fillRect(sx - 4, sy - 7, 9, 14);
      ctx.fillStyle = 'rgba(32, 42, 68, 0.16)';
      ctx.fillRect(sx - 4, sy - 7, 9, 2);
    }

    const firstTile = Math.floor(iMin / 4) * 4;
    for (let i = firstTile; i <= iMax; i += 4) {
      if (i < 0 || i >= samples.length) continue;
      const pt = samples[i];
      const idx = i >> 2;
      const sx = Math.round(pt.x - camX);
      const sy = Math.round(pt.y + ((idx % 3) - 1) * 1.1);

      const isLit = pt.segmentIdx < visitedCount;
      const outline = isLit ? '#7a5923' : '#616678';
      const fill = isLit ? '#f2dc9b' : '#d8d4ca';
      const top = isLit ? '#fff4cf' : '#eeeae0';

      const w = (idx & 1) === 0 ? 6 : 5;
      ctx.fillStyle = outline;
      ctx.fillRect(sx - (w >> 1) - 1, sy - 2, w + 2, 5);
      ctx.fillStyle = fill;
      ctx.fillRect(sx - (w >> 1), sy - 1, w, 3);
      ctx.fillStyle = top;
      ctx.fillRect(sx - (w >> 1), sy - 1, w, 1);
    }
  }

  function drawLabelTag(ctx, text, cx, topY, bg = '#f6eedb', fg = '#18141c') {
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const w = Math.max(28, Math.ceil(ctx.measureText(text).width) + 6);
    const h = 11;
    const x = Math.round(cx - w / 2);
    const y = Math.round(topY);
    ctx.fillStyle = 'rgba(18, 20, 32, 0.45)';
    ctx.fillRect(x, y + h + 1, w + 2, 2);
    ctx.fillStyle = '#18141c';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fg;
    ctx.fillText(text, Math.round(cx), y + 6);
  }

  function drawCheckpoint(ctx, screenX, screenY, node, state, time) {
    const x = Math.round(screenX);
    const y = Math.round(screenY);
    const { visited, hovered, isNext, locked, hasVoice, photoCount, isReal } = state;

    drawPixelEllipse(ctx, x, y + 1, 9, 3, 'rgba(26, 30, 48, 0.38)');

    if (isNext || hovered) {
      const pulse = 0.78 + 0.22 * Math.sin(time * 0.0055);
      drawGlow(ctx, 'chest', x, y - 5, pulse);
    }

    const lift = hovered ? -2 : (isNext && Math.sin(time * 0.006) > 0.3 ? -1 : 0);
    const spriteName = visited ? 'chest_open' : (isNext ? 'chest_gold' : 'chest_closed');
    drawCastShadow(ctx, spriteName, x, y);
    drawStamp(ctx, spriteName, x, y + lift, false, false);

    if (isNext) {
      const ay = y - 17 + Math.round(Math.sin(time * 0.008) * 2);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x - 3, ay - 3, 7, 3);
      ctx.fillRect(x - 2, ay, 5, 2);
      ctx.fillRect(x - 1, ay + 2, 3, 2);
      ctx.fillStyle = '#ffd44d';
      ctx.fillRect(x - 2, ay - 2, 5, 2);
      ctx.fillRect(x - 1, ay, 3, 2);
      ctx.fillRect(x, ay + 2, 1, 1);
    }

    if (hasVoice) {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x - 10, y - 14 + lift, 5, 5);
      ctx.fillStyle = '#4be0dc';
      ctx.fillRect(x - 9, y - 13 + lift, 3, 3);
    }

    if (visited) {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x + 5, y - 14 + lift, 6, 6);
      ctx.fillStyle = '#5cd664';
      ctx.fillRect(x + 6, y - 13 + lift, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 6, y - 11 + lift, 1, 1);
      ctx.fillRect(x + 7, y - 10 + lift, 1, 1);
      ctx.fillRect(x + 8, y - 11 + lift, 1, 1);
      ctx.fillRect(x + 9, y - 12 + lift, 1, 1);
    } else if (isReal && photoCount > 0) {
      const label = photoCount > 99 ? '99' : String(photoCount);
      ctx.font = 'bold 8px monospace';
      const tw = Math.max(9, Math.ceil(ctx.measureText(label).width) + 4);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x + 4, y - 16 + lift, tw + 2, 10);
      ctx.fillStyle = '#ffcb3c';
      ctx.fillRect(x + 5, y - 15 + lift, tw, 8);
      ctx.fillStyle = '#18141c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + 5 + tw / 2, y - 10.5 + lift);
    }

    const tagBg = isNext ? '#ffcb3c' : (visited ? '#cfe8be' : (locked ? '#dfd7c5' : '#f6eedb'));
    const tagFg = locked && !isNext ? '#5c5554' : '#18141c';
    drawLabelTag(ctx, node.shortName, x, y + 6, tagBg, tagFg);
  }

  function drawFinalGift(ctx, screenX, screenY, unlocked, hovered, time) {
    const x = Math.round(screenX);
    const y = Math.round(screenY);
    drawPixelEllipse(ctx, x, y + 1, 13, 4, 'rgba(26, 28, 46, 0.42)');

    const pulse = 0.8 + 0.2 * Math.sin(time * 0.005);
    drawGlow(ctx, unlocked ? 'gift_on' : 'gift_off', x, y - 9, pulse);

    const bounce = hovered ? -2 : (unlocked ? Math.round(Math.sin(time * 0.006) * 1.2) : 0);
    drawCastShadow(ctx, 'gift_final', x, y);
    drawStamp(ctx, 'gift_final', x, y + bounce, false, false);

    if (unlocked) {
      for (let i = 0; i < 4; i++) {
        const ang = time * 0.003 + i * (Math.PI / 2);
        const sx = Math.round(x + Math.cos(ang) * 16);
        const sy = Math.round(y - 10 + Math.sin(ang) * 8);
        ctx.fillStyle = i % 2 === 0 ? '#fff6bd' : '#ff98b3';
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    drawLabelTag(ctx, 'ФИНАЛ', x, y + 7, unlocked ? '#ff6b86' : '#e6dac0', unlocked ? '#fff' : '#18141c');
  }

  function drawCharacter(ctx, person, cx, bottomY, dir, walkStep4, isWalking, time, nameOffsetX = 0, extraY = 0) {
    const x = Math.round(cx);
    const y = Math.round(bottomY);
    drawPixelEllipse(ctx, x, y + 1, 6, 2, 'rgba(22, 28, 48, 0.42)');

    const seed = person === 'ulyana' ? 1400 : 0;
    const isBlink = !isWalking && ((Math.floor(time + seed) % 3800) < 150);

    let bob = 0;
    let frame = `${person}_idle`;
    if (isWalking) {
      const m = walkStep4 % 4;
      if (m === 1) { frame = `${person}_walkA`; bob = -1; }
      else if (m === 3) { frame = `${person}_walkB`; bob = -1; }
      else { frame = `${person}_idle`; bob = 0; }
    } else if (isBlink) {
      frame = `${person}_blink`;
    } else if (Math.sin(time * 0.004 + seed) > 0.65) {
      bob = -1;
    }

    drawCastShadow(ctx, frame, x, y, 0.85);
    drawStamp(ctx, frame, x, y + bob + Math.round(extraY), dir < 0, false);

    const breath = ((time + seed * 1.4) % 4200) / 1000;
    if (breath < 0.85) {
      const bx = x + (dir < 0 ? -6 : 6) + Math.round(breath * (dir < 0 ? -3 : 3));
      const by = y - 15 - Math.round(breath * 4);
      ctx.fillStyle = breath < 0.45 ? 'rgba(255, 255, 255, 0.75)' : 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(bx, by, 2, 2);
    }

    const name = person === 'ulyana' ? 'Ульяна' : 'Женя';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const nx = x + Math.round(nameOffsetX);
    const ny = y - (person === 'ulyana' ? 25 : 26) + bob + Math.round(extraY);
    ctx.fillStyle = '#18141c';
    ctx.fillText(name, nx - 1, ny);
    ctx.fillText(name, nx + 1, ny);
    ctx.fillText(name, nx, ny - 1);
    ctx.fillText(name, nx, ny + 1);
    ctx.fillStyle = '#fffdf6';
    ctx.fillText(name, nx, ny);
  }

  function drawSpeechBubble(ctx, text, speakerX, bottomY, maxW, who = 'zhenya') {
    if (!text) return;
    ctx.font = '8px "Press Start 2P", monospace';
    const words = text.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(cand).width > maxW - 14 && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = cand;
      }
    }
    if (cur) lines.push(cur);

    const lineH = 11;
    const textW = Math.max(...lines.map(l => ctx.measureText(l).width));
    const bw = Math.min(maxW, Math.ceil(textW) + 14);
    const bh = lines.length * lineH + 9;
    const x = Math.round(Math.max(4, Math.min(ctx.canvas.width - bw - 4, speakerX - bw / 2)));
    const y = Math.round(Math.max(4, bottomY - bh - 6));

    ctx.fillStyle = 'rgba(18, 20, 34, 0.42)';
    ctx.fillRect(x + 2, y + 2, bw + 1, bh + 1);

    ctx.fillStyle = '#18141c';
    ctx.fillRect(x - 1, y, bw + 2, bh);
    ctx.fillRect(x, y - 1, bw, bh + 2);
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(x, y, bw, bh);

    ctx.fillStyle = who === 'ulyana' ? '#ff85a2' : '#73b3ff';
    ctx.fillRect(x, y, bw, 2);

    const tx = Math.round(Math.max(x + 6, Math.min(x + bw - 8, speakerX)));
    ctx.fillStyle = '#18141c';
    ctx.fillRect(tx - 2, y + bh, 5, 3);
    ctx.fillRect(tx - 1, y + bh + 3, 3, 2);
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(tx - 1, y + bh - 1, 3, 3);
    ctx.fillRect(tx, y + bh + 2, 1, 1);

    ctx.fillStyle = '#18141c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((line, i) => {
      ctx.fillText(line, Math.round(x + bw / 2), y + 5 + i * lineH + 5);
    });
  }

  function drawPetName(ctx, name, cx, topY, color = '#ffe0a3') {
    const x = Math.round(cx);
    const y = Math.round(topY);
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = '#18141c';
    ctx.fillText(name, x - 1, y);
    ctx.fillText(name, x + 1, y);
    ctx.fillText(name, x, y - 1);
    ctx.fillText(name, x, y + 1);
    ctx.fillStyle = color;
    ctx.fillText(name, x, y);
  }

  return {
    drawStamp,
    drawCastShadow,
    drawGlow,
    drawPixelEllipse,
    drawParallaxBackdrop,
    drawCreekAndBridge,
    drawIcePond,
    drawRoad,
    drawCheckpoint,
    drawFinalGift,
    drawCharacter,
    drawSpeechBubble,
    drawPetName
  };
})();
