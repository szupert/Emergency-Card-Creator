/* ECC v1.8 — original character/scene die-cut illustrations.
 * QR remains the real, unmodified 40 mm QR from ECC. No official art or external assets. */
'use strict';
(()=>{
const P=(d,f='none',s='#202531',sw=7)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E=(cx,cy,rx,ry,f,s='#202531',sw=7)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const C=(x,y,r,f,s='#202531',sw=7)=>E(x,y,r,r,f,s,sw);
const R=(x,y,w,h,r,f,s='#202531',sw=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const metal='#b7c8d1',darkmetal='#697f90',shine='#e9f4f4',ink='#202531';
const limb=(d,col=metal)=>P(d,'none',ink,52)+P(d,'none',col,39);
const glove=(x,y,angle=0,col=metal)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${P('M-25 16Q-41 4-33-10L-26-26Q-20-35-10-25L-5-13Q5-35 15-24L17-12Q31-29 36-15L32 10Q25 37 2 34Z',col,ink,6)}${P('M-10-12L-7 12M16-12L12 12M30-8L23 14','none',ink,4)}</g>`;
const starPath=(cx,cy,r1,r2,n=5)=>Array.from({length:2*n},(_,i)=>{let a=i*Math.PI/n-Math.PI/2,r=i%2?r2:r1;return `${i?'L':'M'}${cx+Math.cos(a)*r} ${cy+Math.sin(a)*r}`}).join(' ')+'Z';
const board=(x,y,bg,fg,ac,qrSvg,q,textLine,scan,variant='regular')=>{
 // A 400×400-unit square is a full 40×40 mm including the quiet zone.
 // All words and art are OUTSIDE the square; no hands, beak or feet cover it.
 const rounded=variant==='industrial'?4:variant==='comic'?23:12;
 return R(x-21,y-59,442,518,rounded,bg,ink,8)+R(x-11,y-49,422,39,7,ac,'none',0)
 +textLine('EMERGENCY CARD',x+200,y-22,394,29,bg,19,'middle')

 +textLine(scan,x+200,y+428,400,25,fg,17,'middle')
 +textLine('Powered by Kisstontour',x+200,y+450,400,15,fg,12,'middle');
};
const wheel=(x,y,r)=>C(x,y,r,'#232a34',ink,8)+C(x,y,r*.72,'#707e8d',ink,5)+C(x,y,r*.56,'#d7e1e3',ink,4)+Array.from({length:10},(_,i)=>{let a=i*Math.PI/5;return P(`M${x} ${y}L${x+Math.cos(a)*r*.52} ${y+Math.sin(a)*r*.52}`,'none','#526271',4)}).join('')+C(x,y,r*.15,'#fe8c32',ink,4);
const designs=[
 {id:'robot-hold',names:['Futurama-hangulatú robot – QR a kezében','Retro cartoon robot holding QR','Retro-Roboter hält QR','复古机器人手持二维码'],w:1050,h:790,x:582,y:261,pal:['#334e60','#ffffff','#b8e4ed'],cut:'M235 22Q198 24 198 65V83Q113 99 104 185L93 271Q43 287 38 350L44 467Q39 514 85 541L120 568L110 664Q40 685 32 733Q30 767 92 773H487Q540 770 539 734Q531 697 470 676L461 537L541 506V740H1015V195H548V246L478 225L472 129Q458 93 375 77V62Q375 24 335 22Z',art:()=>{
 let s=E(289,740,243,29,'#536a7b','none',0);
 s+=limb('M211 534Q197 603 193 680')+limb('M363 534Q386 600 386 682');
 for(let i=0;i<5;i++){s+=P(`M${170-i*1} ${557+i*25}q22 9 44 3M${354+i*3} ${557+i*25}q22 10 43-2`,'none',ink,5);}
 s+=P('M153 667Q128 680 95 691Q67 703 65 734L232 737Q248 723 240 701L223 675Z',darkmetal)+P('M355 670Q330 689 330 731L502 735Q513 721 498 704Q467 682 414 673Z',darkmetal);
 s+=P('M158 291Q165 266 212 264H359Q410 267 420 309L442 503Q440 546 402 558H175Q137 551 138 513Z',metal)+P('M168 300Q165 280 218 280H349L366 548H181Q151 542 152 513Z',shine,'none',0);
 s+=R(211,342,153,154,22,darkmetal)+R(222,355,130,130,15,'#9bafb9')+R(319,414,16,30,6,'#edc657',ink,5)+P('M230 367h112M230 475h112','none','#627788',4);
 s+=limb('M164 331Q83 344 101 413L145 468')+limb('M415 327Q476 347 516 409L566 421');
 for(let i=0;i<4;i++){s+=P(`M${91+i*3} ${359+i*20}l39-9M${453+i*23} ${348+i*17}l-24 29`,'none',ink,4);}
 s+=glove(140,467,24)+glove(551,420,-82);
 s+=P('M203 277V249H357V277',darkmetal)+P('M142 160Q143 99 210 86H348Q414 99 417 158V267Q407 296 367 299H184Q145 292 142 267Z',metal)+P('M158 157Q162 106 209 102H252L241 284H185Q161 282 158 260Z',shine,'none',0);
 s+=R(161,156,246,75,25,'#232934',ink,8)+R(173,167,221,53,18,'#fff8d5','none',0)+R(205,176,22,34,4,'#25272a','none',0)+R(318,176,22,34,4,'#25272a','none',0);
 s+=R(196,244,172,38,10,'#f1deb2',ink,5)+P('M199 262H364M223 246v33M248 246v33M273 246v33M299 246v33M325 246v33M350 246v33','none','#6c6555',3);
 s+=P('M275 88V45','none',ink,17)+C(275,34,18,'#e1b563',ink,6)+P('M156 136q35-25 88-26','none','#fff',6);
 return s;},overlay:()=>glove(1004,425,81)},
 {id:'duck-sit',names:['Donald-hangulatú matrózkacsa – a QR-on ül','Sailor duck sitting on QR','Matrosenente sitzt auf QR','水手鸭坐在二维码上'],w:660,h:1070,x:130,y:584,pal:['#144b93','#ffffff','#ffe064'],cut:'M94 285Q45 265 44 226Q29 170 100 135L174 117Q158 67 210 37Q280 7 367 24L455 49Q493 66 492 110L491 148Q557 183 571 248Q604 272 628 320Q640 372 591 402L577 441Q637 462 625 513Q619 539 577 553V1046H82V551Q24 541 28 492Q21 447 80 426L97 369Q54 338 94 285Z',art:()=>{
 let s=P('M141 317Q77 367 70 434Q62 478 115 495L207 466Q253 500 334 490Q411 502 484 477L564 491Q601 470 585 429L493 323Z','#ffffff');
 s+=P('M174 316Q227 304 271 341H386Q438 313 491 330L528 437Q480 479 414 477L335 448 250 481Q169 483 120 442Z','#2267bd');
 s+=P('M208 333l58 46 69-22 66 22 63-46-17 74-46 12-66-43-67 43-46-12Z','#f3f5f8');
 s+=P('M331 373q-35-26-63-10l11 54q32-3 52-25 28 22 55 25l12-54q-28-16-67 10Z','#e84242',ink,6)+C(334,383,15,'#b52e39',ink,4);
 s+=P('M111 399q-48 21-43 60 17 26 60 7l27-23 23 14q24-9 12-30l-33-21Z','#ffffff')+P('M532 399q48 21 43 60-17 26-60 7l-27-23-23 14q-24-9-12-30l33-21Z','#ffffff');
 
 
 s+=P('M135 217Q122 138 214 112Q270 99 304 119Q367 95 427 118Q508 145 514 219Q525 305 460 338Q382 371 306 340Q212 371 145 312Q113 280 135 217Z','#fffdf7');
 s+=E(260,216,49,71,'#ffffff',ink,6)+E(360,216,49,71,'#ffffff',ink,6)+E(278,230,18,37,'#273b50','none',0)+E(341,230,18,37,'#273b50','none',0)+C(284,216,7,'#fff','none',0)+C(347,216,7,'#fff','none',0);
 s+=P('M230 278Q270 250 327 254Q387 250 432 278L542 295Q566 307 545 331Q508 365 411 350Q359 386 297 368L203 339Q167 318 194 297Z','#f9b245',ink,7)+P('M203 328Q310 346 407 331Q468 336 536 316','none','#9a5624',6)+P('M282 355q47 20 94-5','none','#c16c2e',4)+P('M313 277q8-11 20-7','none','#a46837',4);
 s+=P('M156 134Q125 113 165 78Q206 40 310 43Q398 30 460 62Q490 82 474 115L453 145Q309 111 156 134Z','#2874cb',ink,8)+P('M156 134Q300 110 453 145L450 171Q288 148 147 158Z','#f2f5f6',ink,7)+P('M376 81q77-5 95 2l12 24-50 13','none','#143e74',6)+P('M290 46Q273 21 251 27','none',ink,13);
 return s;},overlay:()=>`<g transform="translate(0 -33)">${P('M245 466Q219 483 209 516L132 530Q103 539 111 556Q153 574 226 558L278 536 285 485Z','#f5a237')+P('M413 466Q439 483 449 516L526 530Q555 539 547 556Q505 574 432 558L380 536 373 485Z','#f5a237')+P('M150 547q32 5 58-7M507 547q-32 5-58-7','none','#b06428',5)}</g>`},
 {id:'sponge-hug',names:['Tengeri szivacs – QR ölelés','Sea sponge hugging QR','Meeresschwamm umarmt QR','海绵抱着二维码'],w:795,h:920,x:197,y:345,pal:['#743a2a','#ffffff','#ffdf61'],cut:'M140 25Q185 13 222 29L278 22 319 34 384 20 439 36 500 24 551 36 629 22Q681 24 687 76L682 247Q764 263 771 336L750 410Q773 446 737 483L657 511 646 763Q695 782 690 832L654 893H455L418 852 379 891H145Q100 859 121 821L145 765 142 513 62 494Q19 476 40 435L28 335Q25 277 109 249L106 73Q102 27 140 25Z',art:()=>{
 let s=P('M137 64Q172 41 211 61L276 43 327 61 385 43 449 61 505 43 558 61 644 45 665 85 651 755Q610 779 555 760L499 780 445 762 387 782 332 764 273 779 217 760 145 778 125 739Z','#f6d14d',ink,8);
 for(const [x,y,r] of [[169,112,21],[610,130,24],[187,250,15],[595,247,16],[149,486,12],[650,566,17],[184,689,18],[608,708,23],[276,86,10],[501,79,14]])s+=E(x,y,r,r*.75,'#cc9b2d','#ba8a28',4);
 s+=E(304,164,82,91,'#fff')+E(486,164,82,91,'#fff')+E(321,172,33,45,'#78bbd9',ink,5)+E(469,172,33,45,'#78bbd9',ink,5)+E(321,176,15,26,ink,'none',0)+E(469,176,15,26,ink,'none',0)+C(327,161,9,'#fff','none',0)+C(475,161,9,'#fff','none',0);
 s+=P('M370 205q-1-45 26-46 37 1 36 40l-10 29','none',ink,7)+P('M276 251Q395 314 519 247Q493 326 397 322Q304 321 276 251Z','#6b342f')+R(357,264,31,34,4,'#fff',ink,4)+R(405,264,31,34,4,'#fff',ink,4)+E(400,306,45,11,'#eb8174','none',0);
 s+=limb('M139 305Q64 284 63 354L104 437','#f9d750')+limb('M654 305Q726 285 730 354L686 437','#f9d750');
 s+=P('M144 756H646V808H144Z','#f8f6e8')+P('M144 808H646V847H144Z','#754c33')+P('M381 757l17 19-17 34-17-34Z','#da3c43',ink,4);
 s+=limb('M235 839V863','#f7d34e')+limb('M553 839V863','#f7d34e')+P('M215 851q-50 0-60 34h113v-29Z','#30333b')+P('M537 851q-50 0-60 34h113v-29Z','#30333b');return s;},overlay:()=>glove(166,493,-10,'#f8d64e')+glove(628,493,178,'#f8d64e')},
 {id:'wheelie-road',names:['Egykerekezés – stunt QR tábla','Wheelie stunt QR sign','Wheelie-Stunt QR-Schild','翘头特技二维码牌'],w:1210,h:760,x:735,y:250,pal:['#13262b','#ffffff','#ff9d35'],cut:'M35 558Q28 484 109 455L205 417 243 331 336 276 339 209Q311 128 368 80Q415 29 477 62L520 115 543 204 609 173Q652 134 705 155V187H1170Q1189 187 1189 208V721H716L690 663 574 692 393 704Q292 739 182 719Q78 741 42 669Z',art:()=>{
 let s=P('M31 642Q234 663 404 620L669 572 703 685H49Z','#4a6170','none',0)+P('M54 684Q280 696 501 655','none','#f8d769',9)+P('M26 613l135-6M41 583l112-12M60 554l86-13','none','#f59b37',13);
 s+=wheel(207,565,131)+wheel(590,262,107);
 s+=P('M207 565L375 405 442 470 207 565 M375 405l-24-89 149-52 90-2 M442 470l148-208','none','#17232b',24)+P('M207 565L375 405 442 470 207 565 M375 405l-24-89 149-52 90-2 M442 470l148-208','none','#f48232',14);
 s+=P('M375 405l-76-87q12-25 60-36l148-34 34 43-54 74-112 40Z','#ff8734',ink,9)+P('M299 319l-89 3-37 33 126-8 39-22Z','#2e353f')+P('M365 423l49-44 66 15 23 56-46 51-76-10Z','#aeb7bd')+C(428,447,32,'#d5e0e1')+P('M324 342l-29-39 114-47 34 24Z','#ffd16b',ink,5)+P('M512 271L487 207l52-24','none',ink,14)+P('M548 203l-34-52-30 17','none','#e1e8e9',9);
 s+=P('M396 278Q372 253 369 215L389 141Q440 124 471 158L497 237 450 277Z','#263a49',ink,8)+P('M389 201l-36 88 51 84-58 73-43-19 34-63-48-83 43-100Z','#324653',ink,10)+P('M343 436l-48 6-14 20 87 9 17-28Z','#24262d');
 s+=limb('M462 178L484 213 518 175','#364b5c')+glove(519,172,-58,'#292f39');
 s+=P('M360 126Q358 64 420 59Q475 56 494 109L486 153 415 168 370 152Z','#f0f3f5',ink,8)+P('M385 100q42-23 103 2l-1 35-64 12-28-15Z','#263442')+P('M392 74l31-5 34 8','none','#f17e2f',12);return s;}},
 {id:'zone-mask',names:['Zóna-túlélő – gázmaszk és QR dögcédula','Zone survivor mask & QR tag','Zonen-Überlebender mit QR-Marke','禁区生存者与二维码牌'],w:950,h:1000,x:64,y:479,pal:['#28382d','#ffffff','#cce480'],cut:'M182 67Q259 22 385 24L559 48Q685 36 792 133Q912 245 912 391V671Q940 753 916 905L865 956H41V420L104 415Q75 281 104 175Z',art:()=>{
 let s=P('M129 374Q103 230 180 134Q233 50 384 48Q491 36 555 103Q697 63 797 171Q876 255 882 404L849 565 893 825Q889 911 834 945H222L96 886 98 511Z','#64724b',ink,9);
 for(let i=0;i<13;i++)s+=P(`M${160+i*54} ${100+(i%3)*55}q46 30 65 100l-45 25-43-55Z`,'#8a9567','none',0);
 s+=P('M273 171Q400 101 563 155Q707 190 770 329L738 519 626 641H435L316 508 244 330Z','#273b32',ink,11)+P('M334 242Q416 172 552 190Q682 210 719 311L688 505 614 594H450L365 508 312 328Z','#94a078',ink,9);
 s+=E(428,331,91,83,'#242f30',ink,13)+E(623,331,82,80,'#242f30',ink,13)+E(428,331,67,61,'#bcd18b',ink,7)+E(623,331,59,58,'#bcd18b',ink,7)+P('M391 308l48-24M590 304l40-20','none','#f2f3c9',9);
 s+=P('M489 408Q523 379 565 406L607 498 560 564H487L447 500Z','#384840',ink,8)+C(526,492,49,'#6b796b',ink,7)+C(526,492,31,'#263831',ink,5)+Array.from({length:5},(_,i)=>P(`M506 ${475+i*9}h40`,'none','#aab68e',4)).join('');
 s+=P('M383 425L319 443 301 504 359 552 409 528Z','#5d6c60',ink,9)+P('M664 423L740 440 758 501 698 553 647 529Z','#5d6c60',ink,9)+P('M325 463l64 57M705 464l-40 55','none','#26362d',8);
 s+=P('M635 644Q729 613 808 662L853 934H570L545 707Z','#526144',ink,8)+P('M666 678l112 7 29 154-122-14Z','#313f35',ink,6)+R(713,735,52,93,7,'#b0b47a',ink,5)+P('M723 747h32M723 762h32M723 777h32','none','#313f35',5);
 s+=P('M547 605q-29 63-69 110','none','#c1cc9a',14)+P('M556 614q-29 63-69 110','none','#28382d',4);return s;}},
 {id:'vinyl-cover',names:['Pszichedelikus bakelit – QR albumborító','Psychedelic vinyl QR album sleeve','Psychedelische Vinyl-QR-Plattenhülle','迷幻黑胶二维码唱片封套'],w:1090,h:755,x:110,y:176,pal:['#491e63','#ffffff','#fce166'],cut:'M34 28H657Q704 15 766 30Q1044 45 1060 310Q1090 574 820 700Q735 748 653 721H34Q16 721 16 704V48Q16 28 34 28Z',art:()=>{
 let s=C(704,370,350,'#181725',ink,10);for(let r=320;r>90;r-=16)s+=C(704,370,r,'none',r%32?'#42404f':'#5b516b',3);s+=C(704,370,115,'#e99048',ink,6)+C(704,370,64,'#893a8a',ink,4)+C(704,370,12,'#fcf2de',ink,4);
 s+=R(38,48,620,660,12,'#743189',ink,10);const colors=['#f66164','#ffb04a','#f7e46f','#31cbb5','#5069c8'];
 for(let i=0;i<5;i++)s+=P(`M45 ${95+i*19}Q${150+i*18} ${12+i*11} ${287+i*13} 115T649 ${80+i*20}V${135+i*18}Q${500-i*8} ${214+i*15} ${312+i*12} 164T45 ${162+i*19}Z`,colors[i],'none',0);
 for(let i=0;i<5;i++)s+=P(`M45 ${600+i*15}Q170 ${510+i*22} 320 ${600+i*15}T649 ${553+i*19}V${575+i*20}Q460 ${700+i*5} 320 ${626+i*16}T45 ${624+i*16}Z`,colors[i],'none',0);
 s+=P(starPath(594,107,40,17),'#fbeb82',ink,3)+P(starPath(76,650,32,14),'#fbeb82',ink,3);
 s+=P('M772 78Q961 126 1009 310','none','#b2a1c3',8)+P('M874 660q89-40 133-113','none','#b2a1c3',6);return s;}},
 {id:'star-comic',names:['Szupercsillag – képregényes QR','Superstar comic QR','Superstern Comic-QR','超级星星漫画二维码'],w:920,h:910,x:260,y:280,pal:['#9e2342','#fff','#fff26c'],cut:'M455 20Q473 16 488 47L570 179 713 93Q740 78 746 110L765 242 887 280Q907 286 891 309L802 425 901 574Q914 595 887 606L746 642 774 819Q777 847 751 836L584 759 471 887Q459 900 444 885L333 763 166 838Q138 852 144 820L164 644 27 606Q9 599 22 574L119 426 29 310Q12 288 39 280L154 242 172 110Q179 77 205 94L349 180 434 46Z',art:()=>{
 let s=P(starPath(460,451,415,295,8),'#ef455d','#6d2147',11)+P(starPath(460,451,358,255,8),'#ffdf55','#9e2342',9)+P(starPath(460,451,307,244,8),'#fff1a0','none',0);
 for(let i=0;i<25;i++){let x=74+(i*113)%766,y=95+(i*177)%705;s+=C(x,y,4+i%3,'#e96653','none',0);}
 s+=E(390,161,29,39,'#fff',ink,5)+E(529,161,29,39,'#fff',ink,5)+E(399,169,10,19,ink,'none',0)+E(521,169,10,19,ink,'none',0)+P('M423 197Q460 225 498 197','none','#8f3343',8)+P(starPath(180,269,36,14),'#fff8be','#91374c',4)+P(starPath(746,260,32,14),'#fff8be','#91374c',4);return s;}},
 {id:'ufo-beam',names:['UFO – mentőfényben lebegő QR','UFO rescue beam QR','UFO-Rettungsstrahl QR','飞碟救援光束二维码'],w:1020,h:930,x:310,y:420,pal:['#1b385d','#ffffff','#9ef4d4'],cut:'M154 248Q95 235 47 289Q6 332 52 382Q85 426 236 446L164 871Q160 908 201 912H819Q861 906 856 871L784 446Q935 426 968 382Q1014 332 973 289Q925 235 866 248Q834 104 696 55Q510-6 324 55Q186 104 154 248Z',art:()=>{
 let s=P('M341 366L194 887H826L679 366Z','#64dcc0',ink,7)+P('M412 390L342 887H678L608 390Z','#a6f8db','none',0)+P('M285 613l-52 184M735 613l52 184','none','#e0ffcf',8);
 s+=E(510,328,468,113,'#425f87',ink,9)+E(510,290,438,100,'#accee1',ink,8)+P('M234 269Q249 81 510 69Q771 81 786 269Q710 329 510 332Q310 329 234 269Z','#8ce3e1',ink,9)+P('M261 251Q286 113 407 101','none','#e2ffff',13)+P('M316 268Q381 183 510 201Q639 183 704 268L658 308H361Z','#293e65',ink,7);
 s+=P('M436 187Q439 124 510 124Q581 124 584 187Q575 240 510 262Q445 240 436 187Z','#a4d985',ink,6)+E(473,186,22,32,'#203744',ink,4)+E(547,186,22,32,'#203744',ink,4)+P('M490 231q20 13 40 0','none','#324943',6)+P('M502 124L490 97M518 124l13-27','none','#324943',6)+C(489,96,7,'#f9d572',ink,3)+C(532,96,7,'#f9d572',ink,3);
 for(let i=0;i<7;i++)s+=E(155+i*118,343,34,16,i%2?'#fce688':'#95f5e3',ink,5);
 s+=E(510,399,123,33,'#f3ffd5',ink,6);return s;}}
];
const themes=Object.freeze(designs.map(d=>Object.freeze(['dc-'+d.id,...d.names,...d.pal,'diecut',0,'auto'])));
const groups=Object.freeze([{labels:Object.freeze(['Karakteres, formavágott matricák','Character & die-cut stickers','Figuren & Konturaufkleber','角色与异形贴纸']),themes}]);
function render(d,q,a,hp){const spec=designs.find(x=>'dc-'+x.id===a[0]);if(!spec)throw Error('unknown die-cut design');const {w,h,x,y,pal,cut}=spec;const {qrSvg,textLine,scan,artwork,fit,opacity}=hp;const [bg,fg,ac]=pal;
 // A white vinyl-like contour surrounds the artwork; the SVG/PNG outside is transparent.
 // The outline and image clip are exported with the design, not as a machine-specific cutter job.
 const clipId='ecc-diecut-'+spec.id;
 let s=`<defs><clipPath id="${clipId}">${P(cut,'white','none',0)}</clipPath></defs>${P(cut,bg,'#ffffff',12)}<g clip-path="url(#${clipId})">`;
 if(artwork&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(artwork))s+=`<image x="0" y="0" width="${w}" height="${h}" opacity="${Math.max(0,Math.min(1,Number(opacity)||0))}" href="${esc(artwork)}" preserveAspectRatio="xMidYMid ${fit==='contain'?'meet':'slice'}"/>`;
 s+=spec.art();
 s+=board(x,y,bg,fg,ac,qrSvg,q,textLine,scan,spec.id==='zone-mask'?'industrial':'regular');
 if(spec.overlay)s+=spec.overlay();
 // The same QR is repainted LAST, un-clipped, so nothing can obscure even one pixel.
 s+='</g>'+P(cut,'none','#26303b',2).replace('<path ','<path data-ecc-cut-outline="true" ')+qrSvg(q,x,y,400);
 return {w,h,mmw:w/10,mmh:h/10,s};
}
window.ECC_DIECUT=Object.freeze({themes,groups,render});
})();
