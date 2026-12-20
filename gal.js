/* İlan detayı fotoğraf şeridi: daha küçük kareler, fotoğraf sayısı ve kaydırma ipucu */
(function(){
  var css=''+
  '.gal figure{flex:0 0 clamp(200px,31%,400px)!important}'+
  '.gal svg,.gal img{aspect-ratio:4/3!important;object-fit:cover!important}'+
  '.gal figcaption{font-size:13.5px!important;margin-top:6px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.galw{position:relative}'+
  '.galw .gnav{display:flex!important;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}'+
  '.galw .gnav .ghint{margin-right:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px;color:var(--mute)}'+
  '.galw .gnav .ghint b{display:inline-flex;align-items:center;gap:6px;background:var(--navy);color:#fff;border-radius:999px;padding:6px 12px;font:600 13.5px Montserrat,sans-serif}'+
  '.galw .gnav button{width:42px;height:42px;font-size:20px}'+
  '.galw.more::after{content:"";position:absolute;right:0;top:58px;bottom:34px;width:70px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--bg));border-radius:0 16px 16px 0}'+
  '.galw .gnav button:disabled{opacity:.35;cursor:default}'+
  '@media(max-width:700px){.gal figure{flex-basis:58%!important}.galw .gnav button{width:38px;height:38px;font-size:18px}.galw .gnav .ghint span{display:none}.galw.more::after{top:52px;width:44px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function init(){
    var g=document.getElementById('gal');if(!g)return;
    var w=g.parentElement,nav=w.querySelector('.gnav');if(!nav)return;
    var h=document.createElement('div');h.className='ghint';nav.insertBefore(h,nav.firstChild);
    var gp=document.getElementById('gp'),gn=document.getElementById('gn');
    function up(){
      var n=g.querySelectorAll('figure').length;
      h.innerHTML=n>1?'<b>📷 '+n+' fotoğraf</b><span>Kaydırarak gezin · büyütmek için fotoğrafa dokunun</span>':'';
      var more=g.scrollLeft+g.clientWidth<g.scrollWidth-4;
      w.classList.toggle('more',more);
      if(gn)gn.disabled=!more;
      if(gp)gp.disabled=g.scrollLeft<4;
    }
    new MutationObserver(function(){g.scrollLeft=0;setTimeout(up,30)}).observe(g,{childList:true});
    g.addEventListener('scroll',up,{passive:true});
    addEventListener('resize',up);
    g.addEventListener('load',up,true);
    up();
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
