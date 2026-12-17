/* buxobabobuxo — shared interface for the app (index.html) and the static recipe pages:
   theme switch, bottom navigation bar, and the step-by-step cooking mode with timers and read-aloud. Works from the DOM only. */
(function(){
"use strict";
var me=document.currentScript&&document.currentScript.src, ROOT=me?new URL("./",me).href:"./";
var root=document.documentElement, APP=!!document.getElementById("home");
var CODE={"kmr":"kmr","kmr-Arab":"bad","ckb":"ckb","ar":"ar","en":"en","tr":"tr"};
var T={
en:{home:"Home",search:"Search",saved:"Saved",list:"List",plan:"Plan",cook:"Start cooking",step:"Step",done:"Enjoy your meal!",theme:"Light / dark"},
tr:{home:"Ana sayfa",search:"Ara",saved:"Kayıtlı",list:"Liste",plan:"Plan",cook:"Pişirmeye başla",step:"Adım",done:"Afiyet olsun!",theme:"Açık / koyu"},
kmr:{home:"Destpêk",search:"Lêgerîn",saved:"Tomarkirî",list:"Lîste",plan:"Plan",cook:"Dest bi pijandinê bike",step:"Gav",done:"Noşî can be!",theme:"Ronî / tarî"},
bad:{home:"دەستپێک",search:"گەڕیان",saved:"پاشکەفتی",list:"لیست",plan:"پلان",cook:"دەست ب پەحتنێ بکە",step:"پێنگاڤ",done:"نۆشی گیان بیت!",theme:"ڕوهن / تاری"},
ckb:{home:"سەرەتا",search:"گەڕان",saved:"پاشەکەوت",list:"لیست",plan:"پلان",cook:"دەست بە لێنان بکە",step:"هەنگاو",done:"نۆشی گیان بێت!",theme:"ڕووناک / تاریک"},
ar:{home:"الرئيسية",search:"بحث",saved:"المحفوظة",list:"القائمة",plan:"الخطة",cook:"ابدأ الطبخ",step:"الخطوة",done:"بالهناء والشفاء!",theme:"فاتح / داكن"}};
var lang=function(){ return CODE[root.lang]||"en"; }, t=function(){ return T[lang()]; };
var esc=function(s){ return String(s).replace(/[&<>"]/g,function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };

/* ---- theme ---- */
var TKEY="kurdhd-theme";
try{ var th=localStorage.getItem(TKEY); if(th==="dark"||th==="light") root.dataset.theme=th; }catch(_){}
function isDark(){ return root.dataset.theme?root.dataset.theme==="dark":!!(window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches); }

var css=document.createElement("style");
css.textContent='body{padding-bottom:calc(80px + env(safe-area-inset-bottom))}'+
'.bnav{position:fixed;inset-inline:0;bottom:0;z-index:40;display:flex;justify-content:space-around;background:var(--card);border-top:1px solid var(--line);padding:8px 4px max(16px, calc(8px + env(safe-area-inset-bottom)));box-shadow:0 -8px 20px -14px rgba(0,0,0,.45)}'+
'.hnav{position:fixed;top:calc(10px + env(safe-area-inset-top));inset-inline-end:10px;z-index:41;display:flex;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:3px;box-shadow:0 6px 16px -8px rgba(0,0,0,.35)}'+
'.hnav .hb{width:40px;height:40px;display:grid;place-items:center;background:none;border:0;color:var(--ink);padding:0;cursor:pointer;border-radius:999px}.hnav .hb:active{background:var(--bg)}.hnav svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}[dir=rtl] .hnav svg{transform:scaleX(-1)}'+
'@media (min-width:900px){.hnav{display:none}}'+
'.bnav a{flex:1;display:grid;justify-items:center;gap:2px;text-decoration:none;color:var(--mute);font:600 .7rem/1.2 var(--body);padding:4px 2px;border-radius:10px}.bnav a:active{background:var(--bg)}.bnav svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bnav a[aria-current]{color:var(--sumac)}'+
'@media (min-width:900px){.bnav{max-width:560px;margin-inline:auto;bottom:14px;border:1px solid var(--line);border-radius:18px}}'+
'.thb{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid #dcc5b3;background:#fff;color:#4f1c05;cursor:pointer;font-size:1.1rem;line-height:1}'+
'.cookb{display:block;width:100%;margin:0 0 14px;background:var(--sumac);color:#fff;border:0;border-radius:12px;padding:13px 16px;font:600 1rem/1.2 var(--body);cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.2)}'+
':root[data-theme="dark"] .cookb,.cm .nx{color:#fff}'+
'.cm{position:fixed;inset:0;z-index:60;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;padding:14px clamp(16px,5vw,48px) calc(16px + env(safe-area-inset-bottom))}'+
'.cm header{display:flex;align-items:center;gap:12px}.cm header b{flex:1;font-family:var(--display);font-size:1.05rem;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.cm .x,.cm .sp{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:1.2rem;cursor:pointer}'+
'.cm .pg{height:6px;border-radius:3px;background:var(--line);margin:12px 0 0;overflow:hidden}.cm .pg i{display:block;height:100%;background:var(--mint);transition:width .25s}'+
'.cm .n{color:var(--mint);font-weight:600;margin-top:18px}.cm .tx{flex:1;overflow:auto;font-size:clamp(1.45rem,5.2vw,2.3rem);line-height:1.45;margin:8px 0 14px;font-family:var(--display);font-weight:500}'+
':root[dir="rtl"] .cm .tx{line-height:1.8}'+
'.cm .tm{align-self:center;margin-bottom:14px;background:var(--card);border:2px solid var(--gold);color:var(--ink);border-radius:999px;padding:12px 22px;font:600 1.25rem/1 var(--body);font-variant-numeric:tabular-nums;cursor:pointer}.cm .tm.run{background:var(--gold);color:#1f1a1e}.cm .tm.end{background:var(--sumac);border-color:var(--sumac);color:#fff}'+
'.cm footer{display:flex;gap:10px;border:0;padding:0}.cm footer button{flex:1;border-radius:14px;padding:16px;font:600 1.1rem/1 var(--body);cursor:pointer;border:1px solid var(--line);background:var(--card);color:var(--ink)}.cm .nx{flex:2;background:var(--sumac);border-color:var(--sumac)}.cm button:disabled{opacity:.35}'+
'.inst{position:fixed;inset-inline:10px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:45;display:flex;align-items:center;gap:10px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px;padding:10px 12px;box-shadow:0 14px 30px -12px rgba(0,0,0,.5);font-size:.9rem;max-width:520px;margin-inline:auto}.inst img{border-radius:10px;flex:none}.inst span{flex:1;min-width:0}.inst .ib{flex:none;background:var(--sumac);color:#fff;border:0;border-radius:10px;padding:10px 12px;font:600 .88rem/1 var(--body);cursor:pointer}.inst .ix{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:transparent;color:var(--ink);cursor:pointer;font-size:1.1rem}@media print{.inst{display:none!important}}'+
'@keyframes bbbpop{0%{transform:scale(1)}40%{transform:scale(1.25)}100%{transform:scale(1)}}@keyframes bbbin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
'[aria-pressed="true"].fav,[aria-pressed="true"].favb,.acts [data-act="fav"][aria-pressed="true"]{animation:bbbpop .35s ease}.cardr,.card{animation:bbbin .35s ease both}.cm{animation:bbbin .2s ease}'+
'@media (prefers-reduced-motion:reduce){.cardr,.card,.cm,[aria-pressed="true"]{animation:none!important}}'+
'@media print{.bnav,.hnav,.cookb,.thb{display:none!important}body{padding-bottom:0}}';
document.head.appendChild(css);

function themeBtn(){
  var bar=document.querySelector(".top .bar"); if(!bar||bar.querySelector(".thb")) return;
  var b=document.createElement("button"); b.type="button"; b.className="thb"; b.textContent=isDark()?"☀":"☾"; b.setAttribute("aria-label",t().theme);
  b.addEventListener("click",function(){ var d=isDark()?"light":"dark"; root.dataset.theme=d; try{localStorage.setItem(TKEY,d);}catch(_){} b.textContent=isDark()?"☀":"☾"; });
  var host=bar.querySelector(".langs")||bar; host.appendChild(b);
}

/* ---- bottom navigation ---- */
var ICON={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',saved:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',plan:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>'};
function nav(){
  var old=document.querySelector(".bnav"); if(old) old.remove();
  var L=lang(), x=t(), n=document.createElement("nav"); n.className="bnav";
  n.innerHTML=["home","search","saved","list","plan"].map(function(k){ return '<a href="'+ROOT+'?l='+L+'&go='+k+'" data-go="'+k+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[k]+'</svg><span>'+esc(x[k])+'</span></a>'; }).join("");
  var hb=function(d){ return '<button type="button" class="hb" data-h="'+d+'" aria-label="'+(d<0?"‹":"›")+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d<0?"M15 5l-7 7 7 7":"M9 5l7 7-7 7")+'"/></svg></button>'; };
  n.addEventListener("click",function(e){ var a=e.target.closest("a"); if(a&&APP&&window.BBBgo){ e.preventDefault(); window.BBBgo(a.dataset.go); } });
  /* back / forward pill: top corner, away from the phone's bottom edge */
  var oh=document.querySelector(".hnav"); if(oh) oh.remove();
  var hv=document.createElement("div"); hv.className="hnav"; hv.innerHTML=hb(-1)+hb(1);
  hv.addEventListener("click",function(e){ var h=e.target.closest(".hb"); if(!h) return; if(h.dataset.h<0) history.back(); else history.forward(); });
  document.body.appendChild(hv);
  document.body.appendChild(n);
}

/* ---- cooking mode ---- */
function minutes(s){
  var m=s.match(/(\d+)\s*(deqîqe\S*|خولەک\S*|دقيقة|دقائق|minutes?|dakika)/); if(m) return +m[1];
  m=s.match(/(\d+)\s*(saet\S*|دەمژمێر\S*|کاتژمێر\S*|ساعات|ساعة|hours?|saat)/); return m?+m[1]*60:0;
}
var VL={kmr:"ku",bad:"ku",ckb:"ckb",ar:"ar",en:"en",tr:"tr"};
function voice(){ if(!("speechSynthesis" in window)) return null; var p=VL[lang()], v=speechSynthesis.getVoices(); for(var i=0;i<v.length;i++){ if(v[i].lang&&v[i].lang.toLowerCase().indexOf(p)===0) return v[i]; } return null; }
function beep(){ try{ var A=new (window.AudioContext||window.webkitAudioContext)(); [0,.35,.7].forEach(function(d){ var o=A.createOscillator(), g=A.createGain(); o.frequency.value=880; o.connect(g); g.connect(A.destination); g.gain.setValueAtTime(.25,A.currentTime+d); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+d+.28); o.start(A.currentTime+d); o.stop(A.currentTime+d+.3); }); }catch(_){} if(navigator.vibrate) navigator.vibrate([300,150,300]); }
function cook(steps,title){
  var x=t(), i=0, left=0, tick=null, lock=null, el=document.createElement("div"); el.className="cm"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true");
  el.innerHTML='<header><button type="button" class="x" aria-label="×">×</button><b></b><button type="button" class="sp" aria-label="🔊" hidden>🔊</button></header><div class="pg"><i></i></div><div class="n"></div><div class="tx" tabindex="0"></div><button type="button" class="tm" hidden></button><footer><button type="button" class="pv">←</button><button type="button" class="nx">→</button></footer>';
  var q=function(s){ return el.querySelector(s); }, rtl=root.dir==="rtl";
  q("header b").textContent=title; q(".pv").textContent=rtl?"→":"←";
  var mm=function(s){ return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2); };
  function stop(){ if(tick){ clearInterval(tick); tick=null; } }
  function say(){ var v=voice(); if(!v) return; speechSynthesis.cancel(); var u=new SpeechSynthesisUtterance(steps[i]||x.done); u.voice=v; u.lang=v.lang; u.rate=.95; speechSynthesis.speak(u); }
  function show(){
    stop(); if("speechSynthesis" in window) speechSynthesis.cancel();
    var end=i>=steps.length; q(".pg i").style.width=Math.round(100*Math.min(i,steps.length)/steps.length)+"%";
    q(".n").textContent=end?"✓":x.step+" "+(i+1)+" / "+steps.length; q(".tx").textContent=end?x.done:steps[i]; q(".tx").scrollTop=0;
    q(".pv").disabled=i===0; q(".nx").textContent=end?"✓":(rtl?"←":"→");
    var m=end?0:minutes(steps[i]), tm=q(".tm"); tm.hidden=!m; tm.className="tm"; if(m){ left=m*60; tm.textContent="⏱ "+mm(left); }
    q(".sp").hidden=!voice();
  }
  function close(){ stop(); if("speechSynthesis" in window) speechSynthesis.cancel(); if(lock){ try{lock.release();}catch(_){} } document.removeEventListener("keydown",key); el.remove(); document.body.style.overflow=""; }
  function key(e){ if(e.key==="Escape") close(); else if(e.key==="ArrowRight") (rtl?q(".pv"):q(".nx")).click(); else if(e.key==="ArrowLeft") (rtl?q(".nx"):q(".pv")).click(); }
  q(".x").addEventListener("click",close);
  q(".pv").addEventListener("click",function(){ if(i>0){ i--; show(); } });
  q(".nx").addEventListener("click",function(){ if(i>=steps.length) close(); else { i++; show(); } });
  q(".sp").addEventListener("click",say);
  q(".tm").addEventListener("click",function(){ var tm=q(".tm"); if(tick){ stop(); tm.className="tm"; return; } if(left<=0) left=minutes(steps[i])*60; tm.className="tm run";
    tick=setInterval(function(){ left--; tm.textContent="⏱ "+mm(Math.max(0,left)); if(left<=0){ stop(); tm.className="tm end"; beep(); } },1000); });
  document.addEventListener("keydown",key); document.body.appendChild(el); document.body.style.overflow="hidden";
  if("speechSynthesis" in window){ speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged=function(){ if(el.isConnected) q(".sp").hidden=!voice(); }; }
  if("wakeLock" in navigator){ navigator.wakeLock.request("screen").then(function(l){ lock=l; },function(){}); }
  show(); q(".nx").focus();
}
function cookBtn(){
  var ol=document.querySelector("ol.method"); if(!ol||ol.parentNode.querySelector(".cookb")) return;
  var b=document.createElement("button"); b.type="button"; b.className="cookb"; b.textContent="▶ "+t().cook;
  b.addEventListener("click",function(){ var st=[].map.call(ol.querySelectorAll("li"),function(li){ return li.textContent.trim(); }), h=document.querySelector("#detail h1, article h1"); cook(st,h?h.textContent:""); });
  ol.parentNode.insertBefore(b,ol);
}
/* ---- add to home screen: Android shows the browser's install dialog, iPhone gets a short instruction ---- */
var INS={"en": ["Install the app", "On iPhone: tap the Share button, then “Add to Home Screen”."], "tr": ["Uygulamayı yükle", "iPhone'da: Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun."], "kmr": ["Sepanê saz bike", "Li iPhone: pê li bişkoka Parvekirinê bike, paşê “Add to Home Screen” hilbijêre."], "bad": ["ئەپی دابەزینە", "ل ئایفۆنێ: دوگما پارڤەکرنێ بگرە، پاشی “Add to Home Screen” هەلبژێرە."], "ckb": ["ئەپەکە دابمەزرێنە", "لە ئایفۆن: دوگمەی هاوبەشکردن دابگرە، پاشان “Add to Home Screen” هەڵبژێرە."], "ar": ["ثبّت التطبيق", "على الآيفون: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية»."]}, IKEY="kurdhd-inst", deferred=null;
function standalone(){ return (window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true; }
function instBar(ios){
  if(standalone()||document.querySelector(".inst")) return; try{ if(localStorage.getItem(IKEY)) return; }catch(_){}
  var x=INS[lang()]||INS.en, el=document.createElement("div"); el.className="inst";
  el.innerHTML='<img src="'+ROOT+'img/icon-192.png" alt="" width="40" height="40"><span>'+esc(ios?x[1]:x[0])+'</span>'+(ios?"":'<button type="button" class="ib">'+esc(x[0])+'</button>')+'<button type="button" class="ix" aria-label="×">×</button>';
  el.querySelector(".ix").addEventListener("click",function(){ try{localStorage.setItem(IKEY,"1");}catch(_){} el.remove(); });
  var ib=el.querySelector(".ib"); if(ib) ib.addEventListener("click",function(){ if(!deferred) return; deferred.prompt(); deferred.userChoice.then(function(){ deferred=null; el.remove(); },function(){}); });
  document.body.appendChild(el);
}
window.addEventListener("beforeinstallprompt",function(e){ e.preventDefault(); deferred=e; instBar(false); });
window.addEventListener("appinstalled",function(){ var el=document.querySelector(".inst"); if(el) el.remove(); });
function iosHint(){ var ua=navigator.userAgent||""; if(/iphone|ipad|ipod/i.test(ua)&&!/crios|fxios|edgios/i.test(ua)) setTimeout(function(){ instBar(true); },4000); }
function refresh(){ themeBtn(); nav(); cookBtn(); }
window.BBBui=refresh;
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",refresh); else refresh();
iosHint();
})();
