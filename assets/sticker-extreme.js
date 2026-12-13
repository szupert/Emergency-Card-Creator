/* ECC v1.7: original pop-culture-inspired vectors, no third-party artwork.
 * 90 authored pictograms x four distinct graphic treatments = 360 designs.
 * The existing QR encoder supplies the unchanged 40 mm square, including quiet zone. */
'use strict';
(()=>{
const categories=[
['rock','Rock, metal és punk','Rock, metal & punk','Rock, Metal & Punk','摇滚、金属与朋克','#191a25','#fff4dc','#ff674c',[
['guitar','Elektromos gitár','Electric guitar','E-Gitarre','电吉他','M28 20L40 3l5 4-15 19 M25 19q-9-10-13 0-13 0-9 13 3 12 16 10 10-3 5-12l6-4Z M13 30l8-8 M36 9l4 4'],
['drums','Dobfelszerelés','Drum kit','Schlagzeug','架子鼓','M24 25a10 10 0 1 0 0 20 10 10 0 1 0 0-20Z M3 12h16 M11 12v15 M29 10h16 M37 10v17 M5 19h12v10H5Z M31 19h12v10H31Z M24 5v10'],
['metal-skull','Metal koponya','Metal skull','Metal-Schädel','金属骷髅','M7 22Q5 3 24 3t17 19q0 8-8 12v9H15v-9q-8-4-8-12Z M11 19l10 3-3 8-7-3Z M37 19l-10 3 3 8 7-3Z M24 28l-3 6h6Z M19 36v7 M29 36v7'],
['punk','Punk biztosítótű','Punk safety pin','Punk Sicherheitsnadel','朋克别针','M11 39L38 8q5-5 8 0t-2 8L19 42q-10 10-15-1t4-16l19-16 M9 33l26-25 M35 7l9 9 M4 8l8 3 M8 3l3 9'],
['vinyl-rock','Rock bakelitlemez','Rock vinyl','Rock-Schallplatte','摇滚黑胶','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M24 17a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z M8 23a16 16 0 0 1 16-15 M40 24a16 16 0 0 1-16 16 M23 21l3 3-3 3Z']]],
['beats','Elektronikus zene és hiphop','Electronic & hip-hop','Elektronik & Hip-Hop','电子音乐与嘻哈','#13213e','#fff','#62f5d6',[
['dj','DJ lemezjátszó','DJ turntable','DJ-Plattenspieler','DJ 唱盘','M3 9h42v32H3Z M18 14a11 11 0 1 0 0 22 11 11 0 1 0 0-22Z M18 22v6 M36 14v15l-9 4 M33 37h7 M7 12h4'],
['synth','Szintetizátor','Synthesizer','Synthesizer','合成器','M3 13h42v29H3Z M3 23h42 M10 23v19 M17 23v19 M24 23v19 M31 23v19 M38 23v19 M7 23h5v11H7Z M21 23h5v11h-5Z M35 23h5v11h-5Z M8 17h4 M19 17h4 M33 17h8'],
['mic','Hiphop mikrofon','Hip-hop microphone','Hip-Hop-Mikrofon','嘻哈麦克风','M31 3a12 12 0 0 1 12 12l-7 12-15 3-7-9 7-13Z M14 21l13 13-16 12-7-7Z M22 11l13 13 M26 7l13 13 M17 15l13 13'],
['headphones','Fejhallgató','Headphones','Kopfhörer','耳机','M5 29V21a19 19 0 0 1 38 0v8 M9 23h7v19H9q-5 0-5-7v-5q0-7 5-7Z M32 23h7q5 0 5 7v5q0 7-5 7h-7Z M15 10q9-8 18 0'],
['equalizer','Basszus spektrum','Bass spectrum','Bass-Spektrum','低音频谱','M4 20v16 M10 9v30 M17 16v22 M24 3v42 M31 13v25 M38 7v34 M44 23v12']]],
['album','Albumborító – konceptgrafikák','Album-cover concepts','Albumcover-Konzepte','专辑封面概念','#302747','#fff6e9','#ffb9cf',[
['prism','Kristályprizma','Crystal prism','Kristallprisma','水晶棱镜','M24 4L43 39H5Z M1 19l16 7 M30 22l16-9 M32 26l15-3 M34 30l13 3 M36 34l11 9'],
['eclipse','Napfogyatkozás','Solar eclipse','Sonnenfinsternis','日食','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M29 9a16 16 0 1 0 0 30q-14-14 0-30Z M1 24h4 M43 24h4 M24 1v4 M24 43v4'],
['tape','Kazettás borító','Cassette cover','Kassetten-Cover','磁带封面','M3 9h42v30H3Z M11 14h26v12H11Z M16 20a4 4 0 1 0 0 .1 M32 20a4 4 0 1 0 0 .1 M12 35l4-6h16l4 6Z'],
['rose-cover','Tövises rózsa','Thorn rose','Dornenrose','荆棘玫瑰','M24 45V21 M24 31l-9-6 M24 37l10-7 M24 26l4-4 M24 21Q8 23 9 10 18 5 24 12 30 5 39 10q1 13-15 11Z M15 11l9 7 9-7 M15 25l-4 9 13 3 M34 30l6 3-16 9'],
['broken-mask','Törött maszk','Broken mask','Zerbrochene Maske','破碎面具','M7 6q17-7 34 0l-2 25-15 15L9 31Z M11 19q5-7 10 0 M27 19q5-7 10 0 M16 31q8 6 16 0 M25 2l-5 14 7 7-6 10 4 12']]],
['toon','Mesés állatfigurák','Cartoon animals','Comic-Tiere','卡通动物','#fbebc8','#342337','#9d3e51',[
['rubberduck','Vadász gumikacsa','Rubber duck','Gummiente','橡皮鸭','M4 29q3-13 15-7-5-12 8-17 11-2 13 10l7 4-7 6q4 15-14 19Q3 45 4 29Z M10 30q10-6 18 3-6 9-16 4Z M33 13v2 M39 16l7 3'],
['frog','Koronás béka','Crowned frog','Froschkönig','青蛙王子','M7 22Q0 5 14 6q6 0 10 9 4-9 10-9 14-1 7 16 6 21-17 21T7 22Z M10 15h4 M34 15h4 M15 30q9 10 18 0 M18 5l6-4 6 4'],
['raccoon','Mosómedve','Raccoon','Waschbär','浣熊','M3 6l12 6 9-4 9 4 12-6-4 15q6 20-17 23Q1 41 7 21Z M8 22l13-6 3 12 3-12 13 6-7 12-9 4-9-4Z M15 24h3 M30 24h3 M21 34h6'],
['penguin','Pingvin','Penguin','Pinguin','企鹅','M24 2q17 0 17 26l5 10-8-1-4 8H14l-4-8-8 1 5-10Q7 2 24 2Z M24 14q-13 0-13 17t13 12 13-12-13-17Z M18 12v2 M30 12v2 M20 20l4 5 4-5Z'],
['axolotl','Mosolygós axolotl','Smiling axolotl','Lächelnder Axolotl','微笑美西螈','M10 19q14-10 28 0v12q-14 12-28 0Z M10 20L3 11l2 14-4 4 9 0 M38 20l7-9-2 14 4 4-9 0 M17 24v2 M31 24v2 M18 30q6 6 12 0 M14 37l-4 8 M34 37l4 8']]],
['animation','Animáció, anime és kawaii','Animation, anime & kawaii','Animation, Anime & Kawaii','动画、动漫与可爱风','#482548','#fff','#ffc0df',[
['sponge-original','Vidám szivacsfigura','Happy sponge character','Fröhliche Schwammfigur','快乐海绵角色','M6 5q6-4 12 0t12 0 12 0v34q-6 4-12 0t-12 0-12 0Z M13 13h2 M36 32h2 M15 17a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M33 17a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M17 30q7 8 14 0 M12 42v5 M36 42v5'],
['mecha','Mecha robotfej','Mecha robot head','Mecha-Roboterkopf','机甲机器人头','M6 10l9-7 9 6 9-6 9 7v25l-8 10H14L6 35Z M3 16v16 M45 16v16 M12 17h10v9H12Z M26 17h10v9H26Z M15 35h18 M24 9v7'],
['magic-cat','Varázsmacska','Magic cat','Zauberkatze','魔法猫','M8 19L5 3l15 10h8L43 3l-3 16q10 25-16 25T8 19Z M15 25h3 M30 25h3 M21 31l3 3 3-3 M24 34v3 M7 28l-5-2 M41 28l5-2'],
['chibi-star','Kawaii csillag','Kawaii star','Kawaii-Stern','可爱星星','M24 2l7 14 16 2-12 11 3 17-14-8-14 8 3-17L1 18l16-2Z M18 22v3 M30 22v3 M20 30q4 5 8 0'],
['ramen','Ramen tál','Ramen bowl','Ramen-Schale','拉面碗','M3 25h42Q43 44 24 44T3 25Z M9 25q0-9 8-7t8 7 M20 25q4-14 12-9t5 9 M12 4l29 17 M23 2l18 13 M12 12q-6-7 0-10 M21 12q-6-7 0-10']]],
['scifi','Film – űr és sci-fi','Film – space & sci-fi','Film – Weltraum & Sci-Fi','电影：太空与科幻','#142b41','#fff','#89e8ff',[
['astronaut','Űrhajós sisak','Astronaut helmet','Astronautenhelm','宇航员头盔','M5 24a19 19 0 1 1 38 0v7l-6 10H11L5 31Z M10 15q14-11 28 0v15H10Z M15 34h18 M13 19l9-4 M24 15h6'],
['ufo','Repülő csészealj','Flying saucer','Fliegende Untertasse','飞碟','M14 20a10 12 0 1 1 20 0 M2 25q22-16 44 0-22 13-44 0Z M15 32l-7 14 M33 32l7 14 M24 34v12 M10 25h4 M22 25h4 M34 25h4'],
['robot-eye','Kiborg szem','Cyborg eye','Cyborg-Auge','赛博格眼睛','M2 24Q24 4 46 24 24 44 2 24Z M24 13a11 11 0 1 0 0 22 11 11 0 1 0 0-22Z M24 19a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M4 7h9 M4 7v9 M44 41H35 M44 41v-9'],
['monolith','Idegen monolit','Alien monolith','Fremder Monolith','异星巨石','M16 3l17 6v34l-17-5Z M16 3l-7 4v30l7 1 M33 9l-7 5v28 M1 44h46 M3 42l8-8 M38 35l8 7 M37 4h3 M39 2v4'],
['timegate','Időkapu','Time gate','Zeittor','时空门','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M24 10a14 14 0 1 0 0 28 14 14 0 1 0 0-28Z M24 16v8l6 6 M8 8l4 4 M36 36l4 4 M40 8l-4 4 M8 40l4-4']]],
['horror','Horror és sötét filmvilág','Horror & dark cinema','Horror & dunkles Kino','恐怖电影与暗黑风','#231c2b','#fff1df','#ff8b89',[
['phantom','Kísértetkastély','Haunted castle','Spukschloss','鬼屋城堡','M4 45V18h8v9h5V11l7-9 7 9v16h5v-9h8v27Z M18 45V34q6-7 12 0v11 M8 31v6 M40 31v6 M22 16v7 M26 16v7'],
['bat','Éjszakai denevér','Night bat','Nachtfledermaus','夜行蝙蝠','M24 15L18 6l-2 12Q8 6 1 8l7 25q9-5 16 11 7-16 16-11l7-25q-7-2-15 10L30 6Z M20 24h1 M27 24h1'],
['werewolf','Farkasember','Werewolf','Werwolf','狼人','M3 4l14 11 7-4 7 4L45 4l-3 22-18 20L6 26Z M10 22l10 5 M38 22l-10 5 M16 33l8 5 8-5 M24 38v6'],
['pumpkin','Halloween tök','Halloween pumpkin','Halloween-Kürbis','万圣节南瓜','M24 9q20-6 22 16 2 21-22 21T2 25Q4 3 24 9Z M24 9V2l8 2 M9 25l8-10 4 10Z M27 25l4-10 8 10Z M10 33l9 7 5-5 5 5 9-7Z'],
['raven','Holló','Raven','Rabe','乌鸦','M4 34l13-12Q10 10 24 5q12-2 15 9l8 4-10 3q-2 15-16 16L7 45l3-12Z M15 29q10-10 19-4 M31 12v2']]],
['series','Sorozatvilág – rejtély és krimi','Series – mystery & crime','Serien – Rätsel & Krimi','剧集：悬疑与犯罪','#233b3d','#fff3dc','#f5c46f',[
['detective','Detektív nagyító','Detective magnifier','Detektivlupe','侦探放大镜','M19 3a16 16 0 1 0 0 32 16 16 0 1 0 0-32Z M30 30l15 15 M10 19q0-8 9-10 M16 16l5 5 6-9'],
['casefile','Titkos dosszié','Secret dossier','Geheimakte','秘密档案','M4 8h17l5 6h18v29H4Z M9 20h30 M9 27h25 M9 34h17 M35 33l5 5 M40 33l-5 5'],
['desert-lab','Sivatagi labor','Desert laboratory','Wüstenlabor','沙漠实验室','M17 3h14 M20 3v15L7 38q-3 7 5 7h24q8 0 5-7L28 18V3 M10 33h28 M18 37v2 M29 39v2 M2 10h5 M4 8v4'],
['strange-bike','Rejtélyes bringás éjszaka','Mystery bicycle night','Mysteriöse Radnacht','神秘自行车之夜','M10 28a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M38 28a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M10 37l10-18 9 18H10 M38 37l-7-20h7 M17 19h7 M31 7q-10 10-21-3 3 17 21 3Z'],
['mystery-clock','Rejtélyes óra','Mystery clock','Mysteriöse Uhr','神秘时钟','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M24 10v14l-9 7 M24 6v2 M24 40v2 M6 24h2 M40 24h2 M3 3l8 8 M37 37l8 8']]],
['fantasy','Fantasy és mesebirodalom','Fantasy & fairy tales','Fantasy & Märchen','奇幻与童话','#283145','#fff5dc','#f7ca78',[
['dragon','Sárkány','Dragon','Drache','龙','M4 39l7-18 7-3 8-12 12-4 4 10-10 9 11 4-5 10-16 2-9 9-9-7Z M18 18l-5-13 15 8 M15 26l14 4 9-9 M35 10v2 M12 38l7-4'],
['unicorn','Unikornis','Unicorn','Einhorn','独角兽','M6 43l7-24 11-9 10 2L44 1l-4 17 6 12-13 5-6 10Z M16 20l7 4 M31 22v2 M14 28l9 7 M9 36l10 5'],
['wizard','Varázslókalap','Wizard hat','Zauberhut','巫师帽','M4 38h40l-8-9L28 2 16 29Z M10 38q14 15 28 0 M16 29h20 M26 13l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1Z'],
['castle','Mesekastély','Fairy castle','Märchenschloss','童话城堡','M3 45V18l7-9 7 9v9h14v-9l7-9 7 9v27Z M17 27V14l7-12 7 12v13 M20 45V34q4-7 8 0v11 M8 27v6 M40 27v6 M24 16v6'],
['fairy','Tündérszárny','Fairy wings','Feenflügel','仙女翅膀','M24 19Q2-7 2 20q0 12 22 12Q1 27 7 42q8 8 17-10Q47 27 41 42q-8 8-17-10Q46 32 46 20 46-7 24 19Z M24 12v32 M20 7l4 5 4-5']]],
['games','Játékvilág – zóna, metró és retro','Games – zone, metro & retro','Spiele – Zone, Metro & Retro','游戏：禁区、地铁与复古','#263328','#f8f3d9','#d2ec82',[
['zone-filter','Zónajáró gázálarc','Zone explorer mask','Zonenmaske','禁区防毒面具','M6 16Q6 2 24 2t18 14l-4 19-14 11L10 35Z M15 13a6 6 0 1 0 0 12 6 6 0 1 0 0-12Z M33 13a6 6 0 1 0 0 12 6 6 0 1 0 0-12Z M24 26a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z M20 33h8 M24 29v8'],
['metro-train','Metróalagút','Metro tunnel','U-Bahn-Tunnel','地铁隧道','M2 46V22a22 22 0 0 1 44 0v24 M8 46V22a16 16 0 0 1 32 0v24 M14 15h20v22H14Z M17 21h14v8H17Z M18 37l-8 9 M30 37l8 9 M18 33h2 M28 33h2'],
['vault-door','Posztapokaliptikus bunkerajtó','Wasteland vault door','Bunkertür der Ödnis','废土避难所门','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M24 9a15 15 0 1 0 0 30 15 15 0 1 0 0-30Z M24 15v18 M15 24h18 M18 18l12 12 M30 18L18 30 M24 3v6 M24 39v6'],
['pixel-arcade','Pixel játékautomata','Pixel arcade cabinet','Pixel-Spielautomat','像素街机','M8 2h32l-4 22 7 7v15H5V31l7-7Z M13 8h22v14H13Z M10 31h28 M12 38h7 M15 35v6 M30 36h5v5h-5Z'],
['portal-ring','Dimenziókapu','Dimension portal','Dimensionsportal','维度传送门','M13 4a9 20 0 1 0 0 40 9 20 0 1 0 0-40Z M35 4a9 20 0 1 0 0 40 9 20 0 1 0 0-40Z M14 24h20 M27 17l7 7-7 7 M7 13h5 M36 35h5']]],
['race','Utcai verseny és autós játékok','Street racing & car games','Straßenrennen & Autospiele','街头赛车与汽车游戏','#26283a','#fff','#ffa357',[
['wanted-tuner','Körözött utcai tuner','Wanted street tuner','Gesuchter Street-Tuner','通缉街头改装车','M3 28l5-8 8-2 6-9h13l9 13 3 7v7H1v-8Z M12 20h29 M21 13h14 M5 27h9 M34 27h10 M10 36a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M38 36a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z'],
['turbo','Turbófeltöltő','Turbocharger','Turbolader','涡轮增压器','M24 4a19 19 0 1 0 19 19H31a7 7 0 1 1-7-7Z M24 4h20v12H24 M24 20a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M7 36l-4 8 M34 40l4 5'],
['drift-smoke','Drift füst','Drift smoke','Drift-Rauch','漂移烟雾','M7 29l8-14 16-3 11 10 3 12-30 6Z M15 24l7-7 13 0 M13 35a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M37 29a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M3 5q12-8 17 4 M1 13q7-4 12 2 M2 21l5 1'],
['rally','Rali navigáció','Rally navigation','Rallye-Navigation','拉力赛导航','M4 5h40v38H4Z M9 36l11-21 7 14 7-17 6 24 M16 5v6 M32 5v6 M4 16h6 M38 16h6 M9 38h30'],
['speedometer','Sebességmérő','Speedometer','Tachometer','速度表','M3 35a21 21 0 0 1 42 0Z M24 35l13-20 M24 31a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M8 28l5 2 M13 16l4 4 M24 10v6 M36 16l-4 4 M40 28l-5 2']]],
['stunt','Motoros stunt és extrém sport','Motorcycle stunts & extreme sports','Motorrad-Stunts & Extremsport','摩托特技与极限运动','#202e36','#fff','#f7e34c',[
['wheelie','Egykerekezős motoros','Wheelie rider','Wheelie-Fahrer','摩托车翘头','M11 31a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z M37 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z M11 39l11-20 7 12-18 8 M22 19l15-7 M29 31l8-19 M22 19l-8-4 M32 12l-4-5 M23 2a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M23 10l-9 8 10 7-3 9'],
['stoppie','Elsőkerék egyensúly','Stoppie rider','Stoppie-Fahrer','前轮平衡特技','M8 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z M38 31a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z M8 12l24 7 6 20 M8 12l9 20 21 7 M24 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M24 12l-7 20 10 2 M24 12l11 6-3 5'],
['jump','Motocross ugrás','Motocross jump','Motocross-Sprung','越野摩托飞跃','M8 23a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z M40 18a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z M8 30l12-14 12 14H8 M40 25l-9-12 M20 16l-9-2 M24 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M24 12l-4 4 10 8-6 8 M2 46l12-6 12 3 20-8'],
['skate','Gördeszkás trükk','Skateboard trick','Skateboard-Trick','滑板特技','M24 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M24 11l-6 11 10 5-2 10 M18 22l-8 14 M24 12l12 7 8-4 M4 38l40 4 M13 42v3 M35 44v3'],
['bmx','BMX freestyle','BMX freestyle','BMX-Freestyle','BMX 自由式','M9 29a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M39 29a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M9 38l13-19 8 19H9 M39 38l-8-24h8 M17 19h8 M24 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z M24 11l-7 9 12 6-5 9']]],
['tactical','Katonai és taktikai hangulat','Military & tactical','Militär & Taktik','军事与战术','#303d2d','#fff2d6','#d7d98d',[
['tactical-pack','Terepi hátizsák','Field backpack','Feldrucksack','野战背包','M8 12h32v33H8Z M15 12V6q9-8 18 0v6 M14 19h20v12H14Z M14 36h20 M5 18h3 M40 18h3 M12 10l-3-8 M36 10l3-8'],
['dogtag','Katonai biléta','Military-style tag','Erkennungsmarken-Stil','军牌风格','M13 7h22q5 0 5 5v28q0 5-5 5H13q-5 0-5-5V12q0-5 5-5Z M24 11a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z M15 24h18 M15 30h18 M15 36h12 M24 7q-8-9-16-3'],
['field-radio','Terepi rádió','Field radio','Feldfunkgerät','野战电台','M9 12h30v33H9Z M15 12V2 M29 12V6 M15 17h18v10H15Z M15 32h18 M15 37h18 M15 42h10'],
['parachute','Ejtőernyős','Parachutist','Fallschirmspringer','跳伞','M2 22a22 20 0 0 1 44 0Z M16 22Q15 7 24 2q9 5 8 20 M2 22l22 18 22-18 M16 22l8 18 8-18 M24 40v7'],
['camo-leaf','Álcázott erdei levél','Camouflage leaf','Tarnblatt','迷彩树叶','M5 38Q4 5 44 3q-2 40-35 40Z M5 43L37 10 M15 34l-4-13 M23 26l-3-13 M23 26l13-4 M31 18l10-3']]],
['rescue','Rendvédelem és mentés – stilizált','Public safety & rescue – stylized','Sicherheit & Rettung – stilisiert','公共安全与救援风','#1b304a','#fff','#8be7fa',[
['patrol-light','Járőrfény','Patrol light','Streifenlicht','巡逻灯','M7 36h34v9H7Z M13 36V24a11 11 0 0 1 22 0v12 M24 1v9 M4 9l7 7 M44 9l-7 7 M1 25h8 M39 25h8'],
['shield-safe','Biztonsági pajzs','Safety shield','Sicherheitsschild','安全盾牌','M24 3L43 10v16Q43 38 24 46 5 38 5 26V10Z M13 24l7 7 15-15'],
['fire-rescue','Tűzoltósisak','Fire helmet','Feuerwehrhelm','消防头盔','M4 30a20 20 0 0 1 40 0v5H4Z M1 35h46 M10 35v9h28v-9 M24 10v19 M14 16v13 M34 16v13'],
['mountain-rescue','Hegyimentő kötél','Mountain rescue rope','Bergrettungsseil','山地救援绳','M2 40L16 11l8 14 9-18 13 33Z M24 8q-8 6-8 14t9 11q9 0 9 7 M25 33v10 M21 43h8'],
['searchlight','Keresőlámpa','Searchlight','Suchscheinwerfer','探照灯','M8 9h20l-5 13v23H13V22Z M8 9L3 3 M28 9l12-6 M23 22h-10 M13 33h10 M28 15l18-4 M28 23l18 4']]],
['cosmic','Kozmikus és pszichedelikus','Cosmic & psychedelic','Kosmisch & psychedelisch','宇宙与迷幻','#3a2556','#fff','#d6a5ff',[
['galaxy','Spirálgalaxis','Spiral galaxy','Spiralgalaxie','旋涡星系','M24 24q3-7 10-1 8 12-7 17Q6 45 4 24 2 5 24 3q22 1 22 22 M24 24q-3 7-10 1-8-12 7-17Q42 3 44 24 M24 24v1'],
['saturn','Gyűrűs bolygó','Ringed planet','Ringplanet','环状行星','M24 8a16 16 0 1 0 0 32 16 16 0 1 0 0-32Z M2 34q-3-10 21-20 23-10 24 0t-23 20Q1 44 2 34Z M10 5h4 M12 3v4 M40 40h4 M42 38v4'],
['comet','Üstökös','Comet','Komet','彗星','M35 2a11 11 0 1 0 0 22 11 11 0 1 0 0-22Z M27 21L3 45l12-23 M21 11L2 25 M39 25L19 45'],
['eye-art','Pszichedelikus szem','Psychedelic eye','Psychedelisches Auge','迷幻之眼','M1 24Q24 0 47 24 24 48 1 24Z M24 10a14 14 0 1 0 0 28 14 14 0 1 0 0-28Z M24 15a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M24 20a4 4 0 1 0 0 8 4 4 0 1 0 0-8Z'],
['mandala-ray','Napmandala','Sun mandala','Sonnenmandala','太阳曼陀罗','M24 13a11 11 0 1 0 0 22 11 11 0 1 0 0-22Z M24 1l4 11 10-6-1 12 10 6-10 5 1 12-10-5-4 11-4-11-10 5 1-12-10-5 10-6-1-12 10 6Z M18 24l6-6 6 6-6 6Z']]],
['food','Vicces ételek és popkultúra','Funny food & pop','Lustiges Essen & Pop','趣味美食与流行','#f6e5cb','#382b32','#b64d4c',[
['pizza','Pizza szelet','Pizza slice','Pizzastück','披萨片','M3 4q22-7 42 0L24 45Z M6 12q17-7 36 0 M16 17a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z M30 16a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z M23 28a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z'],
['burger','Mosolygós hamburger','Happy burger','Fröhlicher Burger','微笑汉堡','M3 20q0-15 21-15t21 15Z M3 24l7 4 7-4 7 4 7-4 7 4 7-4 M3 30h42v5H3Z M4 39h40q-3 6-20 6T4 39Z M13 11h2 M23 8h2 M34 13h2'],
['donut','Színes fánk','Colorful donut','Bunter Donut','彩色甜甜圈','M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42Z M24 17a7 7 0 1 0 0 14 7 7 0 1 0 0-14Z M10 13l4 4 M22 7v5 M35 12l-4 4 M38 25h5 M33 37l-4-4 M15 36l3-4 M6 25h5'],
['coffee','Kávéfüggő','Coffee lover','Kaffeeliebhaber','咖啡爱好者','M5 15h31v18q-15 16-31 0Z M36 18h5q9 0 3 10h-8 M3 43h43 M13 11q-5-5 0-10 M23 11q-5-5 0-10 M16 26h3 M25 26h3'],
['taco','Taco','Taco','Taco','墨西哥卷饼','M2 34a22 22 0 1 1 44 0Z M6 27l6-5 5 5 7-8 6 7 6-5 6 6 M12 13l3 3 M25 8v5 M36 14l-3 3 M3 34h42']]],
['retro','Retro, VHS és képregény','Retro, VHS & comics','Retro, VHS & Comics','复古录像与漫画','#efe1be','#312844','#9f3f5c',[
['vhs','VHS kazetta','VHS cassette','VHS-Kassette','录像带','M3 9h42v30H3Z M8 13h32v16H8Z M15 21a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M33 21a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M20 21h8 M10 35h28'],
['crt','Régi képcsöves tévé','Retro CRT TV','Röhrenfernseher','复古电视','M3 12h42v29H3Z M8 17h26v19H8Z M18 12L9 2 M24 12l9-10 M38 21h3 M38 28h3 M10 41v5 M38 41v5'],
['comic-pop','Képregény robbanás','Comic burst','Comic-Explosion','漫画爆炸框','M24 1l7 12 13-6-4 14 8 6-13 5 4 14-15-7-9 8-4-14L1 27l11-8L6 5l13 9Z M24 14v12 M24 32v2'],
['joystick','Régi joystick','Retro joystick','Retro-Joystick','复古摇杆','M4 30h40v14H4Z M20 30l7-17 M27 4a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z M10 35h9v4h-9Z M34 35h5v4h-5Z'],
['film-reel','Filmkamera','Film camera','Filmkamera','电影摄影机','M7 21h28v22H7Z M14 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M32 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M35 26l12-6v22l-12-6 M14 10v2 M32 10v2']]],
['surreal','Extrém szürrealizmus és absztrakt','Extreme surreal & abstract','Extremer Surrealismus & Abstraktion','极致超现实与抽象','#37274d','#fff','#aef0c8',[
['impossible','Lehetetlen lépcső','Impossible stairs','Unmögliche Treppe','不可能阶梯','M3 16L24 3l21 13-10 6-11-7-11 7v13l11 7V29l11-7v13L24 47 3 35Z M7 19l6 3 M35 22l10-6 M3 35l10-6 M24 42l11-7'],
['melting-clock','Olvadó idő','Melting time','Schmelzende Zeit','融化时间','M24 3q21 0 21 21 0 13-11 17l-3-13-5 19-5-7-5 5-3-11-9-3Q0 3 24 3Z M24 8v15l11 6 M10 13h2 M36 13h2 M12 27h2'],
['eye-pyramid','Szem és piramis','Eye pyramid','Augenpyramide','眼睛金字塔','M24 2L47 45H1Z M9 35Q24 16 39 35 24 48 9 35Z M24 26a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M24 32v5'],
['geometric-face','Geometrikus arc','Geometric face','Geometrisches Gesicht','几何脸谱','M24 3l20 9v24L24 46 4 36V12Z M4 12l20 12 20-12 M24 24v22 M10 19l7 4 M31 23l7-4 M17 34l7-5 7 5 M24 3v21'],
['liquid-wave','Folyékony geometria','Liquid geometry','Flüssige Geometrie','流体几何','M2 12Q14-5 24 12T46 12 M2 24q12-17 22 0t22 0 M2 36q12-17 22 0t22 0 M3 45l12-6 10 6 10-6 12 6']]]
];
const treatments=[['cover','Borító / poszter','Cover / poster','Cover / Poster','封面／海报'],['comic','Képregény','Comic','Comic','漫画'],['neon','Neon / éjszakai','Neon / night','Neon / Nacht','霓虹／夜景'],['etch','Metszet / gravír','Engraved / monochrome','Gravur / Schwarzweiß','雕刻／黑白']];
const shapes=['large','square','rectangle','circle'];
const marks=new Map();
const groups=categories.map((g,gi)=>{const [key,hu,en,de,zh,bg,fg,ac,items]=g;const rows=[];items.forEach((v,mi)=>{const [id,...labels]=v;const path=labels.pop();marks.set(key+'-'+id,path);treatments.forEach((t,vi)=>{const k='ex-'+key+'-'+id+'-'+t[0],colors=vi===3?['#ffffff','#151515','#151515']:vi===2?['#101522','#ffffff',ac]:vi===1?['#fff2dc','#20202c',darkAccent(ac)]:[bg,fg,ac];const a=Object.freeze([k,...labels.map((n,i)=>n+' – '+t[i+1]),...colors,'extreme',(key==='cosmic'&&id==='mandala-ray'&&vi===2)?1:(gi+mi+vi)%2,shapes[vi],key+'-'+id,t[0],gi]);rows.push(a);});});return Object.freeze({labels:Object.freeze([hu,en,de,zh]),themes:Object.freeze(rows)});});
function darkAccent(hex){const rgb=hex.slice(1).match(/../g).map(s=>parseInt(s,16));return '#'+rgb.map(v=>Math.floor(v*.43).toString(16).padStart(2,'0')).join('');}
const themes=Object.freeze(groups.flatMap(g=>g.themes));
if(themes.length!==360||marks.size!==90||new Set(themes.map(a=>a[0])).size!==360)throw Error('ECC extreme catalogue count');
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const icon=(key,x,y,size,ac,stroke=2.2)=>`<g transform="translate(${x} ${y}) scale(${size/48})" data-ecc-extreme-motif="${key}" fill="none" stroke="${ac}" stroke-width="${stroke}" stroke-linejoin="round" stroke-linecap="round"><path d="${marks.get(key)}"/></g>`;
function scenery(kind,w,h,ac){let s='';const line=(d,sw=3,opacity=.18)=>`<path d="${d}" fill="none" stroke="${ac}" stroke-width="${sw}" opacity="${opacity}"/>`;
 if(kind==='cover'){for(let i=0;i<15;i++){const y=h*.42+i*19;s+=line(`M0 ${y}H${w}`,2,.25);}s+=`<circle cx="${w*.78}" cy="${h*.24}" r="${Math.min(w,h)*.22}" fill="${ac}" opacity=".15"/><path d="M0 ${h*.8}L${w*.25} ${h*.48} ${w*.45} ${h*.65} ${w*.7} ${h*.38} ${w} ${h*.75}V${h}H0Z" fill="${ac}" opacity=".24"/>`;}
 if(kind==='comic'){for(let i=0;i<13;i++){const x=i*w/12;s+=line(`M${w/2} ${h/2}L${x} 0 M${w/2} ${h/2}L${x} ${h}`,7,.2);}for(let x=0;x<w;x+=24)for(let y=0;y<h;y+=24)if((x+y)%48===0)s+=`<circle cx="${x}" cy="${y}" r="2.8" fill="${ac}" opacity=".15"/>`;}
 if(kind==='neon'){for(let i=0;i<12;i++){const x=i*w/11;s+=line(`M${w/2} ${h*.3}L${x} ${h}`,3,.3);}for(let i=0;i<8;i++){const y=h*.42+i*i*h*.012;s+=line(`M0 ${y}H${w}`,3,.28);}for(let i=1;i<5;i++)s+=`<rect x="${i*13}" y="${i*13}" width="${w-i*26}" height="${h-i*26}" rx="22" fill="none" stroke="${ac}" stroke-width="2" opacity=".2"/>`;}
 if(kind==='etch'){for(let i=-h;i<w;i+=17)s+=line(`M${i} ${h}l${h} ${-h}`,1.5,.14);s+=`<rect x="13" y="13" width="${w-26}" height="${h-26}" rx="20" fill="none" stroke="${ac}" stroke-width="2" stroke-dasharray="8 7"/>`;}
 return s;}
function render(d,q,a,hp){const {qrSvg,textLine,shape,scan,artwork,fit,opacity}=hp;const bg=a[5],fg=a[6],ac=a[7],key=a[11],kind=a[12];const circle=shape==='circle',large=shape==='large',wide=shape==='rectangle',w=circle?650:large?800:wide?700:600,h=wide?450:w;const clip=circle?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-3}"/>`:`<rect x="3" y="3" width="${w-6}" height="${h-6}" rx="24"/>`;
 let s=`<defs><clipPath id="ecc-extreme-clip">${clip}</clipPath></defs><g clip-path="url(#ecc-extreme-clip)">${rect(0,0,w,h,bg)}${scenery(kind,w,h,ac)}`;
 if(artwork&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(artwork))s+=`<image x="0" y="0" width="${w}" height="${h}" href="${artwork}" opacity="${Math.max(0,Math.min(1,Number(opacity)||0))}" preserveAspectRatio="xMidYMid ${fit==='contain'?'meet':'slice'}"/>`;
 const plate=(x,y,W,H)=>rect(x,y,W,H,bg,kind==='comic'?5:kind==='etch'?0:13);
 const mark=(x,y,sz)=>{let p='';if(kind==='comic')p+=`<circle cx="${x+sz/2}" cy="${y+sz/2}" r="${sz*.56}" fill="${ac}" opacity=".12"/>`;if(kind==='neon')p+=`<rect x="${x-4}" y="${y-4}" width="${sz+8}" height="${sz+8}" rx="9" fill="none" stroke="${ac}" opacity=".65" stroke-width="2"/>`;if(kind==='etch')p+=`<circle cx="${x+sz/2}" cy="${y+sz/2}" r="${sz*.56}" fill="none" stroke="${ac}" stroke-width="1.8"/>`;return p+icon(key,x,y,sz,ac,kind==='etch'?1.65:kind==='comic'?3:2.2);};
 let qx,qy;
 if(wide){qx=a[9]?276:24;qy=25;const x=a[9]?17:435,cx=x+123; s+=plate(x,15,247,420)+rect(x+12,23,223,kind==='comic'?8:4,ac,2)+mark(cx-61,38,122);s+=textLine('EMERGENCY',cx,184,225,32,fg,21,'middle')+textLine('CARD',cx,222,225,35,fg,23,'middle')+textLine('OFFLINE',cx,255,225,23,fg,17,'middle');s+=rect(x+9,278,229,56,fg,6)+textLine(scan,cx,314,210,27,bg,18,'middle')+textLine('Powered by',cx,380,225,16,fg,14,'middle')+textLine('Kisstontour',cx,404,225,20,fg,15,'middle');}
 else{const cx=w/2;qx=cx-200;qy=circle?125:large?180:100;const hw=circle?364:large?690:560,hy=circle?50:large?24:12,hh=circle?66:large?143:80,sz=circle?48:large?117:62;const left=kind!=='comic',ix=left?cx-hw/2+17:cx+hw/2-sz-17,fx=cx+(left?1:-1)*(sz+17)/2,tw=hw-sz-46;s+=plate(cx-hw/2,hy,hw,hh)+mark(ix,hy+(hh-sz)/2,sz);s+=textLine('EMERGENCY CARD',fx,hy+hh*.49,tw,large?41:30,fg,18,'middle')+textLine('OFFLINE',fx,hy+hh*.8,tw,large?27:18,fg,14,'middle');const fy=qy+408,fw=circle?364:large?650:540,fh=large?143:72;s+=plate(cx-fw/2,fy,fw,fh)+rect(cx-fw/2+9,fy+5,fw-18,large?60:34,fg,6)+textLine(scan,cx,fy+(large?46:30),fw-32,large?38:25,bg,18,'middle')+textLine('Powered by Kisstontour',cx,fy+(large?98:57),fw-20,large?21:16,fg,14,'middle');}
 // QR painted last; the border lies well outside its four-module quiet zone.
 s+=qrSvg(q,qx,qy,400)+'</g>';s+=circle?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-7}" fill="none" stroke="${ac}" stroke-width="5"/>`:`<rect x="7" y="7" width="${w-14}" height="${h-14}" rx="21" fill="none" stroke="${ac}" stroke-width="5"/>`;
 return {w,h,mmw:w/10,mmh:h/10,s};}
window.ECC_EXTREME=Object.freeze({groups:Object.freeze(groups),themes,render});
})();
