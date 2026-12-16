/* buxobabobuxo — extra features layered on the app in index.html:
   seasonal collections, approximate nutrition, shopping list, weekly plan, search links from recipe pages, offline support.
   Uses the app's globals (R, ING, UI, S, COLLS, LANGS, byId, go, draw, esc, $). Loaded after the main script. */
(function(){
"use strict";
const XS={
en:{nutTitle:"Nutrition per serving (approx.)",protein:"Protein",fat:"Fat",carbs:"Carbs",shop:"Shopping list",addShop:"Add to shopping list",inShop:"In shopping list ✓",shopEmpty:"Your list is empty. Open a recipe and add it.",send:"Send on WhatsApp",copyL:"Copy",plan:"Weekly plan",fill:"Plan my week",planShop:"Add the week to the shopping list",days:["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"],ramadan:"Ramadan table",newroz:"Newroz",eid:"Eid sweets",winter:"Winter warmers",i_about:"About",i_contact:"Contact",i_privacy:"Privacy"},
tr:{nutTitle:"Besin değeri (1 kişilik, yaklaşık)",protein:"Protein",fat:"Yağ",carbs:"Karbonhidrat",shop:"Alışveriş listesi",addShop:"Alışveriş listesine ekle",inShop:"Listede ✓",shopEmpty:"Listen boş. Bir tarif aç ve listeye ekle.",send:"WhatsApp'tan gönder",copyL:"Kopyala",plan:"Haftalık plan",fill:"Haftamı planla",planShop:"Haftayı alışveriş listesine ekle",days:["Cumartesi","Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma"],ramadan:"Ramazan sofrası",newroz:"Newroz",eid:"Bayram tatlıları",winter:"Kış sofrası",i_about:"Hakkında",i_contact:"İletişim",i_privacy:"Gizlilik"},
kmr:{nutTitle:"Nirxê xurekî (ji bo kesekî, nêzîkî)",protein:"Proteîn",fat:"Rûn",carbs:"Karbohîdrat",shop:"Lîsteya kirînê",addShop:"Li lîsteya kirînê zêde bike",inShop:"Di lîsteyê de ✓",shopEmpty:"Lîsteya te vala ye. Tarîfekê veke û lê zêde bike.",send:"Bi WhatsAppê bişîne",copyL:"Kopî bike",plan:"Plana hefteyê",fill:"Hefteya min plan bike",planShop:"Hefteyê li lîsteya kirînê zêde bike",days:["Şemî","Yekşem","Duşem","Sêşem","Çarşem","Pêncşem","În"],ramadan:"Sifreya Remezanê",newroz:"Newroz",eid:"Şîrîniyên cejnê",winter:"Xwarinên zivistanê",i_about:"Derbarê me",i_contact:"Têkilî",i_privacy:"Nepenîtî"},
bad:{nutTitle:"بهایێ خوارنێ (بۆ ئێک کەسی، نێزیکی)",protein:"پرۆتین",fat:"چەوری",carbs:"کاربۆهیدرات",shop:"لیستا کڕینێ",addShop:"ل لیستا کڕینێ زێدە بکە",inShop:"د لیستێ دا ✓",shopEmpty:"لیستا تە ڤالایە. خوارنەکێ ڤەکە و لێ زێدە بکە.",send:"ب WhatsApp بهنێرە",copyL:"کۆپی بکە",plan:"پلانا حەفتیێ",fill:"حەفتیا من پلان بکە",planShop:"حەفتیێ ل لیستا کڕینێ زێدە بکە",days:["شەمبی","ئێکشەمب","دوشەمب","سێشەمب","چارشەمب","پێنجشەمب","ئەینی"],ramadan:"سفرا ڕەمەزانێ",newroz:"نەورۆز",eid:"شرینیێن جەژنێ",winter:"خوارنێن زڤستانێ",i_about:"دەربارەی مە",i_contact:"پەیوەندی",i_privacy:"نهێنیپارێزی"},
ckb:{nutTitle:"بەهای خۆراکی (بۆ یەک کەس، نزیکەیی)",protein:"پرۆتین",fat:"چەوری",carbs:"کاربۆهیدرات",shop:"لیستی بازاڕکردن",addShop:"بیخە لیستی بازاڕکردن",inShop:"لە لیستەکەدایە ✓",shopEmpty:"لیستەکەت بەتاڵە. ڕێچەتەیەک بکەرەوە و زیادی بکە.",send:"بە WhatsApp بینێرە",copyL:"کۆپی بکە",plan:"پلانی هەفتە",fill:"هەفتەکەم پلان بکە",planShop:"هەفتەکە بخە لیستی بازاڕکردن",days:["شەممە","یەکشەممە","دووشەممە","سێشەممە","چوارشەممە","پێنجشەممە","هەینی"],ramadan:"سفرەی ڕەمەزان",newroz:"نەورۆز",eid:"شیرینیی جەژن",winter:"خواردنی زستان",i_about:"دەربارەی ئێمە",i_contact:"پەیوەندی",i_privacy:"تایبەتمەندێتی"},
ar:{nutTitle:"القيمة الغذائية (للشخص الواحد، تقريبية)",protein:"بروتين",fat:"دهون",carbs:"كربوهيدرات",shop:"قائمة التسوق",addShop:"أضف إلى قائمة التسوق",inShop:"في القائمة ✓",shopEmpty:"قائمتك فارغة. افتح وصفة وأضفها.",send:"أرسل عبر واتساب",copyL:"نسخ",plan:"خطة الأسبوع",fill:"خطّط أسبوعي",planShop:"أضف الأسبوع إلى قائمة التسوق",days:["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"],ramadan:"مائدة رمضان",newroz:"نوروز",eid:"حلويات العيد",winter:"أكلات الشتاء",i_about:"من نحن",i_contact:"اتصل بنا",i_privacy:"سياسة الخصوصية"}};
const X2={en:{f_gf:"Gluten-free",tipsTitle:"Tips & swaps"},tr:{f_gf:"Glütensiz",tipsTitle:"Püf noktaları ve alternatifler"},kmr:{f_gf:"Bê gluten",tipsTitle:"Şîret û alternatîf"},bad:{f_gf:"بێ گلوتین",tipsTitle:"شیرەت و جهگر"},ckb:{f_gf:"بێ گلوتین",tipsTitle:"ئامۆژگاری و جێگرەوە"},ar:{f_gf:"خالٍ من الغلوتين",tipsTitle:"نصائح وبدائل"}};
Object.keys(X2).forEach(l=>Object.assign(XS[l],X2[l]));
const X3={en:{diab:"No added sugar, lower carb",protein2:"High protein",lowcal:"Diet (under 300 kcal)",dsweet:"Diet desserts",natural:"Natural drinks"},tr:{diab:"Şeker ilavesiz, düşük karbonhidrat",protein2:"Yüksek protein",lowcal:"Diyet (300 kcal altı)",dsweet:"Diyet tatlılar",natural:"Doğal içecekler"},kmr:{diab:"Bê şekirê zêdekirî, karbohîdrata kêm",protein2:"Proteîna zêde",lowcal:"Parêz (di bin 300 kcal de)",dsweet:"Şîrîniyên parêzê",natural:"Vexwarinên xwezayî"},bad:{diab:"بێ شەکرێ زێدەکری، کاربۆهیدراتا کێم",protein2:"پرۆتینا زۆر",lowcal:"ڕێجیم (د بن 300 kcal دا)",dsweet:"شرینیێن ڕێجیمێ",natural:"ڤەخوارنێن سروشتی"},ckb:{diab:"بێ شەکری زیادکراو، کاربۆهیدراتی کەم",protein2:"پرۆتینی زۆر",lowcal:"ڕێجیم (لە خوار 300 kcal)",dsweet:"شیرینیی ڕێجیم",natural:"خواردنەوەی سروشتی"},ar:{diab:"بلا سكر مضاف وقليل الكربوهيدرات",protein2:"غني بالبروتين",lowcal:"حمية (أقل من 300 سعرة)",dsweet:"حلويات الحمية",natural:"مشروبات طبيعية"}};
Object.keys(X3).forEach(l=>{Object.assign(XS[l],X3[l]); XS[l].health=(window.HEALTH&&HEALTH[l]||{}).title||"Diet & sport";});
/* tips shown when a recipe uses the ingredient */
const TIPS={
butter:{en:"No butter? Use the same amount of oil.",tr:"Tereyağı yoksa aynı miktarda sıvı yağ kullanın.",kmr:"Nivîşk tune? Bi heman pîvanê rûn bi kar bîne.",bad:"نڤیشک نینە؟ ب هەمان پیڤانێ ڕوین ب کار بینە.",ckb:"کەرەت نییە؟ هەمان بڕ ڕۆن بەکاربهێنە.",ar:"لا توجد زبدة؟ استخدم الكمية نفسها من الزيت."},
yogurt:{en:"No yogurt? Milk with a spoon of lemon juice works too.",tr:"Yoğurt yoksa bir kaşık limon suyu eklenmiş süt de olur.",kmr:"Mast tune? Şîrê bi kevçiyek ava lîmonê jî dibe.",bad:"ماست نینە؟ شیرێ دگەل کەڤچیەکێ ئاڤا لیمۆنێ ژی دبیت.",ckb:"ماستت نییە؟ شیر لەگەڵ کەوچکێک ئاوی لیمۆ دەبێت.",ar:"لا يوجد لبن؟ يصلح الحليب مع ملعقة عصير ليمون."},
lemon:{en:"No lemon? Use half the amount of vinegar.",tr:"Limon yoksa yarısı kadar sirke kullanın.",kmr:"Lîmon tune? Nîvê pîvanê sihik bi kar bîne.",bad:"لیمۆن نینە؟ نیڤا پیڤانێ سهک ب کار بینە.",ckb:"لیمۆت نییە؟ نیوەی بڕەکە سرکە بەکاربهێنە.",ar:"لا يوجد ليمون؟ استخدم نصف الكمية من الخل."},
paste:{en:"No tomato paste? Use three times as much grated tomato and cook a little longer.",tr:"Salça yoksa üç katı rendelenmiş domates kullanıp biraz daha uzun pişirin.",kmr:"Salçe tune? Sê qat bacansorê rendekirî bi kar bîne û hinekî bêtir bipêje.",bad:"دۆشاڤا باجانسۆران نینە؟ سێ جاران باجانسۆرێن ڕەندەکری ب کار بینە و پیچەک پتر بپەژینە.",ckb:"دۆشاوی تەماتەت نییە؟ سێ ئەوەندە تەماتەی ڕەندەکراو بەکاربهێنە و کەمێک زیاتر لێی بنێ.",ar:"لا يوجد معجون طماطم؟ استخدم ثلاثة أضعافه طماطم مبشورة واطبخ مدة أطول قليلًا."},
meat:{en:"For a meatless version, use boiled lentils or chickpeas instead of the meat.",tr:"Etsiz yapmak için et yerine haşlanmış mercimek veya nohut kullanın.",kmr:"Ji bo bê goşt, li şûna goşt nîsk an nokên kelandî bi kar bîne.",bad:"بۆ بێ گۆشت، ل جهێ گۆشتی نیسک یان نۆکێن کەلاندی ب کار بینە.",ckb:"بۆ بێ گۆشت، لەجیاتی گۆشت نیسک یان نۆکی کوڵاو بەکاربهێنە.",ar:"لنسخة بلا لحم، استخدم العدس أو الحمص المسلوق بدل اللحم."},
bp:{en:"No baking powder? Use half a teaspoon of baking soda with a little lemon juice.",tr:"Kabartma tozu yoksa yarım çay kaşığı karbonat ve biraz limon suyu kullanın.",kmr:"Baking powder tune? Nîv kevçiyê biçûk karbonat bi hinek ava lîmonê bi kar bîne.",bad:"بێکینگ پاودەر نینە؟ نیڤ کەڤچیێ بچویک کاربۆنات دگەل پیچەک ئاڤا لیمۆنێ ب کار بینە.",ckb:"بێکینگ پاودەرت نییە؟ نیو کەوچکی بچووک سۆدا لەگەڵ کەمێک ئاوی لیمۆ بەکاربهێنە.",ar:"لا يوجد بيكنغ باودر؟ استخدم نصف ملعقة صغيرة من بيكربونات الصودا مع قليل من عصير الليمون."},
rice:{en:"Rinse the rice until the water runs clear so it cooks fluffy.",tr:"Pirinci suyu berraklaşana kadar yıkarsanız tane tane olur.",kmr:"Birincê bişo heta av zelal bibe; wê demê dane dane dipije.",bad:"برنجێ بشۆ هەتا ئاڤ زەلال دبیت؛ هینگێ دانە دانە دپەژیت.",ckb:"برنجەکە بشۆ تا ئاوەکەی ڕوون دەبێتەوە؛ ئەو کاتە دەنک دەنک دەکوڵێت.",ar:"اغسل الأرز حتى يصفو الماء ليصبح مفلفلًا."}};
window.tipsFor=(r,L)=>Object.keys(TIPS).filter(k=>r.ing.some(i=>i[0]===k)).slice(0,3).map(k=>TIPS[k][L]||TIPS[k].en);
window.XS=XS;
Object.keys(XS).forEach(l=>{ if(UI[l]) Object.assign(UI[l],XS[l]); });
const DIR=l=>l==="kmr"?"ku":l;

/* ---- seasonal collections ---- */
const SETS={ramadan:["niskan","chsoup","dew","yaprax","biryani","kifte","fattoush","hummus","dateball","kunefe","mahalabi","sutlac","lemonade"],
  newroz:["yaprax","dolmamix","dolmeis","biryani","kebab","shish","salad","tabule","cay","baklava"],
  eid:["baklava","kunefe","cookie","revani","helva","cake","choccake","ccookie","donut","cheesecake"],
  winter:["fasuli","nok","stew","bamya","hotchoc","cay","helva"]};
COLLS.ramadan=[r=>SETS.ramadan.includes(r.id),"dateball"];
COLLS.newroz=[r=>SETS.newroz.includes(r.id),"kebab"];
COLLS.eid=[r=>SETS.eid.includes(r.id),"cookie"];
COLLS.winter=[r=>r.cat==="soup"||SETS.winter.includes(r.id),"pumpsoup"];
const SUGARY=["sugar","psugar","x_sugar","x_ssugar","honey","dims","cmilk","cchips","choc","biscuit","ladyfinger"], sweetened=r=>r.ing.some(i=>SUGARY.includes(i[0]));
COLLS.diab=[r=>r.cat!=="drink"&&!sweetened(r)&&window.nutrition(r).c<=35,"lentilbowl"];
COLLS.protein2=[r=>window.nutrition(r).p>=25,"grillchicken"];
COLLS.lowcal=[r=>["soup","main","salad","dough"].includes(r.cat)&&window.nutrition(r).kcal<=300,"niskan"];
COLLS.dsweet=[r=>r.cat==="sweet"&&!sweetened(r),"bakedapple"];
COLLS.natural=[r=>r.cat==="drink"&&!sweetened(r),"cucwater"];

/* ---- approximate nutrition: [kcal, protein, fat, carbs] per 100 g, and grams per unit ---- */
const N={egg:[143,12.6,9.5,.7,{pc:50}],sugar:[387,0,0,100,{tbsp:12.5,tsp:4}],ojuice:[45,.7,.2,10.4],oil:[884,0,100,0,{ml:.92,tbsp:13.5}],flour:[364,10,1,76,{tbsp:8}],bp:[53,0,0,28],
lentil:[352,25,1,60],onion:[40,1.1,.1,9.3,{pc:110}],butter:[717,.9,81,.1,{tbsp:14}],cumin:[375,18,22,44,{tsp:2}],leaves:[93,5.6,2.1,17,{pc:4}],rice:[365,7,.7,80],meat:[254,17,20,0],
paste:[82,4.3,.5,19,{tbsp:16}],lemon:[22,.4,.2,6.9,{tbsp:15,tsp:5}],milk:[61,3.2,3.3,4.8],starch:[381,.3,.1,91,{tbsp:8}],cinnamon:[247,4,1.2,81,{tsp:2.6}],bulgur:[342,12,1.3,76],
semolina:[360,12.7,1,73],psugar:[389,0,0,100,{tbsp:8}],yogurt:[61,3.5,3.3,4.7],mint:[285,20,6,52,{tsp:.5}],tomato:[18,.9,.2,3.9],chicken:[190,20,12,0],vermicelli:[371,13,1.5,75],
carrot:[41,.9,.2,9.6,{pc:70}],pepper:[251,10,3.3,64,{tsp:2.3}],potato:[77,2,.1,17,{pc:170}],crumbs:[395,13,5,72,{tbsp:7}],parsley:[36,3,.8,6.3,{tbsp:4}],pbunch:[36,3,.8,6.3,{pc:50}],
beans:[333,23,.9,60],almonds:[579,21,50,22],raisins:[299,3.1,.5,79],spice:[300,10,10,50,{tsp:2}],eggplant:[25,1,.2,5.9,{pc:250}],gpepper:[20,.9,.2,4.6,{pc:30}],garlic:[149,6.4,.5,33,{pc:3}],
peas:[81,5.4,.4,14],chickpeas:[378,20,6,63],bpepper:[26,1,.3,6,{pc:150}],yeast:[325,40,7.6,41],yufka:[290,9,1,60,{pc:150}],cheese:[264,14,21,4],cocoa:[228,20,14,58,{tbsp:5}],
phyllo:[299,7,6,53,{pc:19}],walnut:[654,15,65,14],apple:[52,.3,.2,14,{pc:180}],lemons:[29,1.1,.3,9,{pc:60}],fmint:[44,3.3,.7,8,{tbsp:2}],mushroom:[22,3.1,.3,3.3],pumpkin:[26,1,.1,6.5],
spaghetti:[371,13,1.5,75],ooil:[884,0,100,0,{tbsp:13.5}],beef:[190,20,12,0],fishw:[120,20,4,0,{pc:180}],cucumber:[15,.7,.1,3.6,{pc:120}],bchick:[164,8.9,2.6,27],tahini:[595,17,54,21,{tbsp:15}],
spinach:[23,2.9,.4,3.6],bread:[265,9,3.2,49,{pc:30}],kadayif:[290,8,1,62],scheese:[300,22,23,2],choc:[546,5,31,60],cchips:[480,4,25,63],dates:[282,2.5,.4,75],coconut:[660,7,65,24,{tbsp:5}],
banana:[89,1.1,.3,23,{pc:120}],broccoli:[34,2.8,.4,7],kcheese:[350,25,27,2],cwings:[120,10,8,0],penne:[371,13,1.5,75],chbreast:[120,22.5,2.6,0,{pc:200}],buns:[280,9,4.5,50,{pc:60}],
lettuce:[15,1.4,.2,2.9,{pc:15}],flatbread:[275,9,1.2,56,{pc:70}],sumac:[240,4,8,60,{tsp:2.5}],mayo:[680,1,75,.6,{tbsp:14}],dims:[290,0,0,72,{tbsp:20}],sesame:[573,18,50,23],
creamcheese:[342,6,34,4],biscuit:[450,7,15,72],cream:[340,2,36,3],ladyfinger:[380,8,5,75],mascarpone:[429,5,44,4],oranges:[47,.9,.1,12,{pc:130}],okra:[33,1.9,.2,7.5],
steakm:[210,21,14,0,{pc:200}],zucchini:[17,1.2,.3,3.1,{pc:200}],cabbage:[25,1.3,.1,5.8],strawberry:[32,.7,.3,7.7],cmilk:[321,8,8.7,54],honey:[304,.3,0,82,{tbsp:21}],oats:[379,13,6.5,68],ginger:[80,1.8,.8,18],glentil:[352,25,1,60]};
const ALIAS={x_milk:"milk",x_sugar:"sugar",x_cocoa:"cocoa",x_ssugar:"sugar",fbulgur:"bulgur"};
window.nutrition=function(r){
  const s=[0,0,0,0];
  r.ing.forEach(([k,v,u])=>{ const n=N[ALIAS[k]||k]; if(!n) return; const m=n[4]||{};
    let g=u==="g"?v:u==="ml"?v*(m.ml||1):v*(m[u]||{tbsp:12,tsp:4,pc:100}[u]);
    if(k==="oil"&&u==="ml"&&v>=200) g*=.12; /* deep-frying oil: only a part is absorbed */
    for(let i=0;i<4;i++) s[i]+=n[i]*g/100; });
  return {kcal:Math.round(s[0]/r.base/5)*5,p:Math.round(s[1]/r.base),f:Math.round(s[2]/r.base),c:Math.round(s[3]/r.base)};
};
const nutBox=(r,t)=>{const n=window.nutrition(r); return `<section class="box nut"><h2>${esc(t.nutTitle)}</h2><div class="nutg"><div><b>${n.kcal}</b><span>kcal</span></div><div><b>${n.p} g</b><span>${esc(t.protein)}</span></div><div><b>${n.f} g</b><span>${esc(t.fat)}</span></div><div><b>${n.c} g</b><span>${esc(t.carbs)}</span></div></div></section>`;};

/* ---- storage ---- */
const SKEY="kurdhd-recipes-shop", CKEY="kurdhd-recipes-shopdone", PKEY="kurdhd-recipes-plan";
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v;}catch(_){return d;}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(_){}};
let shop=(load(SKEY,[])||[]).filter(x=>x&&byId(x.id)), done=load(CKEY,[])||[], plan=(load(PKEY,[])||[]).map(id=>byId(id)?id:null);
while(plan.length<7) plan.push(null);
const fmt=(v,u)=>{ if(u==="g"||u==="ml") return String(v>=50?Math.round(v/5)*5:Math.max(1,Math.round(v))); v=Math.round(v*2)/2; if(v<.5) v=.5; const w=Math.floor(v); return (w||"")+(v%1?"½":""); };

