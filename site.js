/* Behaviour for the static recipe pages: servings, save, share, copy link, print, keep screen on. Pages work without it. */
(function(){
  var me=document.currentScript&&document.currentScript.src;
  if(me&&"serviceWorker" in navigator&&location.protocol==="https:"){ window.addEventListener("load",function(){ navigator.serviceWorker.register(new URL("sw.js",me).href).catch(function(){}); }); }
  var art=document.querySelector("article[data-id]"); if(!art) return;
  var id=art.dataset.id, base=+art.dataset.base, serv=base, FKEY="kurdhd-recipes-fav";
  function qty(v,u){ v=v*serv/base; if(u==="g"||u==="ml") return String(v>=50?Math.round(v/5)*5:Math.max(1,Math.round(v)));
    v=Math.round(v*2)/2; if(v<0.5) v=0.5; var w=Math.floor(v); return (w||"")+(v%1?"½":""); }
  function favs(){ try{ return JSON.parse(localStorage.getItem(FKEY))||[]; }catch(e){ return []; } }
  var fb=art.querySelector('[data-act="fav"]');
  function paintFav(){ if(fb){ var on=favs().indexOf(id)>=0; fb.setAttribute("aria-pressed",String(on)); fb.lastChild.textContent=" "+(on?fb.dataset.on:fb.dataset.off); } }
  paintFav();
  var SKEY="kurdhd-recipes-shop", sb=art.querySelector('[data-act="shop"]');
  function shop(){ try{ return JSON.parse(localStorage.getItem(SKEY))||[]; }catch(e){ return []; } }
  function paintShop(){ if(sb){ var on=shop().some(function(x){ return x&&x.id===id; }); sb.setAttribute("aria-pressed",String(on)); sb.textContent=on?sb.dataset.on:sb.dataset.off; var l=art.querySelector(".shoplink"); if(l) l.hidden=!on; } }
  paintShop();
  var sh=art.querySelector('[data-act="share"]'); if(sh && navigator.share) sh.hidden=false;
  var aw=art.querySelector('[data-act="awake"]'), lock=null; if(aw && "wakeLock" in navigator) aw.hidden=false;
  art.addEventListener("click",function(e){
    var b=e.target.closest("button"); if(!b) return;
    if(b.dataset.srv){ serv=Math.min(40,Math.max(1,serv+(+b.dataset.srv))); art.querySelector(".srv output").textContent=serv;
      art.querySelectorAll("[data-v]").forEach(function(s){ s.textContent=qty(+s.dataset.v,s.dataset.u); }); return; }
    var a=b.dataset.act;
    if(a==="fav"){ var f=favs(), i=f.indexOf(id); if(i<0) f.push(id); else f.splice(i,1); try{ localStorage.setItem(FKEY,JSON.stringify(f)); }catch(_){} paintFav(); }
    else if(a==="shop"){ var s=shop(), j=-1; s.forEach(function(x,n){ if(x&&x.id===id) j=n; }); if(j<0) s.push({id:id,serv:serv}); else s.splice(j,1); try{ localStorage.setItem(SKEY,JSON.stringify(s)); }catch(_){} paintShop(); }
    else if(a==="share"){ navigator.share({title:document.title,text:art.querySelector("h1").textContent,url:location.href}).catch(function(){}); }
    else if(a==="copy"){ var done=function(){ var t=b.textContent; b.textContent=b.dataset.done; setTimeout(function(){ b.textContent=t; },1600); };
      if(navigator.clipboard) navigator.clipboard.writeText(location.href).then(done,function(){}); }
    else if(a==="print"){ window.print(); }
    else if(a==="awake"){ if(lock){ lock.release(); lock=null; b.setAttribute("aria-pressed","false"); }
      else navigator.wakeLock.request("screen").then(function(l){ lock=l; b.setAttribute("aria-pressed","true"); l.addEventListener("release",function(){ lock=null; b.setAttribute("aria-pressed","false"); }); },function(){}); }
  });
})();
