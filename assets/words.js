'use strict';
window.W=(()=>{
const index=()=>['hu','en','de','zh-CN','ru','uk'].indexOf(document.documentElement.lang);
const tr=s=>s.split('|')[index()]||s.split('|')[0];
tr.header=()=>tr('VÉSZKÁRTYA|EMERGENCY CARD|NOTFALLKARTE|应急卡|ЭКСТРЕННАЯ КАРТА|ЕКСТРЕНА КАРТКА');
const topics=[
'Anomalien der Zone|Motorradtouren|Gelände und Quad|Motorsport|Oldtimer|Eisenbahn|Luftfahrt|Segeln|Radtouren|Bergtouren|Lagerfeuer|Wildtiere|Hunde|Katzen|Pferde|Tiefsee|Raumfahrt|Neonstadt|Drachen|Zauberwald',
'区域异象|摩托旅行|越野探险|赛车|古董车|铁路|航空|帆船|骑行|登山|篝火|野生动物|狗|猫|马术|深海|太空旅行|霓虹都市|巨龙|魔法森林',
'Аномалии Зоны|Мототуры|Бездорожье|Автоспорт|Ретроавто|Железная дорога|Авиация|Парусный спорт|Велотуры|Походы в горы|Костёр|Дикая природа|Собаки|Кошки|Лошади|Глубины океана|Космос|Неоновый город|Драконы|Сказочный лес',
'Аномалії Зони|Мототури|Бездоріжжя|Автоспорт|Ретроавто|Залізниця|Авіація|Вітрильний спорт|Велотури|Гірські походи|Багаття|Дика природа|Собаки|Коти|Коні|Глибини океану|Космос|Неонове місто|Дракони|Казковий ліс'].map(s=>s.split('|'));
const scenes=['Золотой шар|Дуга · Шаровая молния|Тоннель · Вспышка|Оранжерея · Изумрудное сердце|Припять · Зимний вихрь|Костёр · Вечерний отдых','Золота куля|Дуга · Кульова блискавка|Тунель · Спалах|Оранжерея · Смарагдове серце|Прип’ять · Зимовий вихор|Багаття · Вечірній відпочинок'].map(s=>s.split('|'));
const photos=[
'Zone guard|Researcher|Polar expedition|Plague doctor|Robot|Astronaut|Biker|Werewolf|Dragon|Red panda|Viking|Snowy owl|Bastet|Steam engineer|Alien|Firefighter|Rescue dog|Octopus|ICE helmet|Sport rider|Safety vest|Touring rider|Vintage rider|Motocross|Bike courier|Mountain biker|Road cyclist|Skier|Hiker|Runner|Kayaker|Pilot|Racing driver|Engineer|Traveller|Paramedic|Home|Silver frame',
'Zonenwächter|Forscher|Polarexpedition|Pestarzt|Roboter|Astronaut|Motorradfahrer|Werwolf|Drache|Roter Panda|Wikinger|Schneeeule|Bastet|Maschinist|Alien|Feuerwehr|Rettungshund|Krake|ICE-Helm|Sportfahrer|Warnweste|Tourenfahrer|Oldtimerfahrer|Motocross|Radkurier|Mountainbiker|Rennradfahrer|Skifahrer|Wanderer|Läufer|Kajakfahrer|Pilot|Rennfahrer|Ingenieur|Reisender|Sanitäter|Zuhause|Silberrahmen',
'区域守卫|研究员|极地探险|瘟疫医生|机器人|宇航员|摩托骑手|狼人|龙|小熊猫|维京人|雪鸮|巴斯特|蒸汽技师|外星人|消防员|搜救犬|章鱼|应急头盔|运动骑手|反光背心|旅行骑手|复古骑手|越野摩托|单车快递员|山地骑手|公路骑手|滑雪者|徒步者|跑者|皮艇选手|飞行员|赛车手|工程师|旅行者|急救员|家|银框',
'Страж Зоны|Исследователь|Полярная экспедиция|Чумной доктор|Робот|Космонавт|Байкер|Оборотень|Дракон|Малая панда|Викинг|Полярная сова|Бастет|Машинист|Пришелец|Пожарный|Собака-спасатель|Осьминог|Шлем ICE|Мотогонщик|Сигнальный жилет|Мототурист|Ретробайкер|Мотокросс|Велокурьер|Горный велосипедист|Шоссейный велосипедист|Лыжник|Турист|Бегун|Байдарочник|Пилот|Автогонщик|Инженер|Путешественник|Фельдшер|Дом|Серебряная рамка',
'Вартовий Зони|Дослідник|Полярна експедиція|Чумний лікар|Робот|Космонавт|Байкер|Перевертень|Дракон|Мала панда|Вікінг|Полярна сова|Бастет|Машиніст|Прибулець|Пожежник|Собака-рятувальник|Восьминіг|Шолом ICE|Мотогонщик|Сигнальний жилет|Мототурист|Ретробайкер|Мотокрос|Велокур’єр|Гірський велосипедист|Шосейний велосипедист|Лижник|Турист|Бігун|Веслувальник|Пілот|Автогонщик|Інженер|Мандрівник|Парамедик|Дім|Срібна рамка'].map(s=>s.split('|'));
const titlesHD=[["Futurama","Futurama","Futurama","飞出个未来","Футурама","Футурама"],["Amerikai fater","American Dad!","American Dad!","美国老爸","Американский папаша","Американський тато"],["South Park","South Park","South Park","南方公园","Южный Парк","Південний Парк"],["Rick és Morty","Rick and Morty","Rick and Morty","瑞克和莫蒂","Рик и Морти","Рік та Морті"],["Avatar","Avatar","Avatar","阿凡达","Аватар","Аватар"],["Jégvarázs","Frozen","Die Eiskönigin","冰雪奇缘","Холодное сердце","Крижане серце"],["TRON","TRON","TRON","创：战纪","ТРОН","ТРОН"],["Star Wars","Star Wars","Star Wars","星球大战","Звёздные войны","Зоряні війни"]];
tr.topic=(i,k=index())=>i>=20?titlesHD[i-20][Math.max(0,k)]:k<2?ECCGallery.topics[i][k]:topics[k-2][i];
tr.scene=(r,k=index())=>r[0].startsWith('art-')?tr.topic(+r[0].slice(4,6)-1,k)+' · '+r[0].slice(-2):k<4?r[k+1]:scenes[k-4][ECC_ZONES.indexOf(r)];
tr.style=a=>a[8]==='photo'&&a[10]?tr(a[10]):a[8]==='orb'?tr.scene(ECC_ZONES[a[9]]):a[8]==='photo'&&index()?photos[index()-1][a[9]]:a[index()+1]&&index()<4?a[index()+1]:a[2];
function sync(){
const $=q=>document.querySelector(q),sel=$('#locale,#tag-lang');if(!sel)return;
document.documentElement.lang=sel.value;
$('.lang-label').textContent=tr('Nyelv|Language|Sprache|语言|Язык|Мова');sel.setAttribute('aria-label',$('.lang-label').textContent);
for(const a of document.querySelectorAll('a[href^="zona.html"],#tag-link'))a.href=a.getAttribute('href').split('?')[0]+'?lang='+sel.value;
if(!$('#locale')){$('#tag-job').textContent=tr('Íróprogram JSON|Writer JSON|Schreibprogramm JSON|写入器 JSON|JSON для записи|JSON для запису');document.title=$('h1').textContent;return}
const footer=$('footer strong');if(footer)footer.textContent=tr.header();$('#name').placeholder=ECC_I18N.messages.labels[0];
$('a[href^="zona.html"]').textContent=tr('566 fotókártya|566 photo cards|566 Fotokarten|566 张照片卡|566 фотокарт|566 фотокарток');
$('#code-tools summary').textContent=tr('Micro QR és rMQR próba|Micro QR and rMQR test|Micro QR und rMQR testen|测试 Micro QR 和 rMQR|Проверка Micro QR и rMQR|Перевірка Micro QR і rMQR');
$('#demo-kind').parentNode.firstChild.nodeValue=tr('Próba a kártya adatai nélkül|Test without card details|Test ohne Kartendaten|不使用卡片数据测试|Тест без данных карты|Тест без даних картки');
$('#code-string').parentNode.firstChild.nodeValue=tr('Próbaszöveg|Test text|Testtext|测试文字|Пробный текст|Тестовий текст');
$('#code-demo').textContent=tr('Kódpróba|Test code|Code testen|测试码|Проверить код|Перевірити код');
$('#demo-export').textContent=tr('Próba PNG|Test PNG|Test-PNG|测试 PNG|Пример PNG|Приклад PNG');
$('.mark small').textContent=tr('OLVASD BE • SEGÍTS|SCAN • READ • HELP|SCANNEN • LESEN • HELFEN|扫码 • 阅读 • 帮助|СКАНИРУЙ • ПОМОГИ|СКАНУЙ • ДОПОМОЖИ');
}
document.addEventListener('DOMContentLoaded',()=>{
let sel=document.querySelector('#locale,#tag-lang');if(!sel)return;
sel.addEventListener('change',sync);window.addEventListener('ecc:languagechange',sync);
let l=new URLSearchParams(location.search).get('lang');
if([...sel.options].some(o=>o.value===l)){sel.value=l;sel.dispatchEvent(new Event('change',{bubbles:true}))}else sync();
});
return tr;
})();