/* ---- sections on the home page ---- */
const style=document.createElement("style");
style.textContent=`.xsec{margin-top:26px}.xsum{display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;list-style:none}.xsum::-webkit-details-marker{display:none}.xsum h2{margin:0}.xsum small{font-family:var(--body);font-size:.85rem;color:var(--mint);margin-inline-start:8px}.xsum i{font-style:normal;color:var(--mute);transition:transform .2s}details[open]>.xsum i{transform:rotate(180deg)}details[open]>.xsum{margin-bottom:4px}.xsec h2{display:flex;justify-content:space-between;align-items:center;gap:10px}
.tipl{margin:0;padding-inline-start:1.2em}.tipl li{padding:4px 0}.xf{margin-top:8px}.qs{margin-top:8px}.shopl,.planl{scroll-margin-top:12px}
.nut{margin-top:22px}.nutg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}.nutg div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 4px;display:grid}.nutg b{font-size:1.05rem;color:var(--sumac);font-variant-numeric:tabular-nums}.nutg span{font-size:.78rem;color:var(--mute)}
.xbtn{font:600 .9rem/1.2 var(--body);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:10px 13px;cursor:pointer;text-decoration:none;display:inline-block}
.xbtn.on{background:var(--mint);border-color:var(--mint);color:var(--bg)}.xbtn.go{background:var(--sumac);border-color:var(--sumac);color:var(--bg)}.xbtn.wa{background:#1f7a4d;border-color:#1f7a4d;color:#fff}
.xrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.shopl{list-style:none;margin:12px 0 0;padding:0}.shopl li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px dashed var(--line)}.shopl label{display:flex;gap:10px;align-items:center;cursor:pointer}.shopl input{width:18px;height:18px;accent-color:var(--mint)}
.shopl input:checked+span{text-decoration:line-through;opacity:.5}.shopl b{color:var(--sumac);font-weight:600;white-space:nowrap}
.planl{display:grid;gap:8px;margin-top:12px}.planl>div{display:flex;align-items:center;gap:8px;min-width:0;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:8px}
.planl .d{flex:none;width:5.3em;font-weight:600;font-size:.88rem;color:var(--mute)}.planl .r{flex:1;min-width:0;display:flex;align-items:center;gap:10px;background:none;border:0;padding:0;cursor:pointer;text-align:start;color:var(--ink);font:inherit}
.planl img{width:56px;height:42px;object-fit:cover;border-radius:8px;flex:none}.planl .r span{font-family:var(--display);font-weight:800;line-height:1.3}.planl .r span{overflow-wrap:anywhere}.planl .i{flex:none;width:34px;height:34px;padding:0;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;font-size:1rem}
@media print{.nav,.xrow,.xbtn{display:none!important}}`;
document.head.appendChild(style);
const wrap=document.querySelector("#home>.wrap");
if(wrap){ wrap.insertAdjacentHTML("beforeend",`<details class="pick xsec" id="plan"></details><section class="pick xsec" id="shop"></section>`); }
const navw=document.querySelector(".nav .wrap");
if(navw){ navw.insertAdjacentHTML("beforeend",`<button type="button" data-x="goto" data-t="plan" data-i18n="plan"></button><button type="button" data-x="goto" data-t="shop" data-i18n="shop"></button><button type="button" data-x="health" data-i18n="health"></button>`); }
const foot=document.querySelector("footer");
if(foot){ foot.insertAdjacentHTML("beforeend",`<nav id="infolinks" style="display:flex;flex-wrap:wrap;gap:6px 14px"></nav>`); }

