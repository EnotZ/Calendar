// Настоящий 16-битный пиксель-арт движок: матрицы спрайтов, кэширование и попиксельный зимний мир
window.PixelArt = (() => {
  const RAW_SPRITES = {"zhenya_idle":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#96a0b5","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_blink":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSSSSSSSSSO..","..OSSEESSSEESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_walkA":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OSjJJJZZJJJjJO.",".OsjjJJZZJJjjkO.","..OOjjJZZJJjOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"zhenya_walkB":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjSO.",".OkjjJJZZJJjjsO.",".OsOjjJZZJJjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_idle":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_blink":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhHSSSSSSHhHO.",".OHhSEESSSEEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_walkA":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OJjOWdZZGWjJSO.",".OSjOGdJJdGjjSO.",".OsOOjjZZjjOOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_walkB":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJJO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"pine_tall":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":[".........OO.........","........OWWO........",".......OWWWWO.......",".......OwWLLwO......","......OggGLLgOO.....",".....OOgGGLLggOO....","....OWWWGGLGWWWWO...","....OwWggGLLgWwWO...","...OggGGGLGGGggOO...","...OggGGLGLLGggOO...","..OWWWggGGLLgWWWWO..","..OwWWgGGLGGGWWwWO..",".OgggGGLGGLGGgggOO..",".OggGGLLGGGLGGggOO..","OWWWWgGGLLGGGgWWWWO.","OwWWwggGGLGGggwWWwO.",".OgggGGLGGLLGGgggO..",".OOgggGGLLGGGgggOO..","..OOgggGGLGGgggOO...","...OOwggGGggwOOO....",".....OOOtTTOOO......",".......OtTTO........",".......OtTTO........",".......OtTTO........",".......OOOOO........"]},"pine_small":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":["......OO......",".....OWWO.....","....OWWWWO....","....OwLLwO....","...OgGLLGgO...","..OWWGLLGWO...","..OwggGGgwO...",".OggGGLLggO...",".OWggGGLgWO...","OgggGGLGgggO..","OwggGGLLggwO..",".OOggGGLggOO..","..OOgGGggOO...","....OOtTOO....",".....OtTO.....",".....OtTO.....",".....OOOO....."]},"bare_tree":{"palette":{"O":"#18141c","B":"#524b59","b":"#322d38","W":"#eef2f9"},"rows":["....O......O....","...OBO..O.OWO...","..OWBO.OBO.OBO..","..O.OBOOBOOBO...",".....OBBBObO..O.",".O...ObbBOBO.OWO","OWO...ObOBOOOBO.",".OBO..ObBBbOBO..","..OBO.OBbbBBO...","...OBOObBBbO....","....OBBBbbO.....",".....OBbbO......",".....ObBBO......",".....ObBBO......",".....ObBBO......",".....ObBBO......","....ObbBbbO.....","....ObbBbbO.....","....OOOOOOO....."]},"xmas_1":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........YY........",".......YYYY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgRGLGgO.....","....OWWGGLLwWO....","...OggGGLCYggOO...","...OggGGGLGGgOO...","..OWWWgGGPggWWWO..","..OgGRGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGRgWWWO..","OgggGCLGGGGLGgggOO","OggGYGGLGGLGPgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"xmas_2":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........yY........",".......YeeY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgPGLGgO.....","....OWWGGLLwWO....","...OggGGLRYggOO...","...OggGGGLGGgOO...","..OWWWgGGCggWWWO..","..OgGPGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGPgWWWO..","OgggGRLGGGGLGgggOO","OggGYGGLGGLGCgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"lamp":{"palette":{"O":"#14131c","M":"#383d4d","m":"#232633","Y":"#fff1a6","y":"#ffcb47","W":"#eef4fc"},"rows":["....WWW....","...OOOOO...","..OMMMmMO..",".OOMYYYYOO.","..OYYYYyO..","..OYyYYyO..","..OOyyyyO..","...OMmmO...","....OMO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","...OMmMO...","..OMMmmMO..","..OOOOOOO.."]},"snowman":{"palette":{"O":"#18141c","W":"#f5f8fd","w":"#c2cde0","R":"#d93d54","r":"#9e263b","N":"#f28729","B":"#5a3a26","K":"#18141c"},"rows":["....OOOOOO....","...OWWWWWWO...","..OWWKWKWWWO..","..OWWWNNWWWO..","...OwWWWWwO...","...ORRRRRRO...","..OORrRRrrOO..",".BOOWWWWrROOB.","B.OWWKKWWwO.B.","..OWWWWWWWwO..","..OWWWKKWWwO..","..OwwWWWwwOO..","...OwwwwwwO...","....OOOOOO...."]},"cabin_1":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOGPBPBGPPBGPBGGPBPBGPPBGPBGO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"cabin_2":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOBGPBGPBGPBGBBGPBGPBGPBGPBBO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"chest_closed":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OGBBBBBBBBBBGO.",".OGBBBBGGGBBBGO.",".OgggggGYGggggO.",".OBBBBBgKgBBBBO.",".OBbbbbGGGbbbBO.",".OBBBBBBBBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"chest_gold":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OYYYYYYYYYYO..",".OYGGGGGGGGGGYO.",".OYGGgYYYYgGGYO.",".OYGGGGYYGGGGYO.",".OggGGGYYGGGggO.",".OGGGGGgKgGGGGO.",".OGggggGGGgggGO.",".OGGGGGGGGGGGGO.",".OGggggggggggGO.",".OYgGGGGGGGGgYO.","..OOOOOOOOOOOO.."]},"chest_open":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OggGGGGGGGGggO.",".OYYYYYYYYYYYYO.",".OGgYYYYYYYYgGO.",".OBBggggggggBBO.",".OBbbbbbbbbbbBO.",".OBBBBBggBBBBBO.",".OBBBBBgKBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"gift_final":{"palette":{"O":"#18141c","R":"#e83858","r":"#a81e3a","L":"#ff6682","G":"#ffd44d","g":"#cc881c","Y":"#fff4b8"},"rows":[".....OOOO....OOOO.....","....OGYYGO..OGYYGO....","....OGggGO..OGggGO....",".....OGGGOOOGGGGO.....","..OOOOOOGYYYYGOOOOOO..",".ORRRRRROGGGGORRRRRRO.",".OLLLLLLOGGGGOLRLLRLO.",".ORRRRRROGGGGORRRRRRO.",".OrrrrrrOGgggOrrrrrrO.","..OrrrrrOGgggOrrrrrO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OGGGGGOGGGGOGGGGGO..","..OgggggOGgggOgggggO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OrrrrrOGgggOrrrrrO..","..OrrrrrOGgggOrrrrrO..","...OOOOOOOOOOOOOOOO..."]},"signpost":{"palette":{"O":"#18141c","B":"#8f5e3b","b":"#5e3b24","P":"#e8dcc4","W":"#eef3fa","k":"#38313b"},"rows":["..OOWWWWWWWOO..",".OBBBBBBBBBbBO.",".OBPPkPkPPkPBO.",".OBPPkPkPPkPBO.",".OBPPPPPPPPPbO.",".OBbbbbbbbbbBO.","..OOOOObBOOOO..","......OBbO.....","......OBbO.....","......OBbO.....","......OBbO.....","......OOOO....."]},"mailbox":{"palette":{"O":"#18141c","R":"#d93f58","r":"#99253a","W":"#f4f7fc","H":"#ff8ca3","B":"#6b4c3a"},"rows":["..OOOOOOO...",".ORRRRRWWO..","ORRRRRRRWWO.","ORrHHrRRrRO.","ORHHHHHRrrO.","ORrHHHrRrrO.","ORrrrrrRrrO.",".OOOOOOOOO..","....OBO.....","....OBO.....","....OBO.....","....OOO....."]},"bush_berry":{"palette":{"O":"#18141c","G":"#28614e","g":"#194034","W":"#eef3fa","R":"#e0405a"},"rows":["...OOWWWOO....","..OWWGGGWWOO..",".OGGGGRGGGWWO.","OggGRGGGGggGGO","OgggGGGGGGRggO",".OOgggGGgggOO.","...OOOOOOOO..."]},"bush_autumn":{"palette":{"O":"#18141c","A":"#e07b39","a":"#a84a24","Y":"#f5c151","W":"#eef3fa","R":"#d93b50"},"rows":["...OOWWWOO....","..OWWAAAYYOO..",".OAAYAAAAaWWO.","OaaAYAAaAAaaAO","OaaaAARRRaaaAO",".OOaOWWWOOaOO.","...OOOOOOOO..."]},"bench":{"palette":{"O":"#18141c","B":"#8f5b3a","b":"#5e3820","W":"#eef4fc","M":"#353642"},"rows":["..OOWWWWWWWWOO..",".OBBBBBBBBBBBBO.",".ObbbbbbbbbbbbO.",".OBBBBBBBBBBBBO.",".OOWWWWWWWWWWOO.","ObbbbbbbbbbbbbbO",".OMOOOOOOOOOOMO.",".OM..........MO.",".OO..........OO."]},"campfire_1":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":[".....YY.....","....YFFY....","...YFRRFY...","..OFRYYRFO..","..BBRFFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"campfire_2":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":["....YY......","...YFFY.Y...","...FRRFFY...","..OFRYYRFO..","..BBFRFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"cat_1":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO..O.","OCECPCECO.CO","OCWWCWcCO.CO",".OCCCCcOO.CO",".OWWWCCcO.CO",".OCCCCccO.CO",".OcccCCCcOO.","..OO.OOOOO.."]},"cat_2":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO.O..","OCECPCECOcO.","OCWWCWcCOcO.",".OCCCCcOOcO.",".OWWWCCcOcO.",".OCCCCccOcO.",".OcccCCCcO..","..OO.OOOOO.."]},"pumpkin":{"palette":{"O":"#18141c","G":"#3c7a48","P":"#f08024","p":"#b85414","Y":"#fff08a"},"rows":[".....OO.....","....OGGO....","..OOOGOOOO..",".OPpPPPPPpO.","OPpPYpPYpPpO","OPpPPpPPPpPO","OPpPYppYPpPO","OpPppYYppPpO",".OOpPPPPpOO.","..OOOOOOOO.."]},"woodpile":{"palette":{"O":"#18141c","W":"#eef4fc","B":"#825031","b":"#54311c","C":"#c9a67d"},"rows":["..OOWWWWWWOO..",".OWWBBBBBBWWO.","OCCCCOBBBCCCCO","OCbCCOBbOCbCCO","OCCCCObbOCCCCO","ObbbOCCCCObbbO","ObbOCbCCbCObbO","OOOOOOOOOOOOOO"]},"garland_1":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMYMOMRMOMCMOMYMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]},"garland_2":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMCMOMYMOMRMOMCMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]}};
  const STAMPS = {};

  function compileSprite(name, def) {
    const h = def.rows.length;
    const w = def.rows[0].length;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const cx = c.getContext('2d');
    cx.imageSmoothingEnabled = false;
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
  }

  Object.keys(RAW_SPRITES).forEach(k => compileSprite(k, RAW_SPRITES[k]));

  // Рисование спрайта по нижней средней точке (якорь "ноги / основание")
  function drawStamp(ctx, name, cx, bottomY, flipX = false) {
    const stamp = STAMPS[name];
    if (!stamp) return;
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

  // Тёплое пиксельное свечение с шахматным дизерингом (без размытых градиентов!)
  function drawDitherGlow(ctx, cx, cy, rOuter, rInner, colorOuter, colorInner) {
    const x0 = Math.round(cx);
    const y0 = Math.round(cy);
    const r2o = rOuter * rOuter;
    const r2i = rInner * rInner;
    for (let dy = -rOuter; dy <= rOuter; dy++) {
      for (let dx = -rOuter; dx <= rOuter; dx++) {
        const d2 = dx * dx + dy * dy;
        if (d2 > r2o) continue;
        if (d2 <= r2i) {
          if ((dx + dy) % 2 === 0 || d2 <= r2i * 0.45) {
            ctx.fillStyle = colorInner;
            ctx.fillRect(x0 + dx, y0 + dy, 1, 1);
          }
        } else if ((dx & 1) === 0 && (dy & 1) === 0) {
          ctx.fillStyle = colorOuter;
          ctx.fillRect(x0 + dx, y0 + dy, 1, 1);
        }
      }
    }
  }

  // Атмосферный зимний фон с мягкой серо-сиреневой палитрой как в видео
  function drawBackdrop(ctx, w, h, horizonY, time) {
    const hy = Math.round(horizonY);

    // 1. Ночное сумеречное небо (ступенчатые полосы + пиксельный дизеринг)
    const skyColors = ['#1b2135', '#252d47', '#333e5e', '#455175'];
    const bandH = Math.max(8, Math.ceil((hy + 4) / skyColors.length));
    for (let i = 0; i < skyColors.length; i++) {
      const yStart = i * bandH;
      const yEnd = Math.min(hy + 2, (i + 1) * bandH);
      ctx.fillStyle = skyColors[i];
      ctx.fillRect(0, yStart, w, Math.max(0, yEnd - yStart));
      if (i > 0 && yStart < hy) {
        ctx.fillStyle = skyColors[i - 1];
        for (let x = 0; x < w; x += 2) {
          ctx.fillRect(x + (i % 2), yStart, 1, 1);
        }
      }
    }

    // 2. Пиксельные звёзды
    const starCount = Math.floor(w / 10);
    for (let i = 0; i < starCount; i++) {
      const sx = Math.floor(((i * 97.13) % 1) * w);
      const sy = Math.floor(((i * 41.77) % 1) * Math.max(10, hy - 14));
      const phase = Math.sin(time * 0.002 + i * 2.1);
      ctx.fillStyle = phase > 0.55 ? '#fff8d6' : (phase > -0.2 ? '#c5d2f2' : '#7381a6');
      ctx.fillRect(sx, sy, 1, 1);
      if (i % 13 === 0 && phase > 0.72) {
        ctx.fillStyle = 'rgba(255, 248, 214, 0.55)';
        ctx.fillRect(sx - 1, sy, 3, 1);
        ctx.fillRect(sx, sy - 1, 1, 3);
      }
    }

    // 3. Пиксельный полумесяц
    const moonX = Math.round(w * 0.86);
    const moonY = Math.max(12, Math.round(hy * 0.42));
    drawPixelEllipse(ctx, moonX, moonY, 6, 6, '#f6ecc4');
    drawPixelEllipse(ctx, moonX + 3, moonY - 1, 5, 5, '#252d47');

    // 4. Медленные плоские пиксельные облака
    const cloudOffset = Math.floor(time * 0.006) % (w + 60);
    ctx.fillStyle = '#3d496b';
    for (let c = 0; c < 3; c++) {
      const cx = ((c * 140 + cloudOffset) % (w + 60)) - 30;
      const cy = Math.max(10, Math.round(hy * (0.28 + (c % 2) * 0.25)));
      ctx.fillRect(cx, cy + 2, 26, 3);
      ctx.fillRect(cx + 4, cy, 16, 3);
      ctx.fillRect(cx + 8, cy - 2, 8, 2);
    }

    // 5. Дальний лес на горизонте (силуэтные пиксельные ёлки)
    ctx.fillStyle = '#243045';
    ctx.fillRect(0, hy - 3, w, 6);
    for (let x = 0; x < w; x += 9) {
      const th = 4 + ((x * 13) % 7);
      const mid = x + 4;
      for (let r = 0; r < th; r++) {
        const hw = Math.floor(r * 0.6) + 1;
        ctx.fillRect(mid - hw, hy - 2 - th + r, hw * 2, 1);
      }
    }

    // 6. Основной снежный покров (мягкий серебристо-сиреневый как в видео!)
    ctx.fillStyle = '#c4c9d6';
    ctx.fillRect(0, hy + 2, w, h - hy);

    // Снежная кромка горизонта
    ctx.fillStyle = '#e5e9f2';
    ctx.fillRect(0, hy + 1, w, 2);
    ctx.fillStyle = '#adb4c4';
    for (let x = 0; x < w; x += 4) {
      if ((x * 7) % 11 > 4) ctx.fillRect(x, hy + 3, 2, 1);
    }

    // 7. Спокойные сугробы (несколько светлых и теневых слоёв для рельефа)
    for (let i = 0; i < 8; i++) {
      const dx = Math.floor(((i * 0.19 + 0.06) % 1) * w);
      const dy = Math.floor(hy + 18 + ((i * 0.27) % 0.85) * (h - hy - 24));
      drawPixelEllipse(ctx, dx, dy + 2, 24 + (i % 3) * 8, 6, '#b4bac9');
      drawPixelEllipse(ctx, dx - 1, dy, 22 + (i % 3) * 8, 5, '#d7dbe6');
    }

    // 8. Крошечные искорки и фактура снега
    for (let i = 0; i < Math.floor((w * h) / 700); i++) {
      const px = Math.floor(((i * 73.17) % 1) * w);
      const py = Math.floor(hy + 6 + ((i * 31.83) % 1) * (h - hy - 10));
      if (i % 4 === 0) {
        const spark = Math.sin(time * 0.003 + i) > 0.72;
        ctx.fillStyle = spark ? '#ffffff' : '#dce1ec';
      } else {
        ctx.fillStyle = '#adb4c4';
      }
      ctx.fillRect(px, py, 1, 1);
    }
  }

  // Замёрзший пиксельный прудик (возле апреля)
  function drawIcePond(ctx, cx, cy) {
    drawPixelEllipse(ctx, cx, cy, 18, 8, '#eef3fa');
    drawPixelEllipse(ctx, cx, cy, 16, 6, '#84b6cf');
    drawPixelEllipse(ctx, cx - 2, cy - 1, 13, 4, '#a2d2e8');
    // Белые пиксельные трещинки/блики льда
    ctx.fillStyle = '#e8f7ff';
    ctx.fillRect(cx - 7, cy - 2, 5, 1);
    ctx.fillRect(cx - 5, cy - 1, 2, 1);
    ctx.fillRect(cx + 3, cy + 1, 6, 1);
  }

  // Каменная пиксельная тропинка из точек-плиток (как в видео)
  function drawStoneTrail(ctx, samples, visitedCount) {
    if (!samples || samples.length < 2) return;
    let lastX = -999;
    let lastY = -999;
    let stepIdx = 0;

    for (let i = 0; i < samples.length; i++) {
      const pt = samples[i];
      const dist = Math.hypot(pt.x - lastX, pt.y - lastY);
      if (dist < 6.5) continue;
      lastX = pt.x;
      lastY = pt.y;
      stepIdx++;

      const sx = Math.round(pt.x);
      const sy = Math.round(pt.y);
      const isLit = pt.segmentIdx < visitedCount;
      const outline = isLit ? '#6e5225' : '#6c6670';
      const fill = isLit ? '#edd89a' : '#d7d1c5';
      const top = isLit ? '#fff1c4' : '#ece7dc';

      const w = stepIdx % 2 === 0 ? 5 : 4;
      const h = 3;
      ctx.fillStyle = outline;
      ctx.fillRect(sx - Math.floor(w / 2) - 1, sy - 1, w + 2, h + 1);
      ctx.fillStyle = fill;
      ctx.fillRect(sx - Math.floor(w / 2), sy, w, h - 1);
      ctx.fillStyle = top;
      ctx.fillRect(sx - Math.floor(w / 2), sy - 1, w, 1);
    }
  }

  // Месячный сундук с пиктограммой состояния и пиксельной табличкой
  function drawCheckpoint(ctx, node, state, time) {
    const x = Math.round(node.x);
    const y = Math.round(node.y);
    const { visited, hovered, isNext, hasVoice, photoCount, isReal } = state;

    // Тень под сундуком
    drawPixelEllipse(ctx, x, y + 1, 9, 3, 'rgba(38, 42, 58, 0.34)');

    if (isNext || hovered) {
      drawDitherGlow(ctx, x, y - 5, 13, 6, 'rgba(255, 212, 92, 0.25)', 'rgba(255, 232, 135, 0.26)');
    }

    const lift = hovered ? -2 : (isNext && Math.sin(time * 0.006) > 0.35 ? -1 : 0);
    const spriteName = visited ? 'chest_open' : (isNext ? 'chest_gold' : 'chest_closed');
    drawStamp(ctx, spriteName, x, y + lift);

    // Прыгающая стрелочка над следующим непройденным месяцем
    if (isNext) {
      const ay = y - 16 + Math.round(Math.sin(time * 0.008) * 2);
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x - 3, ay - 3, 7, 3);
      ctx.fillRect(x - 2, ay, 5, 2);
      ctx.fillRect(x - 1, ay + 2, 3, 2);
      ctx.fillStyle = '#ffd44d';
      ctx.fillRect(x - 2, ay - 2, 5, 2);
      ctx.fillRect(x - 1, ay, 3, 2);
      ctx.fillRect(x, ay + 2, 1, 1);
    }

    // Крошечная бирюзовая пиксельная точка, если есть голосовое
    if (hasVoice) {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x - 9, y - 13 + lift, 5, 5);
      ctx.fillStyle = '#4be0dc';
      ctx.fillRect(x - 8, y - 12 + lift, 3, 3);
    }

    // Маленькая галочка если пройдено, либо число реальных фоток
    if (visited) {
      ctx.fillStyle = '#18141c';
      ctx.fillRect(x + 5, y - 13 + lift, 6, 6);
      ctx.fillStyle = '#5cd664';
      ctx.fillRect(x + 6, y - 12 + lift, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x + 6, y - 10 + lift, 1, 1);
      ctx.fillRect(x + 7, y - 9 + lift, 1, 1);
      ctx.fillRect(x + 8, y - 10 + lift, 1, 1);
      ctx.fillRect(x + 9, y - 11 + lift, 1, 1);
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

    // Пиксельная подпись месяца прямо на снегу
    drawLabelTag(ctx, node.shortName, x, y + 6, isNext ? '#ffcb3c' : (visited ? '#cfe8be' : '#f6eedb'));
  }

  function drawFinalGift(ctx, node, unlocked, hovered, time) {
    const x = Math.round(node.x);
    const y = Math.round(node.y);
    drawPixelEllipse(ctx, x, y + 1, 12, 4, 'rgba(32, 30, 46, 0.38)');

    const glowR = unlocked ? 22 + Math.round(Math.sin(time * 0.005) * 3) : 14;
    drawDitherGlow(
      ctx,
      x,
      y - 9,
      glowR,
      Math.round(glowR * 0.55),
      unlocked ? 'rgba(255, 110, 145, 0.38)' : 'rgba(255, 224, 150, 0.2)',
      unlocked ? 'rgba(255, 212, 110, 0.38)' : 'rgba(255, 232, 175, 0.16)'
    );

    const bounce = hovered ? -2 : (unlocked ? Math.round(Math.sin(time * 0.006) * 1.2) : 0);
    drawStamp(ctx, 'gift_final', x, y + bounce);

    if (unlocked) {
      for (let i = 0; i < 4; i++) {
        const ang = time * 0.003 + i * (Math.PI / 2);
        const sx = Math.round(x + Math.cos(ang) * 15);
        const sy = Math.round(y - 10 + Math.sin(ang) * 8);
        ctx.fillStyle = i % 2 === 0 ? '#fff6bd' : '#ff98b3';
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    drawLabelTag(ctx, unlocked ? 'ФИНАЛ' : 'ФИНАЛ', x, y + 7, unlocked ? '#ff6b86' : '#e6dac0', unlocked ? '#fff' : '#18141c');
  }

  function drawLabelTag(ctx, text, cx, topY, bg = '#f6eedb', fg = '#18141c') {
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const w = Math.max(28, Math.ceil(ctx.measureText(text).width) + 6);
    const h = 11;
    const x = Math.round(cx - w / 2);
    const y = Math.round(topY);
    ctx.fillStyle = '#18141c';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fg;
    ctx.fillText(text, Math.round(cx), y + 6);
  }

  // Персонажи (Женя и Ульяна) с живыми кадрами ходьбы, морганием, паром и именами
  function drawCharacter(ctx, person, cx, bottomY, dir, walkFrame, isWalking, time, nameOffsetX = 0, nameOffsetY = 0) {
    const x = Math.round(cx);
    const y = Math.round(bottomY);
    drawPixelEllipse(ctx, x, y + 1, 6, 2, 'rgba(30, 34, 52, 0.34)');

    const seed = person === 'ulyana' ? 1400 : 0;
    const isBlink = !isWalking && ((Math.floor(time + seed) % 3800) < 150);
    const bob = isWalking ? 0 : (Math.sin(time * 0.004 + seed) > 0.65 ? -1 : 0);

    let frame = `${person}_idle`;
    if (isWalking) frame = walkFrame === 0 ? `${person}_walkA` : `${person}_walkB`;
    else if (isBlink) frame = `${person}_blink`;

    drawStamp(ctx, frame, x, y + bob, dir < 0);

    // Пиксельный пар изо рта на морозе
    const breath = ((time + seed * 1.4) % 4200) / 1000;
    if (breath < 0.85) {
      const bx = x + (dir < 0 ? -6 : 6) + Math.round(breath * (dir < 0 ? -3 : 3));
      const by = y - 15 - Math.round(breath * 4);
      ctx.fillStyle = breath < 0.45 ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(bx, by, 2, 2);
    }

    // Имя над головой (белый пиксель с тёмным контуром, как в видео!)
    const name = person === 'ulyana' ? 'Ульяна' : 'Женя';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const nx = x + Math.round(nameOffsetX);
    const ny = y - (person === 'ulyana' ? 25 : 26) + Math.round(nameOffsetY) + bob;
    ctx.fillStyle = '#18141c';
    ctx.fillText(name, nx - 1, ny);
    ctx.fillText(name, nx + 1, ny);
    ctx.fillText(name, nx, ny - 1);
    ctx.fillText(name, nx, ny + 1);
    ctx.fillStyle = '#fffdf6';
    ctx.fillText(name, nx, ny);
  }

  // Белое пиксельное облачко реплики над парой (как в 00:07!)
  function drawSpeechBubble(ctx, text, cx, bottomY, maxW) {
    if (!text) return;
    ctx.font = '8px "Press Start 2P", monospace';
    const words = text.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const cand = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(cand).width > maxW - 12 && cur) {
        lines.push(cur);
        cur = w;
      } else {
        cur = cand;
      }
    }
    if (cur) lines.push(cur);

    const lineH = 11;
    const textW = Math.max(...lines.map(l => ctx.measureText(l).width));
    const bw = Math.min(maxW, Math.ceil(textW) + 12);
    const bh = lines.length * lineH + 8;
    const x = Math.round(Math.max(4, Math.min(ctx.canvas.width - bw - 4, cx - bw / 2)));
    const y = Math.round(Math.max(4, bottomY - bh - 5));

    // Пиксельный хвостик + тень
    ctx.fillStyle = '#18141c';
    ctx.fillRect(x - 1, y, bw + 2, bh);
    ctx.fillRect(x, y - 1, bw, bh + 2);
    ctx.fillStyle = '#fffdf6';
    ctx.fillRect(x, y, bw, bh);

    // Маленький указатель вниз к героям
    const tx = Math.round(Math.max(x + 6, Math.min(x + bw - 8, cx)));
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
      ctx.fillText(line, Math.round(x + bw / 2), y + 4 + i * lineH + 5.5);
    });
  }

  return {
    drawStamp,
    drawPixelEllipse,
    drawDitherGlow,
    drawBackdrop,
    drawIcePond,
    drawStoneTrail,
    drawCheckpoint,
    drawFinalGift,
    drawCharacter,
    drawSpeechBubble
  };
})();
