/* ECC v1.6 — 100 original vector motifs. No game assets, official badges or external resources. */
'use strict';
(()=>{
const P=(d,fill='none',stroke='currentColor',sw=2.2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
const C=(x,y,r,f='none',st='currentColor')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="2"/>`;
const R=(x,y,w,h,f='none',st='currentColor',r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="2"/>`;
const star=(n=5,outer=20,inner=9)=>Array.from({length:2*n},(_,i)=>{const a=i*Math.PI/n-Math.PI/2,r=i%2?inner:outer;return `${(24+r*Math.cos(a)).toFixed(2)},${(24+r*Math.sin(a)).toFixed(2)}`}).join(' ');
const S=(fill='currentColor',st='none')=>`<polygon points="${star()}" fill="${fill}" stroke="${st}" stroke-width="2"/>`;
const wheel=(x,y,r=8)=>C(x,y,r)+C(x,y,2,'currentColor','none');
const marks={
 gasmask:P('M6 17Q6 4 24 4T42 17L39 35 29 44H19L9 35Z')+C(16,18,6)+C(32,18,6)+C(24,30,7)+P('M21 30h6 M24 27v6 M12 30l-7 5 5 5 M36 30l7 5-5 5'),
 metro:P('M4 43V23a20 20 0 0 1 40 0v20 M10 43V23a14 14 0 0 1 28 0v20 M6 44h36')+R(15,15,18,22)+P('M18 37l-6 7 M30 37l6 7 M18 28h12')+C(19,32,1,'currentColor')+C(29,32,1,'currentColor'),
 shelter:C(24,24,21)+C(24,24,14)+C(24,24,4,'currentColor')+P('M24 7v9 M41 24h-9 M24 41v-9 M7 24h9 M12 12l6 6 M36 12l-6 6 M12 36l6-6 M36 36l-6-6'),
 neoncity:P('M3 43H45 M5 43V20h8V9h8v34 M25 43V3h9v12h9v28 M8 27h3 M8 33h3 M16 17h2 M16 24h2 M28 10h3 M28 17h3 M28 24h3 M36 23h3 M36 30h3')+P('M0 5L8 13 M42 5l5 8','none','#ff3b9b',2),
 wolf:P('M4 8l13 7 7-5 7 5 13-7-5 22-15 14L9 30Z M12 21l8 3 M36 21l-8 3 M20 32l4 4 4-4 M24 36v5'),
 inferno:P('M25 2q6 13-2 20 12-4 14-13 12 17 2 29-8 11-20 8Q1 42 5 27q2-9 10-15-1 12 5 13 0-13 5-23Z','currentColor','none')+P('M23 27q-11 13 1 17 12-4-1-17Z','#151418','none'),
 flask:P('M17 3h14 M20 3v15L5 40q-2 5 4 5h30q6 0 4-5L28 18V3 M12 31h24')+C(23,36,3,'currentColor')+C(32,39,2,'currentColor'),
 voxel:P('M4 13L24 2l20 11v22L24 46 4 35Z M4 13l20 11 20-11 M24 24v22 M12 9l20 11 M17 6l20 11 M4 24l20 11 20-11 M14 19v21 M34 19v21'),
 portal:`<ellipse cx="13" cy="24" rx="9" ry="19" fill="none" stroke="currentColor" stroke-width="4"/><ellipse cx="35" cy="24" rx="9" ry="19" fill="none" stroke="#e88a39" stroke-width="4"/>`+P('M14 24h20 M26 17l8 7-8 7'),
 bunker:P('M2 32L11 9H37l9 23v12H2Z M11 9l13-6 13 6 M9 32h30 M17 44V29h14v15 M13 19h22'),
 tuner:P('M3 30l4-9 8-3 5-10h15l7 12 4 10v6H2v-6Z M9 21h30 M13 14h24 M7 29h9 M32 29h9')+wheel(11,36,5)+wheel(37,36,5),
 drift:wheel(12,33,7)+wheel(35,21,7)+P('M6 25l14-10 13-1 9 2 2 8-22 12-4-5 M20 15l4-8 11-1 7 7 M4 38L0 43 M13 43H1 M30 39L19 45'),
 pixel:P('M6 10h36v4h4v22h-8l-8-7H18l-8 7H2V14h4Z M10 18v12 M4 24h12')+R(33,18,5,5,'currentColor','none',0)+R(39,24,5,5,'currentColor','none',0),
 stealth:P('M24 3L43 14v10Q41 38 24 45 7 38 5 24V14Z M9 24Q24 10 39 24 24 38 9 24Z')+C(24,24,5,'currentColor'),
 frontier:P('M4 21q7-3 10-12h20q3 9 10 12l-4 4H8Z M14 17h20 M8 38q6-10 16-10t16 10 M24 28v17'),
 space:P('M24 2Q35 13 34 31l-10 8-10-8Q13 13 24 2Z M14 22L5 33v10l10-6 M34 22l9 11v10l-10-6 M20 39l4 7 4-7')+C(24,18,5),
 paratrooper:P('M3 21a21 19 0 0 1 42 0Z M15 21Q14 8 24 2q10 6 9 19 M3 21l21 18 21-18 M15 21l9 18 9-18 M24 39v7'),
 forest:P('M4 41l10-16H8l10-15H14L24 2l10 8h-4l10 15h-6l10 16Z M24 41v5'),
 urban:P('M3 44h42 M6 44V19h10V8h12v19h14v17 M11 25h2 M20 15h3 M20 21h3 M33 32h4 M33 38h4'),
 arcade:P('M9 4h30l-4 23 5 8v9H8v-9l5-8Z M15 9h18v13H15Z M13 32h22')+C(16,36,2,'currentColor')+C(31,36,2,'currentColor'),
 helmet:P('M3 28A21 21 0 0 1 45 28v4H3Z M8 32v5h26l7-5 M31 33v10 M17 33l4 10h10'),
 shield:P('M24 3L43 10v15Q41 38 24 45 7 38 5 25V10Z M24 10v27 M13 24h22'),
 chevron:P('M5 8l19 11L43 8v9L24 28 5 17Z M5 25l19 11 19-11v8L24 44 5 33Z','currentColor','none'),
 tank: R(4,27,40,13,'none','currentColor',6)+P('M8 27l5-10h22l5 10 M20 17v-6h10v6 M29 13h16')+C(11,33,3)+C(20,33,3)+C(29,33,3)+C(38,33,3),
 boots:P('M8 3h12l-1 22 9 7v12H3V31l5-6Z M30 3h12l-1 22 5 8v11H32V30l-2-5Z M5 35h23 M33 35h13'),
 radio:R(10,9,28,35)+P('M16 9V2 M30 9V5 M15 15h18v11H15z M16 31h16 M16 36h16 M16 41h9'),
 plane:P('M24 2l4 17 17 8v6l-17-4v9l6 5v3l-10-3-10 3v-3l6-5v-9L3 33v-6l17-8Z','currentColor','none'),
 compass:C(24,24,20)+P('M24 2v7 M24 39v7 M2 24h7 M39 24h7 M14 34l6-14 14-6-6 14Z','currentColor')+C(24,24,3,'#151820','none'),
 anchor:P('M24 9v35 M16 16h16 M4 30l4 11 16 4 16-4 4-11 M4 30l9 4 M44 30l-9 4')+C(24,5,4),
 eagle:P('M24 17L4 5l6 17 14 10 14-10 6-17-20 12 M24 32l-7 11 7-4 7 4-7-11 M11 17l13 9 13-9'),
 police:P('M24 3L43 10v15Q40 40 24 45 8 40 5 25V10Z')+`<polygon points="${star(5,13,6)}" fill="currentColor"/>`,
 beacon:R(9,31,30,10)+P('M14 31v-9a10 10 0 0 1 20 0v9 M24 2v7 M6 9l5 5 M42 9l-5 5 M2 23h7 M39 23h7'),
 patrol:P('M3 29l6-12h30l6 12v10H3Z M9 17l6-8h18l6 8 M19 9V4h10v5 M3 29h42 M8 33h7 M33 33h7')+wheel(11,39,5)+wheel(37,39,5),
 checker:`<path d="M4 4h40v40H4z" fill="none" stroke="currentColor" stroke-width="2"/>`+Array.from({length:16},(_,i)=>(Math.floor(i/4)+i%4)%2===0?R(4+i%4*10,4+Math.floor(i/4)*10,10,10,'currentColor','none',0):'').join(''),
 fire:P('M5 28a19 19 0 0 1 38 0v6H5Z M10 34v9h28v-9 M24 9v19 M13 18v10 M35 18v10')+P('M1 34h46'),
 rescue:P('M4 15h40v29H4Z M16 15V7h16v8 M24 21v17 M15 29h18'),
 dispatch:R(5,7,38,34)+P('M12 14h24 M12 20h18 M12 27h24 M12 34h13 M33 41l7 5V35'),
 traffic:P('M24 3v42 M8 10h32v29H8Z M9 45h30')+C(24,17,5,'#ff746d')+C(24,31,5,'#c7e471'),
 flashlight:P('M13 5h22l-5 12v27H18V17Z M18 17h12 M18 24h12 M18 38h12 M13 5l-8-3 M35 5l8-3'),
 courthouse:P('M2 17L24 3l22 14Z M5 42h38 M10 20v20 M19 20v20 M29 20v20 M38 20v20'),
 duck:P('M5 28Q4 19 16 21l5 2q-3-9 2-15 5-7 13-2 5 3 5 10l5 3-9 4q2 8-5 15Q13 48 5 35Z','#ffdc55','#342b21',1.8)+P('M8 28q8-5 19 3-3 8-13 5Z','#f3ab33','#342b21',1.4)+P('M39 16l8 3-8 5Z','#f27d29','#342b21',1.5)+C(33,13,2,'#24252a','none'),
 sponge:P('M6 5Q11 2 15 6T24 5 33 6 42 5L40 40Q35 43 31 39T22 41 13 39 7 42Z','#f9d65e','#493b25',1.7)+C(13,11,2,'#bb903b','none')+C(34,31,3,'#bb903b','none')+C(12,34,2,'#bb903b','none')+C(20,20,4,'#fff','#493b25')+C(31,19,4,'#fff','#493b25')+C(21,20,1.5,'#25323a','none')+C(30,19,1.5,'#25323a','none')+P('M16 28q9 9 18-1','#86442d','#493b25',1.4)+P('M10 42v5 M34 42v5','none','#493b25',2),
 happyStar:`<polygon points="${star(5,22,10)}" fill="#ffd25a" stroke="#563e2c" stroke-width="1.7"/>`+C(20,21,1.7,'#332832','none')+C(28,21,1.7,'#332832','none')+P('M20 26q4 5 8 0','none','#332832',1.5),
 ghost:P('M5 43V19a19 19 0 0 1 38 0v24l-7-5-6 5-6-5-6 5-6-5Z','#ece5ff','#343050',2)+C(17,21,3,'#343050','none')+C(31,21,3,'#343050','none')+P('M20 30q4-3 8 0','none','#343050',2),
 robot:R(5,9,38,29,'currentColor','#1a2631',5)+P('M24 9V3 M12 38v7 M36 38v7 M1 19v12 M47 19v12')+C(16,22,4,'#182633','none')+C(32,22,4,'#182633','none')+P('M15 31h18','none','#182633',2.5),
 snail:C(29,22,14,'#e9b65a','#51372d')+P('M29 22q10-8 7 3t-13 1q-6-12 8-15','none','#51372d',1.8)+P('M2 38q0-12 6-12 4 0 4 10h28q6 0 6 6H2Z','#80c89d','#365b49',1.8)+P('M7 27L4 18 M11 27l3-9','none','#365b49'),
 mushroom:P('M3 24a21 21 0 0 1 42 0Z','#e86b60','#603a34',1.8)+R(17,24,14,20,'#fff0c9','#603a34',6)+C(14,15,4,'#fff3c9','none')+C(28,10,4,'#fff3c9','none')+C(37,18,3,'#fff3c9','none'),
 alien:P('M5 18Q5 3 24 3t19 15Q40 33 24 45 8 33 5 18Z','#a5d978','#2e4a31')+P('M10 19q9-2 12 9-11 3-12-9 M38 19q-9-2-12 9 11 3 12-9','#273b30','none')+P('M21 36h6','none','#273b30',2),
 smile:C(24,24,21,'#ffd65e','#69472e')+C(16,19,3,'#69472e','none')+C(32,19,3,'#69472e','none')+P('M11 28q13 17 26 0','none','#69472e',3),
 comic:P('M24 2l6 10 11-5-3 12 9 5-10 7 5 12-13-5-5 8-6-10-12 7 4-13-9-6 10-6L7 7l12 4Z','#ffd658','#422d4e')+P('M24 13v13 M24 32v2','none','#422d4e',4),
 wheelie:wheel(11,36,9)+wheel(37,13,9)+P('M11 36l9-15 7 10-16 5 M20 21l17-8 M24 31l11-12 M20 21l-5-3 M31 12l-5-5 M15 18l7-7 8 2')+C(24,5,3,'currentColor')+P('M23 9l-6 10 9 5-5 10'),
 rider:wheel(9,34,7)+wheel(39,34,7)+P('M9 34l10-15 9 15H9 M39 34l-8-17h7 M19 19h-7 M24 12l5 6 7-2 M24 12l-6 9 10 5-4 10')+C(24,6,4,'currentColor'),
 chopper:wheel(8,35,7)+wheel(40,35,7)+P('M8 35l12-10 9 10H8 M29 35l-1-20 12 20 M28 15l-3-7h9 M13 23h10 M19 28h8'),
 advbike:wheel(8,35,7)+wheel(40,35,7)+P('M8 35l12-12 9 12H8 M40 35l-8-19h-8 M18 23l-4-9H4v12h10 M20 20h12l3-9h-5 M24 11l-4 9')+C(24,6,3,'currentColor'),
 mx:wheel(9,35,8)+wheel(39,34,8)+P('M9 35l12-16 9 16H9 M39 34l-7-18 4-6 M21 19l-15-4 M15 18l8 8 M28 14l-6-9 M4 46l10-3 7 3 10-3 14 3'),
 scooter:wheel(9,36,6)+wheel(39,36,6)+P('M9 36h15q12 0 8-12l-5-13h11l1 25 M6 29h14l4 7 M27 11V5h9 M12 22h12'),
 piston:P('M10 3h28v16H10Z M10 9h28 M10 14h28 M19 19v16l-3 5 8 5 8-5-3-5V19')+C(24,39,3),
 chain:C(24,24,18)+C(24,24,9)+Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 24 24)">${R(21,2,6,7,'currentColor','none',0)}</g>`).join(''),
 goggles:P('M2 16q22-8 44 0l-3 17q-11 7-19-3-8 10-19 3Z M6 19q8-3 15 1v6q-8 7-14 3Z M27 20q7-4 15-1l-1 10q-6 4-14-3Z'),
 flag:P('M7 3v42 M7 6q10-8 19 0t17 0v24q-9 8-17 0T7 30Z')+P('M7 14q10-8 19 0t17 0 M7 22q10-8 19 0t17 0 M16 2v24 M34 4v25'),
 cat:P('M5 21L5 4l14 11h10L43 4v17q6 19-19 23Q-1 40 5 21Z')+C(15,25,2,'currentColor')+C(33,25,2,'currentColor')+P('M21 32h6l-3 4Z M4 30l10 2 M2 37l12-2 M44 30l-10 2 M46 37l-12-2'),
 dog:P('M13 10Q4 1 2 17l4 15 8-6 M35 10q9-9 11 7l-4 15-8-6 M12 8q12-8 24 0v19q0 17-12 17T12 27Z')+C(17,20,2,'currentColor')+C(31,20,2,'currentColor')+P('M20 28h8l-4 5Z M24 33q-4 5-8 2 M24 33q4 5 8 2'),
 paw:C(10,12,5,'currentColor','none')+C(21,7,5,'currentColor','none')+C(34,10,5,'currentColor','none')+C(43,19,4,'currentColor','none')+P('M5 34q2-7 10-9 3-10 9-10t10 10q8 2 10 9 5 10-7 11-6 0-13-5-7 5-13 5Q0 44 5 34Z','currentColor','none'),
 fox:P('M3 3l15 10h12L45 3l-3 24-18 18L6 27Z')+P('M8 24l16 8 16-8-16 21Z','currentColor','none')+C(16,23,2,'currentColor')+C(32,23,2,'currentColor'),
 bear:C(9,10,7)+C(39,10,7)+C(24,25,20)+C(16,20,2,'currentColor')+C(32,20,2,'currentColor')+`<ellipse cx="24" cy="32" rx="9" ry="7" fill="none" stroke="currentColor" stroke-width="2"/>`+P('M21 29h6l-3 4Z','currentColor'),
 owl:P('M5 6l10 7 9-5 9 5 10-7v20q0 19-19 19T5 26Z')+C(15,22,8)+C(33,22,8)+C(15,22,3,'currentColor')+C(33,22,3,'currentColor')+P('M21 32l3 5 3-5Z'),
 shark:P('M2 27q14-18 30-7l10-10 4 15-4 15-10-10Q15 41 2 27Z M16 19l9-12 4 13 M12 31l6-4 5 4 M29 22v8')+C(10,25,1.7,'currentColor'),
 butterfly:P('M24 21Q4-8 2 12t20 14Q-2 40 10 45t14-15q5 21 14 15t-12-19Q49 21 46 12T24 21Z','none','currentColor')+P('M24 15v23 M24 16l-5-9 M24 16l5-9'),
 turtle:`<ellipse cx="22" cy="26" rx="17" ry="13" fill="none" stroke="currentColor" stroke-width="2"/>`+C(43,24,4)+P('M8 16L4 7l10 6 M8 36l-4 8 10-5 M29 15l6-8 5 9 M29 38l7 6 4-9 M5 26H1 M15 18l15 0 6 8-6 8H15l-6-8Z M15 18v16 M30 18v16'),
 horse:P('M8 43l9-15L7 17 16 4l6 9 7-8 7 14 6 9-8 9-8-4-5 10Z M9 15l14 4 M32 20l5 2')+C(28,17,2,'currentColor'),
 tent:P('M2 43L24 4l22 39Z M12 43l12-24 12 24 M24 4v39'),
 sail:P('M24 2v33 M21 8L4 33h17Z M27 12l16 21H27Z M3 37h42l-7 8H10Z'),
 snowboard:P('M6 39q0 5 6 5l32-32q4-7-2-9-4-1-7 3L3 38 M15 30l5 5 M27 18l5 5')+P('M2 45h10 M23 45h21'),
 climbing:P('M4 43L17 4l12 20 6-10 9 29Z M17 4l6 21 M10 30l10-9 M26 38l7-12')+C(30,6,3,'currentColor')+P('M29 10l-3 12 6 5 6-9 M26 22l-7 12 M32 27l6 11'),
 planeTravel:P('M3 13h17L27 3h5l-3 10 15 6v5l-16-3v11l5 5v4l-9-3-9 3v-4l5-5V21L3 24Z','currentColor','none')+P('M2 45h44'),
 passport:R(10,3,28,42)+C(24,22,9)+P('M15 22h18 M24 13q-9 9 0 18 9-9 0-18 M17 37h14'),
 globe:C(24,24,21)+P('M3 24h42 M7 13h34 M7 35h34 M24 3q-23 21 0 42 23-21 0-42Z M24 3v42'),
 surf:P('M2 30q8-16 18-8t26-3-9 8q-8-6-16 4T2 40Z','currentColor','none')+P('M26 2q5-4 9 1t-2 9L11 36q-5 3-7-2-1-3 2-6Z'),
 basketball:C(24,24,21)+P('M3 24h42 M24 3v42 M9 9q20 13 0 30 M39 9q-20 13 0 30'),
 ski:P('M9 3l29 39q4 6 8 1 M20 2l-5 8 27 35 M3 41q15 9 24-3 M3 28l7 10'),
 heart:P('M24 43L5 24Q-2 12 8 6q10-5 16 7Q30 1 40 6q10 6 3 18Z','currentColor','none')+P('M6 22h10l4-9 7 18 5-9h10','none','#fff',2),
 solidstar:S(),
 lightning:P('M27 1L5 28h17l-3 19 24-30H26Z','currentColor','none'),
 moon:P('M32 4Q13 10 18 26q5 15 22 10Q30 47 16 42 0 35 5 19T32 4Z','currentColor','none')+`<polygon points="${star(5,6,3)}" transform="translate(27,-5) scale(.8)" fill="currentColor"/>`,
 sun:C(24,24,12,'currentColor','none')+Array.from({length:12},(_,i)=>`<g transform="rotate(${i*30} 24 24)">${P('M24 2v7','none','currentColor',3)}</g>`).join(''),
 flower:C(24,24,5,'currentColor','none')+Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45} 24 24)"><ellipse cx="24" cy="10" rx="6" ry="9" fill="none" stroke="currentColor" stroke-width="2"/></g>`).join(''),
 peace:C(24,24,21)+P('M24 4v40 M24 24L9 39 M24 24l15 15'),
 infinity:P('M24 24Q8 2 3 24t21 0Q40 2 45 24T24 24Z','none','currentColor',4),
 planet:C(24,24,15)+`<ellipse cx="24" cy="24" rx="24" ry="8" transform="rotate(-25 24 24)" fill="none" stroke="currentColor" stroke-width="2.5"/>`,
 crown:P('M3 12l11 11 10-19 10 19 11-11-6 25H9Z M9 42h30','currentColor')+C(24,4,2,'currentColor'),
 diamond:P('M4 15L13 4h22l9 11-20 30Z M4 15h40 M13 4l11 41 11-41 M13 4l11 11 11-11'),
 deco:P('M3 45L24 3l21 42Z M24 3v42 M14 25l10 20 10-20 M3 45h42 M9 33h30 M14 23h20'),
 circuit:P('M4 4h12v10h15v-10h13 M4 44h12V34h15v10h13 M4 24h11 M33 24h11')+R(16,16,16,16)+[ [4,4],[44,4],[4,24],[44,24],[4,44],[44,44] ].map(([x,y])=>C(x,y,2,'currentColor')).join(''),
 cog:C(24,24,16)+C(24,24,7)+Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45} 24 24)">${R(20,2,8,9,'currentColor','none',1)}</g>`).join(''),
 mandala:Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45} 24 24)">${P('M24 2l7 12-7 10-7-10Z')}</g>`).join('')+C(24,24,5,'currentColor'),
 origami:P('M2 6l17 11L46 4 34 28 24 43 17 25 2 6Z M19 17l5 26 M19 17l15 11 M24 43l22-39'),
 hexagon:P('M24 2L44 13v22L24 46 4 35V13Z M24 2v22 M44 13L24 24 4 13 M24 24v22 M4 35l20-11 20 11'),
 leaf:P('M5 39Q-2 5 44 4 45 40 16 42Z M5 43L36 12 M16 31V18 M24 24h12 M30 18V10'),
 skull:P('M5 20Q5 2 24 2t19 18l-5 13-7 2v10H17V35l-7-2Z')+C(15,21,5,'currentColor')+C(33,21,5,'currentColor')+P('M24 26l-4 8h8Z M22 36v9 M26 36v9'),
 wings:P('M24 16L2 5l5 12 10 10-9-4 4 10 12 5 12-5 4-10-9 4 10-10 5-12-22 11 M24 16v30')
};
// Ten collections, ten individually drawn pictograms in each. Four translated labels per design.
const groupspec=[
 {names:['Játékok – posztapokaliptikus és sci-fi','Games – post-apocalyptic & sci-fi','Spiele – Endzeit & Sci-Fi','游戏：末日与科幻'],bg:'#28312b',fg:'#fff9e3',ac:'#e5c76d',rows:[
 ['zone','STALKER-hangulat – a Zóna','Zone survivor (STALKER-inspired)','Zone (STALKER-inspiriert)','潜行者风格：禁区','gasmask','hazard','#27342b','#fff5d5','#e3c66b'],
 ['metro','Metro 2033-hangulat – alagút','Metro 2033-inspired tunnel','Metro 2033 – Tunnel','地铁2033风格：隧道','metro','tracks','#25292e','#f2ede1','#f5a760'],
 ['vault','Fallout-hangulat – óvóhely','Fallout-inspired shelter','Fallout – Schutzraum','辐射风格：避难所','shelter','rings','#173446','#fff8d5','#ffdb62'],
 ['neoncity','Cyberpunk – neonváros','Cyberpunk neon city','Cyberpunk Neonstadt','赛博朋克霓虹城','neoncity','circuit','#17172d','#f9f4ff','#f2a4ff'],
 ['wolf','Witcher-hangulat – farkas','Witcher-inspired wolf','Witcher-inspirierter Wolf','猎魔人风格：狼','wolf','etch','#272833','#ffffff','#d9dae4'],
 ['inferno','DOOM-hangulat – pokoltűz','DOOM-inspired inferno','DOOM-inspiriertes Feuer','毁灭战士风格：烈焰','inferno','ember','#2c1718','#fff3df','#ff9860'],
 ['lab','Half-Life-hangulat – labor','Half-Life-inspired laboratory','Half-Life – Labor','半条命风格：实验室','flask','grid','#29343c','#fff','#f8b25a'],
 ['voxel','Minecraft-hangulat – kockavilág','Minecraft-inspired voxel world','Minecraft-inspirierte Blockwelt','方块世界风格','voxel','pixel','#31513b','#ffffff','#d5e59d'],
 ['portal','Portal-hangulat – átjáró','Portal-inspired gateway','Portal-inspiriertes Tor','传送门风格','portal','rings','#142c3d','#fff','#79d9ff'],
 ['bunker','Wasteland – bunker','Wasteland bunker','Ödland-Bunker','废土地堡','bunker','etch'] ]},
 {names:['Játékok – akció és verseny','Games – action & racing','Spiele – Action & Rennen','游戏：动作与竞速'],bg:'#212937',fg:'#f8fbff',ac:'#f0c46b',rows:[
 ['wanted','Most Wanted-hangulat – utcai verseny','Most Wanted-inspired street race','Most Wanted – Straßenrennen','最高通缉风格：街头赛车','tuner','speed','#1d2634','#ffffff','#ffdb69'],
 ['drift','Underground-hangulat – drift','Underground-inspired drift','Underground – Drift','地下狂飙风格：漂移','drift','speed','#25203a','#fff','#91f3d9'],
 ['retro-game','Retro videojáték – kontroller','Retro game controller','Retro-Spielcontroller','复古游戏手柄','pixel','pixel','#33274b','#fff','#ffc0e8'],
 ['stealth','Splinter Cell-hangulat – lopakodó','Splinter Cell-inspired stealth','Splinter Cell – Schleichen','细胞分裂风格：潜行','stealth','grid','#172a24','#fff','#9aee9b'],
 ['frontier','Red Dead-hangulat – vadnyugat','Red Dead-inspired frontier','Red Dead – Wilder Westen','荒野西部风格','frontier','etch','#653226','#fff6db','#ffdc9e'],
 ['space-game','Starfield-hangulat – űrutazó','Starfield-inspired space','Starfield – Weltraum','星空风格：太空','space','stars','#182c54','#fff','#b3dcff'],
 ['drop','Battle royale – ejtőernyős','Battle royale drop','Battle Royale Fallschirm','大逃杀风格：空降','paratrooper','grid','#354034','#fff','#f2d394'],
 ['farwild','Far Cry-hangulat – vadon','Far Cry-inspired wilderness','Far Cry – Wildnis','孤岛惊魂风格：荒野','forest','topo','#274537','#fff','#b9e097'],
 ['city-game','GTA-hangulat – nagyváros','GTA-inspired city','GTA-inspirierte Großstadt','都市沙盒风格','urban','blocks','#44324a','#fff','#ffbf99'],
 ['arcade','Arcade – játékterem','Arcade cabinet','Arcade-Automat','街机游戏厅','arcade','pixel','#222c52','#fff','#ffd65e'] ]},
 {names:['Katonai és taktikai','Military & tactical','Militär & Taktik','军事与战术'],bg:'#333f30',fg:'#fff9e8',ac:'#d9dcb0',rows:[
 ['army-helmet','Katonai sisak','Military helmet','Militärhelm','军用头盔','helmet','camo'],
 ['tactical-shield','Taktikai pajzs','Tactical shield','Taktischer Schild','战术盾牌','shield','grid','#26332f','#fff','#c8d6a5'],
 ['rank-style','Taktikai sávok','Tactical chevrons','Taktische Winkel','战术斜纹','chevron','hazard','#2d3331','#fff','#d9b76e'],
 ['armor','Páncélos – lánctalp','Armoured vehicle','Panzerfahrzeug','装甲车辆','tank','tracks','#4c4936','#fff','#e4d1a2'],
 ['boots','Bakancs – terep','Field boots','Feldstiefel','军靴','boots','camo','#4b392c','#fff','#e8c9a0'],
 ['radio','Terepi rádió','Field radio','Feldfunkgerät','野战电台','radio','grid','#263637','#fff','#b9dfd0'],
 ['airforce','Légi alakulat – sziluett','Aviation silhouette','Luftfahrt-Silhouette','航空剪影','plane','speed','#263c52','#fff','#bfdbf6'],
 ['recon','Felderítő – iránytű','Recon compass','Aufklärungskompass','侦察罗盘','compass','topo'],
 ['naval','Tengerészeti – horgony','Naval anchor','Marineanker','海军船锚','anchor','waves','#153b54','#fff','#e1d29a'],
 ['eagle','Sas – taktikai embléma','Tactical eagle','Taktischer Adler','战术鹰','eagle','etch','#252722','#fff','#e4c77c'] ]},
 {names:['Rendőr, mentés, szolgálat','Police, rescue & service','Polizei, Rettung & Dienst','警务、救援与服务'],bg:'#192e50',fg:'#fff',ac:'#b7d9ff',rows:[
 ['police','Rendőrös – általános pajzs','Police-style generic shield','Polizei-Stil – Schild','警务风格盾牌','police','checker'],
 ['blue-light','Kék villogó','Blue beacon','Blaulicht','蓝色警示灯','beacon','speed','#142a46','#fff','#83caff'],
 ['patrol','Járőrautó','Patrol car','Streifenwagen','巡逻车','patrol','checker','#f4f6fb','#172f51','#245a9b'],
 ['road-service','Kockás szolgálati stílus','Checkered service style','Karierter Dienststil','方格服务风格','checker','checker','#1f2c42','#fff','#f4d45a'],
 ['fire','Tűzoltósisak','Fire helmet','Feuerwehrhelm','消防头盔','fire','hazard','#771f2b','#fff','#ffe497'],
 ['rescue','Mentőtáska','Rescue bag','Rettungstasche','急救包','rescue','pulse','#263f4c','#fff','#d4e9e9'],
 ['dispatch','Diszpécser','Dispatcher','Leitstelle','调度中心','dispatch','grid','#1f3645','#fff','#a4dadf'],
 ['traffic','Közlekedési szolgálat','Traffic service','Verkehrsdienst','交通服务','traffic','blocks','#242c38','#fff','#f1cd7a'],
 ['flashlight','Kereső – lámpa','Search light','Suchscheinwerfer','搜索灯','flashlight','rings','#1d3448','#fff','#e9d8a0'],
 ['court','Igazságügyi stílus','Justice architecture','Justizstil','司法风格','courthouse','etch','#2a354a','#fff','#c9ddf3'] ]},
 {names:['Vicces és rajzfilmes','Fun & cartoon','Lustig & Cartoon','趣味与卡通'],bg:'#fff3d4',fg:'#2b2630',ac:'#89522f',rows:[
 ['duck','Vidám gumikacsa','Happy rubber duck','Fröhliche Gummiente','快乐橡皮鸭','duck','bubbles','#fff0bd','#31252a','#8f522b'],
 ['sponge','Mosolygós szivacs – saját figura','Smiling sponge – original character','Lächelnder Schwamm – eigene Figur','原创微笑海绵','sponge','bubbles','#ffefae','#403527','#86522a'],
 ['star-cartoon','Mosolygós csillag','Smiling star','Lächelnder Stern','微笑星星','happyStar','stars','#473957','#fff','#ffd877'],
 ['ghost','Cuki szellem','Cute ghost','Niedlicher Geist','可爱幽灵','ghost','stars','#392b56','#fff','#dfc8ff'],
 ['robot','Vidám robot','Happy robot','Fröhlicher Roboter','快乐机器人','robot','circuit','#e0f0f4','#1d3645','#317287'],
 ['snail','Kalandor csiga','Adventure snail','Abenteuerschnecke','冒险蜗牛','snail','bubbles','#e6f4cf','#31422b','#567c3d'],
 ['mushroom','Mesegomba','Fairy mushroom','Märchenpilz','童话蘑菇','mushroom','dots','#fff1e0','#462e35','#a64a43'],
 ['alien','Kis földönkívüli','Little alien','Kleiner Alien','小外星人','alien','stars','#203b3a','#fff','#b6ec8e'],
 ['smile','Mosolygós arc','Smiley','Smiley','笑脸','smile','dots','#ffeb83','#382c20','#805126'],
 ['comic','Képregény – BUMM!','Comic burst','Comic-Knall','漫画爆炸框','comic','dots','#573765','#fff','#ffd66a'] ]},
 {names:['Motoros és stunt','Motorcycles & stunt','Motorrad & Stunt','摩托车与特技'],bg:'#23252b',fg:'#fff',ac:'#ffd05e',rows:[
 ['wheelie','Egykerekező motoros','Wheelie rider','Wheelie-Fahrer','摩托车翘头','wheelie','speed','#25212c','#fff','#ffd061'],
 ['sport-rider','Sportmotoros sziluett','Sport motorcycle rider','Sportmotorrad-Fahrer','运动摩托骑手','rider','speed','#222f3a','#fff','#ff8a80'],
 ['chopper','Chopper – hosszú villa','Long-fork chopper','Langgabel-Chopper','长前叉摩托','chopper','etch','#382b25','#fff','#e6bc8a'],
 ['adventure-bike','Adventure – túradobozok','Adventure motorcycle','Reisemotorrad','探险摩托','advbike','topo','#314236','#fff','#e0c378'],
 ['motocross','Motocross – ugrató','Motocross jump','Motocross-Sprung','越野摩托跳跃','mx','tracks','#332e28','#fff','#f9a464'],
 ['scooter','Robogós','Scooter rider','Motorroller','踏板摩托','scooter','dots','#e5f3ed','#243d37','#34786b'],
 ['piston','Dugattyú – műhely','Piston workshop','Kolbenwerkstatt','活塞车间','piston','metal','#333b44','#fff','#c2d5ea'],
 ['sprocket','Lánckerék – garázs','Sprocket garage','Kettenrad-Garage','链轮车库','chain','grid','#2f343d','#fff','#e9b866'],
 ['goggles','Offroad szemüveg','Off-road goggles','Offroad-Brille','越野护目镜','goggles','hazard','#283d31','#fff','#d3e890'],
 ['race-flag','Versenyzászló','Racing flag','Rennflagge','赛车旗','flag','checker','#202934','#fff','#f5e8c2'] ]},
 {names:['Állatos motívumok','Animal motifs','Tiermotive','动物图案'],bg:'#eaf2df',fg:'#22352d',ac:'#497051',rows:[
 ['cat','Macskafej','Cat face','Katzenkopf','猫脸','cat','dots','#f9eee2','#433238','#a05d55'],
 ['dog','Kutyafej','Dog face','Hundekopf','狗脸','dog','dots','#f2e4cd','#46372a','#986443'],
 ['paw','Mancsnyom','Paw print','Pfotenabdruck','爪印','paw','bubbles','#e0f1ef','#1b403e','#347c72'],
 ['fox','Róka','Fox','Fuchs','狐狸','fox','topo','#ffe2c4','#492b24','#ae482c'],
 ['bear','Mackó','Bear','Bär','熊','bear','etch','#ecdfcf','#48352b','#87603f'],
 ['owl','Bagoly','Owl','Eule','猫头鹰','owl','stars','#302d47','#fff','#e8d0a8'],
 ['shark','Cápa','Shark','Hai','鲨鱼','shark','waves','#193e57','#fff','#a7e4f0'],
 ['butterfly','Pillangó','Butterfly','Schmetterling','蝴蝶','butterfly','dots','#fae8f4','#4c2947','#944f89'],
 ['turtle','Teknős','Turtle','Schildkröte','乌龟','turtle','topo','#dbf0d7','#26402e','#497d49'],
 ['horse','Ló – lovas stílus','Horse','Pferd','马','horse','etch','#f0e2d0','#40362b','#956a40'] ]},
 {names:['Utazás, sport és outdoor','Travel, sport & outdoor','Reise, Sport & Outdoor','旅行、运动与户外'],bg:'#1d4350',fg:'#fff',ac:'#a4e1d8',rows:[
 ['tent','Kemping – sátor','Camping tent','Campingzelt','露营帐篷','tent','topo','#2f4837','#fff','#d8e6a3'],
 ['sailing','Vitorlás','Sailing','Segeln','帆船','sail','waves','#174760','#fff','#bbecf2'],
 ['board','Snowboard','Snowboard','Snowboard','单板滑雪','snowboard','peaks','#d8edf8','#16354c','#397ca4'],
 ['climbing','Sziklamászó','Rock climbing','Klettern','攀岩','climbing','peaks','#364552','#fff','#b6e2ee'],
 ['flight','Repülőjegy – utazás','Flight travel','Flugreise','航空旅行','planeTravel','speed','#edf2fb','#223952','#3f72a7'],
 ['passport','Útlevél – világjáró','Passport traveller','Reisepass','护照旅行','passport','grid','#702c37','#fff','#e4cc93'],
 ['globe','Világjáró földgömb','Globetrotter','Weltenbummler','环球旅行','globe','rings','#1d4855','#fff','#aee4e5'],
 ['surf','Szörf','Surfing','Surfen','冲浪','surf','waves','#126078','#fff','#aff1da'],
 ['basket','Kosárlabda','Basketball','Basketball','篮球','basketball','court','#f6dfc7','#402c26','#a65330'],
 ['ski','Síelő felszerelés','Ski equipment','Skiausrüstung','滑雪装备','ski','peaks','#173953','#fff','#c0f1ff'] ]},
 {names:['Ikonok, csillagok és pop','Icons, stars & pop','Symbole, Sterne & Pop','图标、星形与流行'],bg:'#282c43',fg:'#fff',ac:'#e5c3ff',rows:[
 ['heart','Szív és pulzus','Heart & pulse','Herz und Puls','心形脉搏','heart','pulse','#fff0f0','#4a2935','#9d3651'],
 ['star','Ötágú csillag','Five-point star','Fünfzackiger Stern','五角星','solidstar','stars','#202c4c','#fff','#ffd66e'],
 ['bolt','Villám','Lightning bolt','Blitz','闪电','lightning','speed','#222b3c','#fff','#fff173'],
 ['moon','Hold és éjszaka','Moonlit night','Mondnacht','月夜','moon','stars','#202b4b','#fff','#dfddff'],
 ['sun','Napfény','Sunshine','Sonnenschein','阳光','sun','rings','#fff1ce','#473b23','#a36822'],
 ['flower','Virág','Flower','Blume','花朵','flower','dots','#f8e6f2','#482f46','#a05689'],
 ['peace','Békejel','Peace symbol','Friedenssymbol','和平符号','peace','rings','#e6f2e8','#264235','#4d8569'],
 ['infinity','Végtelen','Infinity','Unendlichkeit','无限','infinity','waves','#263f52','#fff','#b6e3ed'],
 ['planet','Szaturnusz','Ringed planet','Ringplanet','环形行星','planet','stars','#2d2749','#fff','#e2b4ff'],
 ['crown','Korona','Crown','Krone','皇冠','crown','etch','#302e36','#fff','#e7c56e'] ]},
 {names:['Prémium, geometria és gravír','Premium, geometry & engraving','Premium, Geometrie & Gravur','高级、几何与雕刻'],bg:'#1a2028',fg:'#fff',ac:'#e2c777',rows:[
 ['diamond','Gyémánt – prémium','Premium diamond','Premiumdiamant','高级钻石','diamond','etch'],
 ['deco','Art déco – geometrikus','Art deco geometry','Art-déco-Geometrie','装饰艺术几何','deco','deco','#20262c','#fff','#e7c779'],
 ['circuit','Elektronika – áramkör','Electronic circuit','Leiterplatte','电子电路','circuit','circuit','#143b36','#fff','#9ee3c9'],
 ['industrial','Ipari fogaskerék','Industrial cog','Industriezahnrad','工业齿轮','cog','metal','#353c43','#fff','#c9d4df'],
 ['mandala','Mandala – díszítő','Ornamental mandala','Ornament-Mandala','曼陀罗','mandala','rings','#432c43','#fff','#f5c5d5'],
 ['origami','Origami – papírfigura','Origami','Origami','折纸','origami','blocks','#f5f0e5','#28343d','#47788d'],
 ['hexagon','Hatszög – technikai','Technical hexagon','Technisches Sechseck','科技六边形','hexagon','grid','#213448','#fff','#91dcff'],
 ['leaf','Levél – organikus','Organic leaf','Organisches Blatt','自然叶片','leaf','topo','#e6efdc','#28402f','#4e7745'],
 ['skull','Koponya – fekete-fehér','Monochrome skull','Schwarz-weißer Schädel','黑白骷髅','skull','etch','#ffffff','#151515','#151515'],
 ['wings','Szárnyas embléma – gravír','Winged engraving','Flügelgravur','翼形雕刻','wings','deco','#ffffff','#141414','#141414'] ]}
];
const groups=groupspec.map((g,gi)=>Object.freeze({labels:Object.freeze(g.names),themes:Object.freeze(g.rows.map((r,i)=>Object.freeze(['cx-'+r[0],...r.slice(1,5),r[7]||g.bg,r[8]||g.fg,r[9]||g.ac,'collection',(gi+i)%2,gi===4||gi===8?'circle':gi===1||gi===5?'rectangle':'large',r[5],r[6],gi])))}));
const themes=Object.freeze(groups.flatMap(g=>g.themes));
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const icon=(key,x,y,size,color)=>`<g data-ecc-collection-icon="${key}" transform="translate(${x} ${y}) scale(${size/48})" color="${color}">${marks[key]}</g>`;
function texture(kind,w,h,c){let s='';const line=(d,sw=3,op=.16)=>`<path d="${d}" stroke="${c}" stroke-width="${sw}" stroke-opacity="${op}" fill="none"/>`;
 switch(kind){
 case 'hazard':case 'speed':case 'metal':for(let x=-h;x<w;x+=kind==='metal'?28:kind==='hazard'?80:115)s+=line(`M${x} ${h}l${h} ${-h}`,kind==='hazard'?24:kind==='metal'?1.5:12,.18);break;
 case 'checker':case 'pixel':for(let x=0;x<w;x+=50)for(let y=0;y<h;y+=50)if(((x+y)/50)%2===0)s+=`<rect x="${x}" y="${y}" width="50" height="50" fill="${c}" opacity=".13"/>`;break;
 case 'rings':case 'deco':for(let r=60;r<Math.max(w,h);r+=kind==='deco'?40:65)s+=`<circle cx="${w/2}" cy="${h/2}" r="${r}" stroke="${c}" stroke-width="2" fill="none" opacity=".23"/>`;if(kind==='deco')for(let a=0;a<360;a+=30)s+=line(`M${w/2} ${h/2}l${Math.cos(a*Math.PI/180)*w} ${Math.sin(a*Math.PI/180)*h}`,3,.2);break;
 case 'circuit':case 'grid':case 'court':for(let x=20;x<w;x+=65)s+=line(`M${x} 0v${h}`,2,.13);for(let y=20;y<h;y+=65)s+=line(`M0 ${y}h${w}`,2,.13);if(kind==='circuit')for(let i=0;i<8;i++)s+=line(`M${i*91} 0v${70+i*11}l40 40v${h}`,4,.22);break;
 case 'topo':case 'waves':for(let y=-70;y<h+100;y+=kind==='waves'?65:42)s+=line(`M-20 ${y}q${w/4} -75 ${w/2} 0t${w/2+20} 0`,kind==='waves'?5:2,.22);break;
 case 'peaks':for(let y=0;y<h+100;y+=140)s+=line(`M0 ${y}l${w*.22} -85 ${w*.14} 60 ${w*.2} -95 ${w*.44} 120`,4,.23);break;
 case 'tracks':for(let x=-50;x<w;x+=100)s+=line(`M${x} 0l60 ${h/2}-60 ${h/2}`,14,.2);break;
 case 'ember':case 'stars':case 'dots':case 'bubbles':for(let i=0;i<48;i++){const x=(i*173+23)%w,y=(i*109+11)%h,r=kind==='bubbles'?8+i%6*4:2+i%4*2;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${kind==='bubbles'?'none':c}" stroke="${c}" opacity=".22"/>`;}break;
 case 'camo':for(let i=0;i<24;i++){let x=(i*137)%w,y=(i*107)%h;s+=`<path d="M${x} ${y}q70 -50 120 0t-20 90q-100 10-100-90Z" fill="${c}" opacity=".14"/>`;}break;
 case 'blocks':s+=`<path d="M0 0H${w*.48}L0 ${h*.75}Z M${w} ${h}H${w*.52}L${w} ${h*.25}Z" fill="${c}" opacity=".19"/>`;break;
 case 'pulse':for(let y=50;y<h;y+=125)s+=line(`M0 ${y}h${w*.3}l15 -25 22 50 18 -75 24 50H${w}`,4,.13);break;
 default:s+=`<rect x="19" y="19" width="${w-38}" height="${h-38}" rx="18" stroke="${c}" stroke-width="2" stroke-dasharray="12 8" fill="none" opacity=".4"/>`;
 }return s;}
function render(d,q,a,hp){const {qrSvg,textLine,shape,scan,artwork,fit,opacity}=hp;const bg=a[5],fg=a[6],ac=a[7],key=a[11],motif=a[12];const circle=shape==='circle',large=shape==='large',wide=shape==='rectangle',w=circle?650:large?800:wide?700:600,h=wide?450:w;
 const clip=circle?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-3}"/>`:`<rect x="3" y="3" width="${w-6}" height="${h-6}" rx="24"/>`;
 let s=`<defs><clipPath id="ecc-collection-clip">${clip}</clipPath></defs><g clip-path="url(#ecc-collection-clip)">${rect(0,0,w,h,bg)}${texture(motif,w,h,ac)}`;
 if(artwork&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(artwork))s+=`<image x="0" y="0" width="${w}" height="${h}" href="${artwork}" opacity="${opacity}" preserveAspectRatio="xMidYMid ${fit==='contain'?'meet':'slice'}"/>`;
 // Opaque panels protect the text. All decoration is outside the unmodified 40 mm QR.
 if(wide){const qx=a[9]?276:24,x=a[9]?17:435,cx=x+123;s+=rect(x,16,247,418,bg,16)+rect(x+9,24,229,4,ac,2);s+=icon(key,cx-62,35,124,ac);s+=textLine('EMERGENCY',cx,184,225,32,fg,21,'middle')+textLine('CARD',cx,222,225,35,fg,23,'middle')+textLine('OFFLINE',cx,255,225,23,ac,17,'middle');s+=rect(x+9,278,229,56,fg,8)+textLine(scan,cx,314,210,27,bg,18,'middle')+textLine('Powered by',cx,380,225,16,fg,14,'middle')+textLine('Kisstontour',cx,404,225,20,fg,15,'middle');s+=qrSvg(q,qx,25,400);
 }else{const y=circle?125:large?180:100,cx=w/2,hw=circle?364:large?690:560,hy=circle?50:large?24:12,hh=circle?66:large?143:80,ix=cx-hw/2+14,sz=circle?57:large?124:69,fx=cx+(sz+15)/2,tw=hw-sz-45;
 s+=rect(cx-hw/2,hy,hw,hh,bg,14)+icon(key,ix,hy+(hh-sz)/2,sz,ac);s+=textLine('EMERGENCY CARD',fx,hy+hh*.49,tw,large?41:30,fg,18,'middle')+textLine('OFFLINE',fx,hy+hh*.80,tw,large?27:18,ac,14,'middle');
 const fy=y+408,fw=circle?364:large?650:540,fh=large?143:72;s+=rect(cx-fw/2,fy,fw,fh,bg,14);s+=rect(cx-fw/2+9,fy+5,fw-18,large?60:34,fg,7)+textLine(scan,cx,fy+(large?46:30),fw-32,large?38:25,bg,18,'middle')+textLine('Powered by Kisstontour',cx,fy+(large?98:57),fw-20,large?21:16,fg,14,'middle');
 // The QR is drawn last inside the clip. No pictogram or background can cover it.
 s+=qrSvg(q,cx-200,y,400);
 }
 s+='</g>';s+=circle?`<circle cx="${w/2}" cy="${h/2}" r="${w/2-7}" fill="none" stroke="${ac}" stroke-width="5"/>`:`<rect x="7" y="7" width="${w-14}" height="${h-14}" rx="21" fill="none" stroke="${ac}" stroke-width="5"/>`;
 return {w,h,mmw:w/10,mmh:h/10,s};
}
window.ECC_STICKER_COLLECTION=Object.freeze({groups:Object.freeze(groups),themes,render});
})();