function shopItems(){
  const m=new Map();
  shop.forEach(({id,serv})=>{ const r=byId(id); if(!r) return; r.ing.forEach(([k,v,u])=>{ if(["water","hot","cold","x_swater"].includes(k)) return;
    const kk=ALIAS[k]&&ING[ALIAS[k]]?ALIAS[k]:k, key=kk+"|"+u, a=v*(serv||r.base)/r.base; m.set(key,(m.get(key)||0)+a); }); });
  return [...m].map(([key,a])=>{const [k,u]=key.split("|"); return {key,k,u,a};});
}
function shopText(){ const t=UI[S.lang], L=S.lang; return t.shop+"\n"+shopItems().filter(x=>!done.includes(x.key)).map(x=>"• "+ING[x.k][L]+" — "+fmt(x.a,x.u)+" "+t[x.u]).join("\n"); }
function drawShop(){
  const el=document.getElementById("shop"); if(!el) return; const t=UI[S.lang], L=S.lang, items=shopItems();
  done=done.filter(k=>items.some(x=>x.key===k));
  el.innerHTML=`<h2>${esc(t.shop)}</h2>`+(shop.length?`<div class="basket" style="margin-top:10px">${shop.map(x=>`<button type="button" data-x="unshop" data-xid="${x.id}">${esc(byId(x.id).name[L])} <b aria-hidden="true">×</b></button>`).join("")}${shop.length>1?`<button type="button" class="clr" data-x="shopclear">× ${esc(t.clear)}</button>`:""}</div>
  <ul class="shopl">${items.map(x=>`<li><label><input type="checkbox" data-tick="${x.key}"${done.includes(x.key)?" checked":""}><span>${esc(ING[x.k][L])}</span></label><b>${fmt(x.a,x.u)} ${esc(t[x.u])}</b></li>`).join("")}</ul>
  <div class="xrow"><a class="xbtn wa" href="https://wa.me/?text=${encodeURIComponent(shopText())}" target="_blank" rel="noopener">${esc(t.send)}</a><button type="button" class="xbtn" data-x="shopcopy">${esc(t.copyL)}</button></div>`:`<p class="pickhint" style="margin:8px 0 0">${esc(t.shopEmpty)}</p>`);
}
const MAINS=()=>R.filter(r=>r.cat==="main");
function drawPlan(){
  const el=document.getElementById("plan"); if(!el) return; const t=UI[S.lang], L=S.lang, any=plan.some(Boolean);
  const n=plan.filter(Boolean).length;
  el.innerHTML=`<summary class="xsum"><h2>${esc(t.plan)}${n?`<small>(${n})</small>`:""}</h2><i aria-hidden="true">▾</i></summary><div class="planl">${plan.map((id,i)=>{const r=id&&byId(id); return `<div><span class="d">${esc(t.days[i])}</span>${r?`<button type="button" class="r" data-id="${r.id}"><img src="img/s/${r.id}.webp" alt="" loading="lazy"><span>${esc(r.name[L])}</span></button>`:`<span class="r"></span>`}<button type="button" class="i" data-x="swap" data-i="${i}" aria-label="${esc(t.days[i])}: ${esc(t.today)}">${r?"↻":"+"}</button>${r?`<button type="button" class="i" data-x="unplan" data-i="${i}" aria-label="${esc(t.days[i])}: ${esc(t.clear)}">×</button>`:""}</div>`;}).join("")}</div>
  <div class="xrow"><button type="button" class="xbtn go" data-x="fill">${esc(t.fill)}</button>${any?`<button type="button" class="xbtn" data-x="planshop">${esc(t.planShop)}</button><button type="button" class="xbtn" data-x="planclear">× ${esc(t.clear)}</button>`:""}</div>`;
}
function decorate(){
  const r=byId(S.id), d=document.getElementById("detail"); if(!r||!d) return; const t=UI[S.lang];
  const shr=d.querySelector(".shr"), on=shop.some(x=>x.id===r.id);
  if(shr) shr.insertAdjacentHTML("afterbegin",`<button type="button" class="xbtn${on?" on":""}" data-x="shop" data-xid="${r.id}">${esc(on?t.inShop:t.addShop)}</button>`);
  const tips=window.tipsFor(r,S.lang);
  const cols=d.querySelector(".cols"); if(cols) cols.insertAdjacentHTML("afterend",nutBox(r,t)+(tips.length?`<section class="box nut"><h2>${esc(t.tipsTitle)}</h2><ul class="tipl">${tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>`:""));
}
function footer(){
  const el=document.getElementById("infolinks"); if(!el) return; const t=UI[S.lang], d=DIR(S.lang);
  el.innerHTML=["about","contact","privacy"].map(p=>`<a href="${d}/${p}/">${esc(t["i_"+p])}</a>`).join("");
}

