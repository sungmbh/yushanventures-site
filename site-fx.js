/* Section fade-in, shrinking menu, back-to-top button, section-menu dropdowns. */
(function(){
var css=[
'.nav,.nav-inner,.nav-logo img{transition:padding .25s,height .25s,width .25s,background-color .25s,box-shadow .25s}',
'body.fx-scrolled .nav{background:rgba(247,248,244,.82);backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);box-shadow:0 6px 18px rgba(11,51,24,.08)}',
'body.fx-scrolled .nav-inner{padding-top:6px;padding-bottom:6px}',
'body.fx-scrolled .nav-logo img{height:36px}',
'.anchor-rail-inner{overflow:visible;gap:34px}',
'.rg{position:relative}',
'.rg-btn{font:inherit;font-size:13.5px;font-weight:600;color:var(--muted);background:none;border:0;border-bottom:2px solid transparent;padding:11px 0;cursor:pointer}',
'.rg-btn::after{content:"";display:inline-block;width:6px;height:6px;margin-left:8px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-3px) rotate(45deg)}',
'.rg.here .rg-btn{color:var(--green);border-bottom-color:var(--green-bright)}',
'.rg-menu{position:absolute;top:100%;left:-16px;min-width:210px;padding:8px 0;background:#fff;border:1px solid var(--rule);border-radius:0 0 8px 8px;box-shadow:0 14px 30px rgba(11,51,24,.14);display:none;flex-direction:column}',
'.rg.open .rg-menu{display:flex}',
'.anchor-rail .rg-menu a{padding:9px 18px;border:0}',
'.anchor-rail .rg-menu a:hover{background:#eef4ea}',
'.fx-wait{opacity:0;transform:translateY(28px)}',
'.fx-in{opacity:1;transform:none;transition:opacity .7s ease,transform .7s ease}',
'.fx-top{position:fixed;right:18px;bottom:18px;z-index:95;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:#1a5528;color:#fff;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.22);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}',
'.fx-top.show{opacity:1;visibility:visible}',
'@media print{.fx-wait{opacity:1;transform:none}.fx-top{display:none}}'
].join('\n');
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

var b=document.createElement('button');b.type='button';b.className='fx-top';b.setAttribute('aria-label','Back to top');b.textContent='\u2191';
b.addEventListener('click',function(){window.scrollTo({top:0,behavior:calm?'auto':'smooth'});});
document.body.appendChild(b);
var rail=document.querySelector('.anchor-rail'),nav=document.querySelector('.nav');
function onScroll(){
  var y=window.scrollY,small=document.body.classList.contains('fx-scrolled');
  if(!small&&y>80)document.body.classList.add('fx-scrolled');
  else if(small&&y<30)document.body.classList.remove('fx-scrolled');
  b.classList.toggle('show',y>600);
  if(rail&&nav)rail.style.top=nav.offsetHeight+'px';
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll,{passive:true});
if(nav)nav.addEventListener('transitionend',onScroll);
onScroll();

if(!calm&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var el=e.target;io.unobserve(el);el.classList.add('fx-in');el.classList.remove('fx-wait');
    setTimeout(function(){el.classList.remove('fx-in');},900);
  });},{rootMargin:'0px 0px -60px 0px'});
  [].forEach.call(document.querySelectorAll('section'),function(el){
    if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('fx-wait');io.observe(el);}
  });
}

var groups=[].slice.call(document.querySelectorAll('.rg'));
function set(g,open){g.classList.toggle('open',open);g.querySelector('.rg-btn').setAttribute('aria-expanded',open?'true':'false');}
function closeAll(keep){groups.forEach(function(g){if(g!==keep)set(g,false);});}
groups.forEach(function(g){
  var hover=window.matchMedia&&matchMedia('(hover: hover)').matches;
  g.querySelector('.rg-btn').addEventListener('click',function(){var open=hover?true:!g.classList.contains('open');closeAll(g);set(g,open);});
  if(hover){g.addEventListener('mouseenter',function(){closeAll(g);set(g,true);});g.addEventListener('mouseleave',function(){set(g,false);});}
  g.querySelector('.rg-menu').addEventListener('click',function(){set(g,false);});
});
document.addEventListener('click',function(e){if(!e.target.closest('.rg'))closeAll();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll();});
})();
