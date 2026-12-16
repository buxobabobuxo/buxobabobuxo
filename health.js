/* buxobabobuxo — "Diet & sport" page: daily calorie / protein calculator and meal timing around training.
   General estimates for healthy adults (Mifflin-St Jeor equation, common sports-nutrition ranges). Not medical advice. */
(function(){
"use strict";
var H={
en:{title:"Diet & sport",lead:"Work out how much you need each day and when to eat around training.",sex:["Male","Female"],age:"Age",height:"Height (cm)",weight:"Weight (kg)",act:"Activity",acts:["Mostly sitting","Light (1–3 days a week)","Moderate (3–5 days)","Hard (6–7 days)","Very hard (twice a day)"],goal:"Goal",goals:["Lose weight","Stay the same","Gain muscle"],sport:"Sport",go:"Calculate",kcal:"Daily calories",water:"Water",timing:"When to eat around training",before:"Before",after:"After",colls:"Recipes for your goal",
 sports:["No sport","Walking, yoga, pilates","Bodybuilding & weights","CrossFit & HIIT","Running, cycling, swimming","Football, basketball, volleyball","Boxing, wrestling, martial arts"],tb:"Main meal {a} hours before",ts:"light snack {b} minutes before",ta:"protein + carbs within {c} hours after",
 note:"These numbers are general estimates for healthy adults, not medical advice. If you have diabetes or another illness, are pregnant, or are under 18, ask your doctor or dietitian before changing your diet."},
tr:{title:"Diyet ve spor",lead:"Günde ne kadar yemen gerektiğini ve antrenman çevresinde ne zaman yiyeceğini hesapla.",sex:["Erkek","Kadın"],age:"Yaş",height:"Boy (cm)",weight:"Kilo (kg)",act:"Hareket",acts:["Çoğunlukla oturarak","Hafif (haftada 1–3 gün)","Orta (3–5 gün)","Yoğun (6–7 gün)","Çok yoğun (günde iki kez)"],goal:"Hedef",goals:["Kilo vermek","Kilomu korumak","Kas kazanmak"],sport:"Spor dalı",go:"Hesapla",kcal:"Günlük kalori",water:"Su",timing:"Antrenman çevresinde ne zaman yenir",before:"Önce",after:"Sonra",colls:"Hedefine uygun tarifler",
 sports:["Spor yapmıyorum","Yürüyüş, yoga, pilates","Vücut geliştirme ve ağırlık","CrossFit ve HIIT","Koşu, bisiklet, yüzme","Futbol, basketbol, voleybol","Boks, güreş, dövüş sporları"],tb:"Ana öğün {a} saat önce",ts:"hafif atıştırmalık {b} dakika önce",ta:"antrenmandan sonra {c} saat içinde protein + karbonhidrat",
 note:"Bu sayılar sağlıklı yetişkinler için genel tahminlerdir, tıbbi tavsiye değildir. Diyabetiniz ya da başka bir hastalığınız varsa, hamileyseniz veya 18 yaşından küçükseniz beslenmenizi değiştirmeden önce doktorunuza ya da diyetisyeninize danışın."},
kmr:{title:"Parêz û werziş",lead:"Hesab bike ka rojê çiqas hewce dikî û li dora werzişê kengî bixwî.",sex:["Mêr","Jin"],age:"Temen",height:"Bejn (cm)",weight:"Giranî (kg)",act:"Çalakî",acts:["Piranî rûniştî","Sivik (hefteyê 1–3 roj)","Navîn (3–5 roj)","Giran (6–7 roj)","Pir giran (rojê du caran)"],goal:"Armanc",goals:["Kîlo kêmkirin","Wek xwe mayîn","Masûlke zêdekirin"],sport:"Werziş",go:"Hesab bike",kcal:"Kaloriya rojane",water:"Av",timing:"Li dora werzişê kengî tê xwarin",before:"Berê",after:"Paşê",colls:"Tarîfên li gorî armanca te",
 sports:["Werzişê nakim","Meş, yoga, pîlates","Bedensazî û giranî","CrossFit û HIIT","Bezîn, bisiklêt, avjenî","Futbol, basketbol, voleybol","Boks, gulaş, hunerên şer"],tb:"Xwarina sereke {a} saet berê",ts:"xwarineke sivik {b} deqîqe berê",ta:"piştî werzişê di nav {c} saetan de proteîn + karbohîdrat",
 note:"Ev hejmar texmînên giştî ne ji bo mezinên saxlem, şîreta bijîşkî nînin. Heke nexweşiya şekir an nexweşiyeke din bi te re hebe, ducanî bî an di bin 18 saliyê de bî, berî guhertina xwarina xwe ji bijîşk an pisporê xurekê bipirse."},
bad:{title:"ڕێجیم و وەرزش",lead:"هژمار بکە کا ڕۆژێ چەند پێدڤیە و ل دۆر وەرزشێ کەنگی بخۆی.",sex:["زەلام","ژن"],age:"ژی",height:"بەژن (سم)",weight:"کێش (کگم)",act:"چالاکی",acts:["پتریا دەمی ڕوینشتی","سڤک (حەفتیێ 1–3 ڕۆژان)","ناڤنجی (3–5 ڕۆژان)","گران (6–7 ڕۆژان)","گەلەک گران (ڕۆژێ دو جاران)"],goal:"ئارمانج",goals:["کێمکرنا کێشێ","وەک خۆ مان","زێدەکرنا ماسولکان"],sport:"وەرزش",go:"هژمار بکە",kcal:"کالۆریا ڕۆژانە",water:"ئاڤ",timing:"ل دۆر وەرزشێ کەنگی دهێتە خوارن",before:"بەری",after:"پشتی",colls:"خوارنێن ل دویڤ ئارمانجا تە",
 sports:["وەرزشێ ناکەم","پیاسە، یۆگا، پیلاتس","لەشجوانی و قورسایی","CrossFit و HIIT","بەزین، پایسکل، مەلەڤانی","تۆپا پێی، باسکێتبۆل، ڤۆلیبۆل","بۆکس، زۆرانبازی، هونەرێن شەڕی"],tb:"خوارنا سەرەکی {a} دەمژمێران بەری",ts:"خوارنەکا سڤک {b} خولەکان بەری",ta:"پشتی وەرزشێ د ناڤ {c} دەمژمێران دا پرۆتین + کاربۆهیدرات",
 note:"ئەڤ ژمارە تەخمینێن گشتینە بۆ مەزنێن ساخلەم، شیرەتا نۆژداری نینن. ئەگەر تە نەخۆشیا شەکرێ یان نەخۆشیەکا دی هەبیت، دوگیان بی یان ژ 18 سالیێ بچویکتر بی، بەری گوهۆڕینا خوارنا خۆ ژ نۆژداری یان پسپۆرێ خوارنێ بپرسە."},
ckb:{title:"ڕێجیم و وەرزش",lead:"حیساب بکە ڕۆژانە چەندت پێویستە و لە دەوروبەری ڕاهێناندا کەی بخۆیت.",sex:["پیاو","ژن"],age:"تەمەن",height:"باڵا (سم)",weight:"کێش (کگم)",act:"چالاکی",acts:["زۆربەی کات دانیشتوو","سووک (هەفتەی 1–3 ڕۆژ)","مامناوەند (3–5 ڕۆژ)","قورس (6–7 ڕۆژ)","زۆر قورس (ڕۆژی دوو جار)"],goal:"ئامانج",goals:["کەمکردنەوەی کێش","وەک خۆی مانەوە","زیادکردنی ماسولکە"],sport:"وەرزش",go:"حیساب بکە",kcal:"کالۆریی ڕۆژانە",water:"ئاو",timing:"لە دەوروبەری ڕاهێناندا کەی بخۆیت",before:"پێش",after:"دوای",colls:"ڕێچەتە بەپێی ئامانجەکەت",
 sports:["وەرزش ناکەم","پیاسە، یۆگا، پیلاتس","لەشجوانی و قورسایی","CrossFit و HIIT","ڕاکردن، پاسکیل، مەلە","تۆپی پێ، باسکە، بالە","بۆکس، زۆرانبازی، هونەرە جەنگییەکان"],tb:"ژەمی سەرەکی {a} کاتژمێر پێش",ts:"خواردنێکی سووک {b} خولەک پێش",ta:"دوای وەرزش لە ماوەی {c} کاتژمێردا پرۆتین + کاربۆهیدرات",
 note:"ئەم ژمارانە خەمڵاندنی گشتین بۆ گەورەساڵانی تەندروست، ئامۆژگاریی پزیشکی نین. ئەگەر نەخۆشیی شەکرە یان نەخۆشییەکی ترت هەیە، دووگیانیت یان تەمەنت لە خوار 18 ساڵەوەیە، پێش گۆڕینی خۆراکەکەت لە پزیشک یان پسپۆڕی خۆراک بپرسە."},
ar:{title:"الحمية والرياضة",lead:"احسب حاجتك اليومية ومتى تأكل حول التمرين.",sex:["ذكر","أنثى"],age:"العمر",height:"الطول (سم)",weight:"الوزن (كغ)",act:"النشاط",acts:["جلوس معظم الوقت","خفيف (1–3 أيام في الأسبوع)","متوسط (3–5 أيام)","شديد (6–7 أيام)","شديد جدًا (مرتان يوميًا)"],goal:"الهدف",goals:["إنقاص الوزن","المحافظة على الوزن","بناء العضلات"],sport:"الرياضة",go:"احسب",kcal:"السعرات اليومية",water:"الماء",timing:"متى تأكل حول التمرين",before:"قبل",after:"بعد",colls:"وصفات تناسب هدفك",
 sports:["لا أمارس الرياضة","المشي، اليوغا، البيلاتس","كمال الأجسام ورفع الأثقال","كروس فت و HIIT","الجري، الدراجات، السباحة","كرة القدم، السلة، الطائرة","الملاكمة، المصارعة، الفنون القتالية"],tb:"الوجبة الرئيسية قبل {a} ساعات",ts:"وجبة خفيفة قبل {b} دقيقة",ta:"بروتين + كربوهيدرات خلال {c} ساعة بعد التمرين",
 note:"هذه الأرقام تقديرات عامة للبالغين الأصحاء وليست نصيحة طبية. إذا كنت مصابًا بالسكري أو بمرض آخر، أو كنتِ حاملًا، أو كان عمرك أقل من 18 عامًا، فاستشر طبيبك أو أخصائي التغذية قبل تغيير نظامك الغذائي."}};
/* per sport: protein g per kg, main meal hours before, snack minutes before, hours after */
var SP=[[1.0],[1.2,"1–2","",2],[2.0,"2–3","30–60",2],[1.8,"2–3","30–60",1],[1.6,"3–4","30–60",1],[1.6,"3","60",2],[1.8,"3","60",1]];
var AF=[1.2,1.375,1.55,1.725,1.9], GF=[.8,1,1.15];
var esc=function(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
var MN={"en": ["Sample menu for today", ["Breakfast", "Lunch", "Dinner", "Snack"], "Another menu", "Total"], "tr": ["Bugün için örnek menü", ["Kahvaltı", "Öğle", "Akşam", "Ara öğün"], "Başka menü", "Toplam"], "kmr": ["Menûya nimûne ya îro", ["Taştê", "Firavîn", "Şîv", "Navber"], "Menûyeke din", "Tevahî"], "bad": ["مێنویا نموونە یا ئەڤرۆ", ["تێشت", "فراڤین", "شیڤ", "ناڤبەر"], "مێنویەکا دی", "هەمی"], "ckb": ["مێنوی نموونەی ئەمڕۆ", ["نانی بەیانی", "نانی نیوەڕۆ", "نانی ئێوارە", "ژەمی سووک"], "مێنویەکی تر", "کۆی گشتی"], "ar": ["قائمة مقترحة لليوم", ["الفطور", "الغداء", "العشاء", "وجبة خفيفة"], "قائمة أخرى", "المجموع"]};
window.HEALTH=H;
window.healthHTML=function(L,labels){
  var h=H[L], opt=function(a,sel){ return a.map(function(x,i){ return '<option value="'+i+'"'+(i===sel?" selected":"")+'>'+esc(x)+'</option>'; }).join(""); };
  var rows=SP.slice(1).map(function(s,i){ return '<tr><th scope="row">'+esc(h.sports[i+1])+'</th><td>'+esc(h.tb.replace("{a}",s[1]))+(s[2]?"; "+esc(h.ts.replace("{b}",s[2])):"")+'</td><td>'+esc(h.ta.replace("{c}",s[3]))+'</td></tr>'; }).join("");
  return '<h1>'+esc(h.title)+'</h1><p class="lead">'+esc(h.lead)+'</p>'+
  '<form class="box hc" id="hc" data-p="'+esc(labels.protein)+'" data-c="'+esc(labels.carbs)+'" data-f="'+esc(labels.fat)+'"><label>'+esc(h.sex[0])+' / '+esc(h.sex[1])+'<select name="sex">'+opt(h.sex,0)+'</select></label><label>'+esc(h.age)+'<input name="age" type="number" inputmode="numeric" min="18" max="90" value="30" required></label>'+
  '<label>'+esc(h.height)+'<input name="h" type="number" inputmode="numeric" min="130" max="220" value="170" required></label><label>'+esc(h.weight)+'<input name="w" type="number" inputmode="decimal" min="35" max="250" value="70" required></label>'+
  '<label>'+esc(h.act)+'<select name="act">'+opt(h.acts,2)+'</select></label><label>'+esc(h.goal)+'<select name="goal">'+opt(h.goals,1)+'</select></label><label class="w">'+esc(h.sport)+'<select name="sp">'+opt(h.sports,2)+'</select></label>'+
  '<button type="submit">'+esc(h.go)+'</button><div class="nutg hr" id="hr" hidden></div><p class="ht" id="ht" hidden></p><div class="hm" id="hm" hidden></div></form>'+
  '<section><h2>'+esc(h.timing)+'</h2><div class="tw"><table class="tt"><thead><tr><th>'+esc(h.sport)+'</th><th>'+esc(h.before)+'</th><th>'+esc(h.after)+'</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>'+
  '<section><h2>'+esc(h.colls)+'</h2><nav class="cats" style="flex-wrap:wrap;overflow:visible">'+["protein2","lowcal","diab","dsweet","natural"].map(function(k){ return '<a href="../col/'+k+'/">'+esc(labels[k])+'</a>'; }).join("")+'</nav></section>'+
  '<p class="hn">'+esc(h.note)+'</p>';
};
function init(){
  var f=document.getElementById("hc"); if(!f) return;
  var CODE={"kmr":"kmr","kmr-Arab":"bad","ckb":"ckb","ar":"ar","en":"en","tr":"tr"}, LL=CODE[document.documentElement.lang]||"en", h=H[LL], X=f.dataset, mn=MN[LL], D=[], last=null;
  try{ D=JSON.parse(document.getElementById("hd").textContent); }catch(_){}
  /* sample day from the site's own recipes: each meal gets a share of the daily calories, portions are scaled to fit */
  function menu(kcal,goal){
    var el=document.getElementById("hm"); if(!D.length){ el.hidden=true; return; }
    var pools=[function(r){return r.c==="dough";},function(r){return r.c==="main";},function(r){return r.c==="main"||r.c==="soup"||r.c==="salad";},function(r){return (r.c==="sweet"||r.c==="drink")&&(goal===2||!r.s);}], share=[.25,.35,.3,.1], used={}, tk=0, tp=0;
    var rows=pools.map(function(ok,i){ var c=D.filter(function(r){ return ok(r)&&!used[r.i]&&r.k>40; });
      if(goal!==1) c.sort(function(a,b){ return b.p/b.k-a.p/a.k; }), c=c.slice(0,Math.max(4,Math.ceil(c.length/2)));
      var r=c[Math.floor(Math.random()*c.length)]; if(!r) return ""; used[r.i]=1;
      var q=Math.min(2.5,Math.max(.5,Math.round(kcal*share[i]/r.k*2)/2)), k=Math.round(r.k*q/5)*5; tk+=k; tp+=Math.round(r.p*q);
      return '<li><span>'+esc(mn[1][i])+'</span><a href="../'+r.i+'/">'+esc(r.n)+'</a><b dir="ltr">× '+q+' · '+k+' kcal</b></li>'; }).join("");
    el.hidden=false; el.innerHTML='<h2>'+esc(mn[0])+'</h2><ul>'+rows+'</ul><p><b>'+esc(mn[3])+':</b> <span dir="ltr">'+tk+' kcal · '+tp+' g</span> '+esc(X.p)+'</p><button type="button" id="hma">↻ '+esc(mn[2])+'</button>';
    document.getElementById("hma").addEventListener("click",function(){ if(last) menu(last[0],last[1]); });
  }
  f.addEventListener("submit",function(e){ e.preventDefault();
    var v=function(n){ return +f.elements[n].value; }, w=v("w"), sp=v("sp"), goal=v("goal");
    if(!(w>0&&v("h")>0&&v("age")>0)) return;
    var bmr=10*w+6.25*v("h")-5*v("age")+(v("sex")===0?5:-161), kcal=Math.round(bmr*AF[v("act")]*GF[goal]/10)*10;
    var p=Math.round(w*(SP[sp][0]+(goal===0?.2:0))), fat=Math.round(kcal*.25/9), c=Math.max(0,Math.round((kcal-p*4-fat*9)/4)), water=Math.round((w*35+(sp?500:0))/100)/10;
    var r=document.getElementById("hr"); r.hidden=false;
    r.innerHTML='<div><b>'+kcal+'</b><span>'+esc(h.kcal)+' (kcal)</span></div><div><b>'+p+' g</b><span>'+esc(X.p)+'</span></div><div><b>'+c+' g</b><span>'+esc(X.c)+'</span></div><div><b>'+fat+' g</b><span>'+esc(X.f)+'</span></div><div><b>'+water+' L</b><span>'+esc(h.water)+'</span></div>';
    last=[kcal,goal]; menu(kcal,goal);
    var t=document.getElementById("ht"), s=SP[sp]; t.hidden=!sp; if(sp) t.textContent=h.sports[sp]+": "+h.tb.replace("{a}",s[1])+(s[2]?"; "+h.ts.replace("{b}",s[2]):"")+"; "+h.ta.replace("{c}",s[3])+".";
  });
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
})();