/* hook the app's render functions */
const _dd=drawDetail, _dh=drawHome, _dr=draw;
drawDetail=function(){ _dd(); decorate(); if(window.BBBui) BBBui(); };
/* filters: quick, easy, meatless, gluten-free, light */
const GLUTEN=["flour","bread","bulgur","fbulgur","semolina","penne","spaghetti","yufka","phyllo","crumbs","vermicelli","biscuit","kadayif","buns","flatbread","ladyfinger"];
const FT={fast:r=>r.min<=30,easy:r=>r.lvl==="easy",veg:r=>!r.ing.some(i=>MEAT.includes(i[0])),gf:r=>!r.ing.some(i=>GLUTEN.includes(i[0])),light:r=>window.nutrition(r).kcal<=400};
const F=new Set();
const fl=(k,t)=>k==="fast"?"≤ 30 "+t.min:k==="easy"?t.easy:k==="veg"?t.veg:k==="gf"?t.f_gf:"≤ 400 kcal";
const cats=document.getElementById("cats"); if(cats) cats.insertAdjacentHTML("afterend",`<div class="cats xf" id="xf" role="group"></div>`);
const _dg=drawGrid;
drawGrid=function(){ _dg(); const x=document.getElementById("xf"), t=UI[S.lang]; if(x) x.innerHTML=Object.keys(FT).map(k=>`<button type="button" data-x="filt" data-f="${k}" aria-pressed="${F.has(k)}">${esc(fl(k,t))}</button>`).join("");
  if(!F.size) return; let n=0; document.querySelectorAll("#grid .cardr").forEach(c=>{ const o=c.querySelector("[data-id]"), r=o&&byId(o.dataset.id), ok=r&&[...F].every(k=>FT[k](r)); c.style.display=ok?"":"none"; if(ok) n++; });
  const cnt=document.getElementById("count"), em=document.getElementById("empty"); if(cnt) cnt.textContent=n+" / "+R.length; if(em){ em.hidden=n>0; em.textContent=t.none; } };
