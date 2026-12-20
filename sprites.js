// 16-битный пиксель-арт движок с параллаксом, северным сиянием, горами и живой дорогой
window.PixelArt = (() => {
  const RAW_SPRITES = {"zhenya_idle":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#96a0b5","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_blink":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSSSSSSSSSO..","..OSSEESSSEESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjJO.",".OSjjJJZZJJjjSO.",".OsOOjjZZjjOOsO.","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"zhenya_walkA":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OSjJJJZZJJJjJO.",".OsjjJJZZJJjjkO.","..OOjjJZZJJjOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"zhenya_walkB":{"palette":{"O":"#18141c","H":"#8c6142","h":"#5e3d26","l":"#b88c62","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#536e5d","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285"},"rows":["....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHHHHHHlhO.",".OHHHllHHllHHHO.",".OHhHHHHHHHHhHO.",".OHhHlhHHhlHhHO.",".OHhHShhShhHhHO.","..OSSSSSSSSSSO..","..OSSeESSSeESO..","..OSSwESSSwESO..","..OSBSSSSSSBSO..","...OSsSMMSsSO...","...OOOOOOOOOO...","..OjkJJZZJJkjO..",".OjjJJJZZJJJjjO.",".OkJJJJZZJJJJkO.",".OJjJJJZZJJJjSO.",".OkjjJJZZJJjjsO.",".OsOjjJZZJJjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_idle":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_blink":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhHSSSSSSHhHO.",".OHhSEESSSEEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJSO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","...OPPP..PPPO...","...OPPP..PPPO...","..OTttO..OttTO..","..OOOOO..OOOOO.."]},"ulyana_walkA":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OJjOWdZZGWjJSO.",".OSjOGdJJdGjjSO.",".OsOOjjZZjjOOsO.","..OPPPO..OPPPO..","..OppO....OPPPO.",".OTttO....OTttO.",".OOOOO....OOOOO."]},"ulyana_walkB":{"palette":{"O":"#18141c","H":"#9c7150","h":"#69462f","l":"#c29972","S":"#f7d1bd","s":"#e1aa90","B":"#f28c9c","E":"#18141c","w":"#5c3b24","e":"#ffffff","M":"#bc6668","J":"#2a2d38","j":"#191b23","k":"#484e60","Z":"#9aa4b8","P":"#212636","p":"#151824","T":"#1b1a22","t":"#6d7285","G":"#838b99","W":"#eef2f7","d":"#4c5361"},"rows":["................","....OOOOOOOO....","..OOllHHHHllOO..",".OHlHHHhhHHHlhO.",".OHhHlhSShlHhHO.",".OHhHhSSSShHhHO.",".OHhHSSSSSSHhHO.",".OHhSeESSSeEShO.",".OHhSwESSSwEShO.",".OHhSBSSSSSBShO.",".OhHOSSMMSSSOhO.",".OhOGWWGGWWGOhO.",".OOWdGGWWGGdWOO.",".OjOGdWWWWdGOjO.",".OkJOWdJJdWOJkO.",".OJjOGWJJdGOJjO.",".OSjOWdZZGWjJJO.",".OsjOGdJJdGjjsO.","..OOjjjZZjjjOO..","..OPPPO..OPPPO..",".OPPPO....OppO..",".OTttO....OTttO.",".OOOOO....OOOOO."]},"pine_tall":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":[".........OO.........","........OWWO........",".......OWWWWO.......",".......OwWLLwO......","......OggGLLgOO.....",".....OOgGGLLggOO....","....OWWWGGLGWWWWO...","....OwWggGLLgWwWO...","...OggGGGLGGGggOO...","...OggGGLGLLGggOO...","..OWWWggGGLLgWWWWO..","..OwWWgGGLGGGWWwWO..",".OgggGGLGGLGGgggOO..",".OggGGLLGGGLGGggOO..","OWWWWgGGLLGGGgWWWWO.","OwWWwggGGLGGggwWWwO.",".OgggGGLGGLLGGgggO..",".OOgggGGLLGGGgggOO..","..OOgggGGLGGgggOO...","...OOwggGGggwOOO....",".....OOOtTTOOO......",".......OtTTO........",".......OtTTO........",".......OtTTO........",".......OOOOO........"]},"pine_small":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c"},"rows":["......OO......",".....OWWO.....","....OWWWWO....","....OwLLwO....","...OgGLLGgO...","..OWWGLLGWO...","..OwggGGgwO...",".OggGGLLggO...",".OWggGGLgWO...","OgggGGLGgggO..","OwggGGLLggwO..",".OOggGGLggOO..","..OOgGGggOO...","....OOtTOO....",".....OtTO.....",".....OtTO.....",".....OOOO....."]},"bare_tree":{"palette":{"O":"#18141c","B":"#524b59","b":"#322d38","W":"#eef2f9"},"rows":["....O......O....","...OBO..O.OWO...","..OWBO.OBO.OBO..","..O.OBOOBOOBO...",".....OBBBObO..O.",".O...ObbBOBO.OWO","OWO...ObOBOOOBO.",".OBO..ObBBbOBO..","..OBO.OBbbBBO...","...OBOObBBbO....","....OBBBbbO.....",".....OBbbO......",".....ObBBO......",".....ObBBO......",".....ObBBO......",".....ObBBO......","....ObbBbbO.....","....ObbBbbO.....","....OOOOOOO....."]},"xmas_1":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........YY........",".......YYYY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgRGLGgO.....","....OWWGGLLwWO....","...OggGGLCYggOO...","...OggGGGLGGgOO...","..OWWWgGGPggWWWO..","..OgGRGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGRgWWWO..","OgggGCLGGGGLGgggOO","OggGYGGLGGLGPgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"xmas_2":{"palette":{"O":"#141a1d","G":"#1f5343","g":"#15392f","L":"#307058","W":"#eef3fa","w":"#c2cfe0","T":"#63412d","t":"#42291c","Y":"#ffd94a","y":"#f29e26","R":"#e8435e","C":"#4ed4f2","P":"#ff9cc4","e":"#ffffff"},"rows":["........yY........",".......YeeY.......","........yY........",".......OWWO.......","......OggLgO......",".....OgPGLGgO.....","....OWWGGLLwWO....","...OggGGLRYggOO...","...OggGGGLGGgOO...","..OWWWgGGCggWWWO..","..OgGPGGLGGGLgGO..",".OgggGGLGYGGgggO..",".OWWWggGGGPgWWWO..","OgggGRLGGGGLGgggOO","OggGYGGLGGLGCgggOO",".OOgggGGLLGGGggOO.","..OOgggGGLGgggOO..","...OOOOOtTOOOOO...",".......OtTO.......",".......OtTO.......",".......OOOO......."]},"lamp":{"palette":{"O":"#14131c","M":"#383d4d","m":"#232633","Y":"#fff1a6","y":"#ffcb47","W":"#eef4fc"},"rows":["....WWW....","...OOOOO...","..OMMMmMO..",".OOMYYYYOO.","..OYYYYyO..","..OYyYYyO..","..OOyyyyO..","...OMmmO...","....OMO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","....OmO....","...OMmMO...","..OMMmmMO..","..OOOOOOO.."]},"snowman":{"palette":{"O":"#18141c","W":"#f5f8fd","w":"#c2cde0","R":"#d93d54","r":"#9e263b","N":"#f28729","B":"#5a3a26","K":"#18141c"},"rows":["....OOOOOO....","...OWWWWWWO...","..OWWKWKWWWO..","..OWWWNNWWWO..","...OwWWWWwO...","...ORRRRRRO...","..OORrRRrrOO..",".BOOWWWWrROOB.","B.OWWKKWWwO.B.","..OWWWWWWWwO..","..OWWWKKWWwO..","..OwwWWWwwOO..","...OwwwwwwO...","....OOOOOO...."]},"cabin_1":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOGPBPBGPPBGPBGGPBPBGPPBGPBGO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"cabin_2":{"palette":{"O":"#18141c","W":"#f2f6fc","w":"#c2cfe0","R":"#5b4b5c","r":"#3f3442","C":"#7c4c39","c":"#543226","L":"#8f5d3e","l":"#6b422a","D":"#4f301e","d":"#362014","Y":"#ffe073","y":"#f5a638","G":"#4be0a5","P":"#ff6687","B":"#ffd452"},"rows":["....................OCCCCO......","....................OOWWOO......","....................OcCCcO......","....................OCcCcO......","...............OO...OcCCcO......","..............OWWO..OCcCcO......","............OOWWWWO.OcCCcO......","..........OOWWWWWWWOOcCCcO......","........OOWWWWWWWWWWWOWWWO......","......OOWWWWWWWWWWWWWWWWWO......","....OOWWWWWWWWWWWWWWWWWWWWO.....","..OOWWWWWWWWWWWWWWWWWWWWWWWWO...",".OOWwwwWWWWwwwWWWWwwwWWWWwwwOO..",".ORRRrrRRRRrrRRRRrrRRRRrrRRRRO..",".OOBGPBGPBGPBGBBGPBGPBGPBGPBBO..","..OLlLLlLLlLLlLLlLLlLLlLLlLLO...","..OLlOYYYYOlLLlODDDDlLOYYYYOO...","..OLlOYyyYOlLLlODdDDlLOYyyYOO...","..OLlOYYYYOlLLlODdYDlLOYYYYOO...","..OLlOOOOOOlLLlODdDDlLOOOOOOO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OLlLLlLLlLLlLLDDDDlLLlLLlLO...","..OllllllllllllODDDDOlllllllO...","...OOOOOOOOOOOOOOWWWOOOOOOOOO..."]},"chest_closed":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OGBBBBBBBBBBGO.",".OGBBBBGGGBBBGO.",".OgggggGYGggggO.",".OBBBBBgKgBBBBO.",".OBbbbbGGGbbbBO.",".OBBBBBBBBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"chest_gold":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["...OOWWWWWWOO...","..OYYYYYYYYYYO..",".OYGGGGGGGGGGYO.",".OYGGgYYYYgGGYO.",".OYGGGGYYGGGGYO.",".OggGGGYYGGGggO.",".OGGGGGgKgGGGGO.",".OGggggGGGgggGO.",".OGGGGGGGGGGGGO.",".OGggggggggggGO.",".OYgGGGGGGGGgYO.","..OOOOOOOOOOOO.."]},"chest_open":{"palette":{"O":"#18141c","B":"#8f5530","b":"#61361e","G":"#ffd44d","g":"#c98824","Y":"#fff5b0","K":"#3c323e","W":"#eef4fc"},"rows":["..OGGGGGGGGGGO..",".OGbbbbbbbbbbGO.",".OggGGGGGGGGggO.",".OYYYYYYYYYYYYO.",".OGgYYYYYYYYgGO.",".OBBggggggggBBO.",".OBbbbbbbbbbbBO.",".OBBBBBggBBBBBO.",".OBBBBBgKBBBBBO.",".OBbbbbbbbbbbBO.",".OGgGGGGGGGGgGO.","..OOOOOOOOOOOO.."]},"gift_final":{"palette":{"O":"#18141c","R":"#e83858","r":"#a81e3a","L":"#ff6682","G":"#ffd44d","g":"#cc881c","Y":"#fff4b8"},"rows":[".....OOOO....OOOO.....","....OGYYGO..OGYYGO....","....OGggGO..OGggGO....",".....OGGGOOOGGGGO.....","..OOOOOOGYYYYGOOOOOO..",".ORRRRRROGGGGORRRRRRO.",".OLLLLLLOGGGGOLRLLRLO.",".ORRRRRROGGGGORRRRRRO.",".OrrrrrrOGgggOrrrrrrO.","..OrrrrrOGgggOrrrrrO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OGGGGGOGGGGOGGGGGO..","..OgggggOGgggOgggggO..","..ORRRRROGGGGORRRRRO..","..ORRRRROGGGGORRRRRO..","..OrrrrrOGgggOrrrrrO..","..OrrrrrOGgggOrrrrrO..","...OOOOOOOOOOOOOOOO..."]},"signpost":{"palette":{"O":"#18141c","B":"#8f5e3b","b":"#5e3b24","P":"#e8dcc4","W":"#eef3fa","k":"#38313b"},"rows":["..OOWWWWWWWOO..",".OBBBBBBBBBbBO.",".OBPPkPkPPkPBO.",".OBPPkPkPPkPBO.",".OBPPPPPPPPPbO.",".OBbbbbbbbbbBO.","..OOOOObBOOOO..","......OBbO.....","......OBbO.....","......OBbO.....","......OBbO.....","......OOOO....."]},"mailbox":{"palette":{"O":"#18141c","R":"#d93f58","r":"#99253a","W":"#f4f7fc","H":"#ff8ca3","B":"#6b4c3a"},"rows":["..OOOOOOO...",".ORRRRRWWO..","ORRRRRRRWWO.","ORrHHrRRrRO.","ORHHHHHRrrO.","ORrHHHrRrrO.","ORrrrrrRrrO.",".OOOOOOOOO..","....OBO.....","....OBO.....","....OBO.....","....OOO....."]},"bush_berry":{"palette":{"O":"#18141c","G":"#28614e","g":"#194034","W":"#eef3fa","R":"#e0405a"},"rows":["...OOWWWOO....","..OWWGGGWWOO..",".OGGGGRGGGWWO.","OggGRGGGGggGGO","OgggGGGGGGRggO",".OOgggGGgggOO.","...OOOOOOOO..."]},"bush_autumn":{"palette":{"O":"#18141c","A":"#e07b39","a":"#a84a24","Y":"#f5c151","W":"#eef3fa","R":"#d93b50"},"rows":["...OOWWWOO....","..OWWAAAYYOO..",".OAAYAAAAaWWO.","OaaAYAAaAAaaAO","OaaaAARRRaaaAO",".OOaOWWWOOaOO.","...OOOOOOOO..."]},"bench":{"palette":{"O":"#18141c","B":"#8f5b3a","b":"#5e3820","W":"#eef4fc","M":"#353642"},"rows":["..OOWWWWWWWWOO..",".OBBBBBBBBBBBBO.",".ObbbbbbbbbbbbO.",".OBBBBBBBBBBBBO.",".OOWWWWWWWWWWOO.","ObbbbbbbbbbbbbbO",".OMOOOOOOOOOOMO.",".OM..........MO.",".OO..........OO."]},"campfire_1":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":[".....YY.....","....YFFY....","...YFRRFY...","..OFRYYRFO..","..BBRFFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"campfire_2":{"palette":{"O":"#18141c","S":"#7d828f","s":"#525661","B":"#6b422a","Y":"#fff08a","F":"#ff992b","R":"#e04038"},"rows":["....YY......","...YFFY.Y...","...FRRFFY...","..OFRYYRFO..","..BBFRFRBB..",".OBOBBBBOBO.","OSSOBBBBOSSO","OsOsSOOsOsSO",".OOOOOOOOOO."]},"cat_1":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO..O.","OCECPCECO.CO","OCWWCWcCO.CO",".OCCCCcOO.CO",".OWWWCCcO.CO",".OCCCCccO.CO",".OcccCCCcOO.","..OO.OOOOO.."]},"cat_2":{"palette":{"O":"#18141c","C":"#e89448","c":"#b5682a","W":"#fae8d2","E":"#18141c","P":"#f28f9f"},"rows":[".O...O......","OCO.OCO.....","OCCCCCcO.O..","OCECPCECOcO.","OCWWCWcCOcO.",".OCCCCcOOcO.",".OWWWCCcOcO.",".OCCCCccOcO.",".OcccCCCcO..","..OO.OOOOO.."]},"pumpkin":{"palette":{"O":"#18141c","G":"#3c7a48","P":"#f08024","p":"#b85414","Y":"#fff08a"},"rows":[".....OO.....","....OGGO....","..OOOGOOOO..",".OPpPPPPPpO.","OPpPYpPYpPpO","OPpPPpPPPpPO","OPpPYppYPpPO","OpPppYYppPpO",".OOpPPPPpOO.","..OOOOOOOO.."]},"woodpile":{"palette":{"O":"#18141c","W":"#eef4fc","B":"#825031","b":"#54311c","C":"#c9a67d"},"rows":["..OOWWWWWWOO..",".OWWBBBBBBWWO.","OCCCCOBBBCCCCO","OCbCCOBbOCbCCO","OCCCCObbOCCCCO","ObbbOCCCCObbbO","ObbOCbCCbCObbO","OOOOOOOOOOOOOO"]},"garland_1":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMYMOMRMOMCMOMYMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]},"garland_2":{"palette":{"O":"#18141c","B":"#6b422a","Y":"#ffe066","R":"#ff5c77","C":"#5ee6e6","M":"#302b36"},"rows":["OO..M..M..M..M..M..OO","OBOMCMOMYMOMRMOMCMOBO","OBO.O..O..O..O..O.OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OBO...............OBO","OOO...............OOO"]},"spring_tree":{"palette":{"O":"#18141c","P":"#f29cb8","p":"#c76788","L":"#ffd4e4","W":"#fff5f8","T":"#6b4732","t":"#472c1e"},"rows":["......OOOOOOOO......","....OOPPLLLLPPOO....","...OPLWWLLLLWWLPO...","..OPLWLLPPPPLLWLPPO.",".OPLLLPPpPPpPPLLLPO.",".OPWLLPppPPppPLLWPO.","OPLLPPPpPPPPpPPPLLPO","OPpPPpPPPWWPPPpPPpPO","OpPPppPPLLLLPppPPppO","OppPppPPPLPPPppPpppO",".OpppppPPppPPpppppO.","..OOppppppppppppOO..","....OOOOppTTOOOO....",".......OtTTO........",".......OtTTO........",".......OtTTO........","......OOtTTOO.......","......OtTTTtO.......","......OOOOOOO......."]},"autumn_tree":{"palette":{"O":"#18141c","A":"#e6782e","a":"#ad451c","Y":"#f7be43","R":"#d93d48","W":"#eef3fa","T":"#5c3c29","t":"#3d2518"},"rows":["......OOOOOOOO......","....OOYYAAAAYYOO....","...OYYWAAYYAAWYYO...","..OYAAAYARRAYYAAYO..",".OYAAaAARRRRAaAAAYO.",".OAAaaAAARRAAAaaAAO.","OAaAAaAAYAAYAAaAAaAO","OaaAAaaAAYYAAaaAAaaO","OaaaAaaARRRRaaAaaaaO","OaaaaaaaRRRRaaaaaaaO",".OaaaaaaRaaRaaaaaaO.","..OOaaaaaaaaaaaaOO..","....OOOOatTTOOOO....",".......OtTTO........",".......OtTTO........",".......OtTTO........","......OOtTTOO.......","......OtTTTtO.......","......OOOOOOO......."]},"fence":{"palette":{"O":"#18141c","W":"#eef4fc","B":"#8f5d3e","b":"#5e3a24"},"rows":[".OWO........OWO.",".OBO........OBO.","OOBBOOWWWWOOBBOO","OBBBBBBBBBBBBBBO",".ObO........ObO.","OBBBBBBBBBBBBBBO",".ObO........ObO.",".ObO........ObO.",".OOO........OOO."]},"flowers":{"palette":{"G":"#397a4f","g":"#235235","P":"#ff8cb0","Y":"#ffe066","W":"#ffffff","C":"#7ad6f5"},"rows":["..P......C..",".PYP....CWC.","..P..Y...C..",".gGgGYG.gGg.","..G..G...G..",".gGg.gG.gGg."]},"arch_1":{"palette":{"O":"#18141c","B":"#7d4d32","b":"#4f2e1c","G":"#245e49","g":"#173d30","W":"#eef4fc","Y":"#ffe066","R":"#ff5978","C":"#5ce1f5"},"rows":["....OOWWWWWWWWWWWWWWWWWWWWOO....","..OOWWGGGGGGGGGGGGGGGGGGGGWWOO..",".OWGggGYGGGRGGGCGGGYGGGRGGGggWO.",".OGggGGGGGGGGGGGGGGGGGGGGGGGggO.",".OGgOOgGRGGGYGGGCGGGRGGGYGgOOgO.",".OGOO.OOOOOOOOOOOOOOOOOOOO.OOGO.",".OBO..O..................O..OBO.",".OBO..O..................O..OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".ObO........................ObO.",".ObO........................ObO.","OObOO......................OObOO","OOOOO......................OOOOO"]},"arch_2":{"palette":{"O":"#18141c","B":"#7d4d32","b":"#4f2e1c","G":"#245e49","g":"#173d30","W":"#eef4fc","Y":"#ffe066","R":"#ff5978","C":"#5ce1f5"},"rows":["....OOWWWWWWWWWWWWWWWWWWWWOO....","..OOWWGGGGGGGGGGGGGGGGGGGGWWOO..",".OWGggGCGGGYGGGRGGGCGGGYGGGggWO.",".OGggGGGGGGGGGGGGGGGGGGGGGGGggO.",".OGgOOgGYGGGCGGGRGGGYGGGCGgOOgO.",".OGOO.OOOOOOOOOOOOOOOOOOOO.OOGO.",".OBO..O..................O..OBO.",".OBO..O..................O..OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".OBO........................OBO.",".ObO........................ObO.",".ObO........................ObO.","OObOO......................OObOO","OOOOO......................OOOOO"]}};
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
          if (((dx + dy) & 1) === 0 || d2 <= r2i * 0.45) {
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

  function drawParallaxBackdrop(ctx, w, h, horizonY, camX, worldW, time) {
    const hy = Math.round(horizonY);
    const progress = Math.max(0, Math.min(1, camX / Math.max(1, worldW - w)));

    const palettes = [
      ['#151d33', '#1f2b4a', '#2e3f69', '#425582'],
      ['#1a1d38', '#2a2b54', '#403e6e', '#595082'],
      ['#121f36', '#1c3352', '#2a4b6e', '#3e6385'],
      ['#1c1830', '#2f2546', '#4a3559', '#664863'],
      ['#111930', '#1c2a4d', '#2b3f6b', '#415987']
    ];
    const pIdx = Math.min(3, Math.floor(progress * 4));
    const skyColors = palettes[pIdx];
    const bandH = Math.max(8, Math.ceil((hy + 4) / skyColors.length));

    for (let i = 0; i < skyColors.length; i++) {
      const yStart = i * bandH;
      const yEnd = Math.min(hy + 2, (i + 1) * bandH);
      ctx.fillStyle = skyColors[i];
      ctx.fillRect(0, yStart, w, Math.max(0, yEnd - yStart));
      if (i > 0 && yStart < hy) {
        ctx.fillStyle = skyColors[i - 1];
        for (let x = 0; x < w; x += 2) {
          ctx.fillRect(x + (i & 1), yStart, 1, 1);
        }
      }
    }

    // Пиксельное северное сияние
    const auroraShift = camX * 0.08;
    for (let x = 0; x < w; x += 3) {
      const wx = x + auroraShift;
      const wave = Math.sin(wx * 0.028 + time * 0.0007) + Math.sin(wx * 0.061 - time * 0.00045) * 0.6;
      if (wave > 0.35) {
        const topY = Math.max(6, Math.round(hy * 0.14 + Math.sin(wx * 0.02) * 8));
        const len = Math.round(10 + (wave - 0.35) * 20);
        for (let y = 0; y < len; y += 2) {
          const t = y / len;
          ctx.fillStyle = t < 0.45
            ? 'rgba(104, 238, 198, 0.16)'
            : (t < 0.78 ? 'rgba(116, 186, 255, 0.12)' : 'rgba(182, 134, 255, 0.09)');
          ctx.fillRect(x, topY + y, 2, 2);
        }
      }
    }

    // Звёзды (0.06x параллакс)
    const starShift = camX * 0.06;
    const starCount = Math.floor(w / 6);
    for (let i = 0; i < starCount; i++) {
      const sx = Math.floor((((i * 97.13) * w - starShift) % w + w) % w);
      const sy = Math.floor(((i * 41.77) % 1) * Math.max(12, hy - 14));
      const tw = Math.sin(time * 0.0022 + i * 2.3);
      ctx.fillStyle = tw > 0.6 ? '#fff8d4' : (tw > -0.15 ? '#c8d6f5' : '#6c7ba3');
      ctx.fillRect(sx, sy, 1, 1);
      if (i % 14 === 0 && tw > 0.78) {
        ctx.fillStyle = 'rgba(255, 248, 212, 0.55)';
        ctx.fillRect(sx - 1, sy, 3, 1);
        ctx.fillRect(sx, sy - 1, 1, 3);
      }
    }

    // Падающая звезда раз в ~7 секунд
    const shootCycle = (time % 7400) / 7400;
    if (shootCycle < 0.09) {
      const st = shootCycle / 0.09;
      const sx = Math.round(w * (0.25 + st * 0.35));
      const sy = Math.round(hy * (0.14 + st * 0.36));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(sx, sy, 2, 2);
      ctx.fillStyle = 'rgba(255, 244, 196, 0.65)';
      ctx.fillRect(sx - 3, sy - 2, 3, 1);
      ctx.fillStyle = 'rgba(255, 244, 196, 0.3)';
      ctx.fillRect(sx - 6, sy - 4, 3, 1);
    }

    // Луна с ореолом
    const moonX = Math.round(w * 0.82 - (camX * 0.03) % 40);
    const moonY = Math.max(16, Math.round(hy * 0.34));
    drawDitherGlow(ctx, moonX, moonY, 15, 9, 'rgba(255, 244, 198, 0.12)', 'rgba(255, 248, 214, 0.18)');
    drawPixelEllipse(ctx, moonX, moonY, 6, 6, '#fff3c4');
    drawPixelEllipse(ctx, moonX + 3, moonY - 1, 5, 5, skyColors[1]);

    // Облака
    const cloudOffset = Math.floor(time * 0.005 - camX * 0.12);
    ctx.fillStyle = 'rgba(92, 108, 148, 0.45)';
    for (let c = 0; c < 4; c++) {
      const span = w + 70;
      const cx = ((((c * 118 + cloudOffset) % span) + span) % span) - 35;
      const cy = Math.max(10, Math.round(hy * (0.24 + (c % 3) * 0.16)));
      ctx.fillRect(cx, cy + 2, 28, 3);
      ctx.fillRect(cx + 5, cy, 18, 3);
      ctx.fillRect(cx + 9, cy - 2, 10, 2);
    }

    // Дальние заснеженные горы (0.18x параллакс)
    const mShift = Math.floor(camX * 0.18);
    const peakPeriod = 92;
    const firstPeak = Math.floor(mShift / peakPeriod) - 1;
    const lastPeak = Math.ceil((mShift + w) / peakPeriod) + 1;
    for (let p = firstPeak; p <= lastPeak; p++) {
      const px = p * peakPeriod - mShift + 46;
      const peakH = 22 + Math.abs((p * 37) % 24);
      const halfW = 34 + Math.abs((p * 19) % 24);
      for (let r = 0; r < peakH; r++) {
        const curW = Math.round((r / peakH) * halfW);
        const y = hy - peakH + r;
        ctx.fillStyle = '#253152';
        ctx.fillRect(px - curW, y, curW, 1);
        ctx.fillStyle = '#314269';
        ctx.fillRect(px, y, curW, 1);
        if (r < peakH * 0.36) {
          const capW = Math.max(1, curW - (r % 2));
          ctx.fillStyle = '#cdd9ed';
          ctx.fillRect(px - Math.floor(capW * 0.7), y, Math.floor(capW * 0.7), 1);
          ctx.fillStyle = '#eef4fc';
          ctx.fillRect(px, y, capW, 1);
        }
      }
    }

    // Средний хвойный хребет + крошечные огоньки деревни (0.42x)
    const ridgeShift = Math.floor(camX * 0.42);
    ctx.fillStyle = '#1f2b40';
    ctx.fillRect(0, hy - 4, w, 7);
    for (let sx = -8; sx < w + 8; sx += 7) {
      const idx = Math.floor((sx + ridgeShift) / 7);
      const bx = idx * 7 - ridgeShift + 3;
      const th = 5 + Math.abs((idx * 17) % 8);
      ctx.fillStyle = idx % 3 === 0 ? '#273852' : '#1d2b40';
      for (let r = 0; r < th; r++) {
        const hw = Math.floor(r * 0.55) + 1;
        ctx.fillRect(bx - hw, hy - 3 - th + r, hw * 2, 1);
      }
      if (Math.abs(idx * 23) % 19 === 0) {
        const flicker = Math.sin(time * 0.004 + idx) > -0.6;
        ctx.fillStyle = flicker ? '#ffd66b' : '#b88332';
        ctx.fillRect(bx, hy - 2, 2, 2);
      }
    }

    // Снежная земля
    ctx.fillStyle = '#c5ccda';
    ctx.fillRect(0, hy + 2, w, h - hy);
    ctx.fillStyle = '#d3d9e6';
    ctx.fillRect(0, hy + 2, w, Math.round((h - hy) * 0.25));
    ctx.fillStyle = '#b7bfd0';
    ctx.fillRect(0, Math.round(h - (h - hy) * 0.22), w, Math.round((h - hy) * 0.24));
    ctx.fillStyle = '#edf1fa';
    ctx.fillRect(0, hy + 1, w, 2);

    // Сугробы в мировых координатах
    const driftStep = 86;
    const d0 = Math.floor(camX / driftStep) - 1;
    const d1 = Math.ceil((camX + w) / driftStep) + 1;
    for (let i = d0; i <= d1; i++) {
      const dx = Math.round(i * driftStep + ((Math.abs(i * 31) % 28) - 14) - camX);
      const dy = Math.round(hy + 14 + (Math.abs(i * 47) % Math.max(20, h - hy - 28)));
      const rx = 20 + (Math.abs(i * 13) % 16);
      drawPixelEllipse(ctx, dx, dy + 2, rx, 5, '#b2bacb');
      drawPixelEllipse(ctx, dx - 1, dy, rx - 2, 4, '#dfe4f0');
    }

    // Снежные блики
    const sparkStep = 26;
    const s0 = Math.floor(camX / sparkStep);
    const s1 = Math.ceil((camX + w) / sparkStep);
    for (let i = s0; i <= s1; i++) {
      const sx = Math.round(i * sparkStep + (Math.abs(i * 19) % 18) - camX);
      const sy = Math.round(hy + 8 + (Math.abs(i * 71) % Math.max(16, h - hy - 14)));
      const blink = Math.sin(time * 0.0035 + i * 1.9) > 0.72;
      ctx.fillStyle = blink ? '#ffffff' : '#adb5c7';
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
      ctx.fillStyle = '#6da6c4';
      ctx.fillRect(cx - halfW, y, halfW * 2, 1);
      ctx.fillStyle = '#8ec5e0';
      ctx.fillRect(cx - halfW + 2, y, Math.max(2, halfW * 2 - 4), 1);
      if ((y + Math.floor(time * 0.015)) % 9 === 0) {
        ctx.fillStyle = '#dff5ff';
        ctx.fillRect(cx - 3 + ((y * 3) % 5), y, 4, 1);
      }
    }

    const bw = 34;
    const x0 = bx - Math.floor(bw / 2);
    ctx.fillStyle = 'rgba(24, 34, 52, 0.35)';
    ctx.fillRect(x0 + 2, by + 6, bw - 4, 4);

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

  function drawIcePond(ctx, cx, cy) {
    drawPixelEllipse(ctx, cx, cy, 20, 8, '#eef3fa');
    drawPixelEllipse(ctx, cx, cy, 18, 6, '#7db2cc');
    drawPixelEllipse(ctx, cx - 2, cy - 1, 14, 4, '#a2d2e8');
    ctx.fillStyle = '#eaf8ff';
    ctx.fillRect(cx - 8, cy - 2, 6, 1);
    ctx.fillRect(cx - 5, cy - 1, 2, 1);
    ctx.fillRect(cx + 3, cy + 1, 6, 1);
  }

  function drawRoad(ctx, samples, camX, bufW, visitedCount) {
    if (!samples || samples.length < 2) return;

    for (let i = 0; i < samples.length; i += 2) {
      const sx = Math.round(samples[i].x - camX);
      if (sx < -24 || sx > bufW + 24) continue;
      const sy = Math.round(samples[i].y);
      ctx.fillStyle = '#e7ecf5';
      ctx.fillRect(sx - 4, sy - 9, 9, 18);
      ctx.fillStyle = '#aeb7c9';
      ctx.fillRect(sx - 4, sy - 7, 9, 14);
    }

    let lastX = -999;
    let lastY = -999;
    let idx = 0;
    for (let i = 0; i < samples.length; i++) {
      const pt = samples[i];
      const dist = Math.hypot(pt.x - lastX, pt.y - lastY);
      if (dist < 7.5) continue;
      lastX = pt.x;
      lastY = pt.y;
      idx++;

      const sx = Math.round(pt.x - camX);
      if (sx < -14 || sx > bufW + 14) continue;
      const sy = Math.round(pt.y + ((idx % 3) - 1) * 1.2);

      const isLit = pt.segmentIdx < visitedCount;
      const outline = isLit ? '#7a5923' : '#65697a';
      const fill = isLit ? '#f2dc9b' : '#d8d4ca';
      const top = isLit ? '#fff4cf' : '#eeeae0';

      const w = idx % 2 === 0 ? 6 : 5;
      ctx.fillStyle = outline;
      ctx.fillRect(sx - Math.floor(w / 2) - 1, sy - 2, w + 2, 5);
      ctx.fillStyle = fill;
      ctx.fillRect(sx - Math.floor(w / 2), sy - 1, w, 3);
      ctx.fillStyle = top;
      ctx.fillRect(sx - Math.floor(w / 2), sy - 1, w, 1);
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

    drawPixelEllipse(ctx, x, y + 1, 9, 3, 'rgba(34, 38, 56, 0.34)');

    if (isNext || hovered) {
      drawDitherGlow(ctx, x, y - 5, 14, 7, 'rgba(255, 212, 92, 0.28)', 'rgba(255, 236, 145, 0.28)');
    }

    const lift = hovered ? -2 : (isNext && Math.sin(time * 0.006) > 0.3 ? -1 : 0);
    const spriteName = visited ? 'chest_open' : (isNext ? 'chest_gold' : 'chest_closed');
    drawStamp(ctx, spriteName, x, y + lift);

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
    drawPixelEllipse(ctx, x, y + 1, 13, 4, 'rgba(32, 30, 46, 0.38)');

    const glowR = unlocked ? 24 + Math.round(Math.sin(time * 0.005) * 3) : 14;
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
        const sx = Math.round(x + Math.cos(ang) * 16);
        const sy = Math.round(y - 10 + Math.sin(ang) * 8);
        ctx.fillStyle = i % 2 === 0 ? '#fff6bd' : '#ff98b3';
        ctx.fillRect(sx, sy, 2, 2);
      }
    }

    drawLabelTag(ctx, 'ФИНАЛ', x, y + 7, unlocked ? '#ff6b86' : '#e6dac0', unlocked ? '#fff' : '#18141c');
  }

  function drawCharacter(ctx, person, cx, bottomY, dir, walkStep4, isWalking, time, nameOffsetX = 0) {
    const x = Math.round(cx);
    const y = Math.round(bottomY);
    drawPixelEllipse(ctx, x, y + 1, 6, 2, 'rgba(30, 34, 52, 0.34)');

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

    drawStamp(ctx, frame, x, y + bob, dir < 0);

    const breath = ((time + seed * 1.4) % 4200) / 1000;
    if (breath < 0.85) {
      const bx = x + (dir < 0 ? -6 : 6) + Math.round(breath * (dir < 0 ? -3 : 3));
      const by = y - 15 - Math.round(breath * 4);
      ctx.fillStyle = breath < 0.45 ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(bx, by, 2, 2);
    }

    const name = person === 'ulyana' ? 'Ульяна' : 'Женя';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const nx = x + Math.round(nameOffsetX);
    const ny = y - (person === 'ulyana' ? 25 : 26) + bob;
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

  return {
    drawStamp,
    drawPixelEllipse,
    drawDitherGlow,
    drawParallaxBackdrop,
    drawCreekAndBridge,
    drawIcePond,
    drawRoad,
    drawCheckpoint,
    drawFinalGift,
    drawCharacter,
    drawSpeechBubble
  };
})();