window.ECCMark=(x,y,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="Arial,sans-serif" font-weight="400" font-size="10" opacity=".42" fill="#ffffff" stroke="#151a20" stroke-width=".65" paint-order="stroke">Powered by kisstontour</text>';

window.ECCCardMark=(right=834,bottom=517,width=68)=>`<g data-brand="kisstontour" pointer-events="none" transform="translate(${right-width} ${bottom-width*0.58}) scale(${width/320})" opacity=".8" fill="white" stroke="#101822" stroke-width="4" stroke-linejoin="round" paint-order="stroke" font-family="Arial,sans-serif" font-style="italic">
<path d="M3 67Q46 51 89 15L105 24 139 1 184 35 198 24 246 61 199 32 184 38 139 10 106 34 90 25Q44 57 3 67Z"/>
<text x="66" y="75" font-weight="700" font-size="26" textLength="132" lengthAdjust="spacingAndGlyphs">Powered by</text>
<text x="10" y="119" font-weight="900" font-size="46" textLength="277" lengthAdjust="spacingAndGlyphs">Kisst"on"tour</text>
<text x="289" y="100" font-size="13" font-style="normal">®</text>
<path fill="#ffcc16" d="M0 141Q130 130 241 132C350 134 342 151 254 174 338 144 303 129 0 142Z"/>
<path fill="#ffb400" d="M0 142C286 131 363 145 209 185 330 144 223 137 0 142Z"/>
</g>`;