/* instant search suggestions */
const qi=document.getElementById("q");
if(qi){ qi.insertAdjacentHTML("afterend",`<div class="sugg qs" id="qs"></div>`);
  const qs=document.getElementById("qs"), paint=()=>{ const q=qi.value.trim().toLowerCase(), L=S.lang; qs.innerHTML=q.length<2?"":R.filter(r=>Object.values(r.name).join(" ").toLowerCase().includes(q)).slice(0,5).map(r=>`<button type="button" data-id="${r.id}"><img src="img/s/${r.id}.webp" alt="" loading="lazy"><span><strong>${esc(r.name[L])}</strong><span>${r.min} ${esc(UI[L].min)} · ${esc(UI[L][r.cat])}</span></span></button>`).join(""); };
  qi.addEventListener("input",paint); qi.addEventListener("search",paint); document.addEventListener("click",e=>{ if(e.target.closest("#qs [data-id]")){ qs.innerHTML=""; } }); }
/* smooth page change where the browser supports it */
const _go=go;
go=function(id){ if(document.startViewTransition&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)) document.startViewTransition(()=>_go(id)); else _go(id); };
drawHome=function(){ _dh(); drawPlan(); drawShop(); const n=document.getElementById("pickn"); if(n) n.textContent=S.have.length?"("+S.have.length+")":""; };
draw=function(){ _dr(); footer(); if(window.BBBui) BBBui(); };

const jump=id=>{ const el=document.getElementById(id); if(el&&el.tagName==="DETAILS") el.open=true; if(el&&el.scrollIntoView) el.scrollIntoView({behavior:"smooth"}); };
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-x]"); if(!b) return; const x=b.dataset.x;
  if(x==="filt"){ const k=b.dataset.f; if(F.has(k)) F.delete(k); else F.add(k); drawGrid(); }
  else if(x==="health"){ location.href=DIR(S.lang)+"/health/"; }
  else if(x==="goto"){ if(S.id) go(null); setTimeout(()=>jump(b.dataset.t),30); }
  else if(x==="shop"){ const id=b.dataset.xid, i=shop.findIndex(s=>s.id===id); if(i<0) shop.push({id,serv:S.serv}); else shop.splice(i,1); save(SKEY,shop); drawDetail(); }
  else if(x==="unshop"){ shop=shop.filter(s=>s.id!==b.dataset.xid); save(SKEY,shop); drawShop(); }
  else if(x==="shopclear"){ shop=[]; done=[]; save(SKEY,shop); save(CKEY,done); drawShop(); }
  else if(x==="shopcopy"){ if(navigator.clipboard) navigator.clipboard.writeText(shopText()).then(()=>{b.textContent="✓";},()=>{}); }
  else if(x==="fill"){ const m=MAINS().map(r=>r.id).sort(()=>Math.random()-.5); plan=m.slice(0,7); while(plan.length<7) plan.push(null); save(PKEY,plan); drawPlan(); }
  else if(x==="swap"){ const i=+b.dataset.i, m=MAINS().map(r=>r.id).filter(id=>!plan.includes(id)); if(m.length){ plan[i]=m[Math.floor(Math.random()*m.length)]; save(PKEY,plan); drawPlan(); } }
  else if(x==="unplan"){ plan[+b.dataset.i]=null; save(PKEY,plan); drawPlan(); }
  else if(x==="planclear"){ plan=[null,null,null,null,null,null,null]; save(PKEY,plan); drawPlan(); }
  else if(x==="planshop"){ plan.filter(Boolean).forEach(id=>{ if(!shop.some(s=>s.id===id)) shop.push({id,serv:byId(id).base}); }); save(SKEY,shop); drawShop(); jump("shop"); }
});
document.addEventListener("change",e=>{ const k=e.target&&e.target.dataset&&e.target.dataset.tick; if(!k) return;
  if(e.target.checked){ if(!done.includes(k)) done.push(k); } else done=done.filter(x=>x!==k); save(CKEY,done);
  const wa=document.querySelector("#shop .wa"); if(wa) wa.href="https://wa.me/?text="+encodeURIComponent(shopText()); });

window.BBBgo=function(k){ if(S.id) _go(null); const i=document.getElementById("q");
  if(k==="home"){ window.scrollTo({top:0,behavior:"smooth"}); }
  else if(k==="search"){ jump("q"); if(i) setTimeout(()=>i.focus(),250); }
  else if(k==="saved"){ S.cat="fav"; drawHome(); jump("gridhead"); }
  else if(k==="list"){ jump("shop"); } else if(k==="plan"){ jump("plan"); } };
/* links from the static pages: ?q=…&l=… and #shop / #plan */
let target=null;
try{
  const p=new URLSearchParams(location.search), l=p.get("l"), q=p.get("q");
  if(l&&LANGS[l]){ S.lang=l; try{localStorage.setItem("kurdhd-recipes-lang",l);}catch(_){} }
  if(q){ S.q=q; const i=document.getElementById("q"); if(i) i.value=q; target="gridhead"; }
  const g=p.get("go"); if(g) setTimeout(()=>window.BBBgo(g),160);
  if(l||q||g){ try{history.replaceState(null,"",location.pathname+location.hash);}catch(_){} }
}catch(_){}
const h=location.hash.slice(1); if(h==="shop"||h==="plan") target=h;
window.addEventListener("hashchange",()=>{ const x=location.hash.slice(1); if(x==="shop"||x==="plan") setTimeout(()=>jump(x),60); });
draw();
if(target) setTimeout(()=>jump(target),120);

/* offline support */
if("serviceWorker" in navigator && location.protocol==="https:"){ window.addEventListener("load",()=>{ navigator.serviceWorker.register("sw.js").catch(()=>{}); }); }
})();
