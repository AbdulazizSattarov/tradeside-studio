// Homepage behaviour. No build step.
{const $=i=>document.getElementById(i),m=n=>'$'+(Math.round(n/100)*100).toLocaleString('en-US'),price=a=>{const b=Math.max((a*1.3+120)*5.2,6500);return m(b*.95)+' to '+m(b*1.15)};window.price=price;
$('r1').oninput=e=>{$('r1v').textContent=(+e.target.value).toLocaleString('en-US')+' sq ft';$('r1o').textContent=price(+e.target.value)};
$('h1').oninput=e=>{const v=+e.target.value;$('h1v').textContent=v+(v===1?' year':' years');$('h1o').textContent=v*650*1.15>5000?'Replace it':'Repair it'};
$('jobs').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of $('jobs').children)x.setAttribute('aria-pressed',x===b);$('jo').textContent=b.dataset.p};
document.querySelectorAll('.tile').forEach(t=>t.onpointermove=e=>{const r=t.getBoundingClientRect();t.style.setProperty('--x',e.clientX-r.left+'px');t.style.setProperty('--y',e.clientY-r.top+'px');t.style.setProperty('--o',1)});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&'IntersectionObserver'in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in','go');io.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px'});document.querySelectorAll('.rv,.towers').forEach(e=>io.observe(e))}
const story=$('story'),beats=[...document.querySelectorAll('.beat')],scr=[...document.querySelectorAll('.scr>div')],sites=[...document.querySelectorAll('.site')],steps=$('steps'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function onScroll(){const vh=innerHeight,r=story.getBoundingClientRect(),p=cl(-r.top/(r.height-vh)),k=p<.36?0:p<.68?1:2;beats.forEach((b,i)=>b.classList.toggle('on',i===k));scr.forEach((b,i)=>b.classList.toggle('on',i===k));
 const a=Math.round((1200+600*cl(p/.3))/50)*50;$('sq').textContent=a.toLocaleString('en-US')+' sq ft';$('sb').style.width=20+24*cl(p/.3)+'%';
 if(!calm){$('phone').style.transform=`rotateY(${26-52*p}deg) rotateX(${8-10*p}deg)`;
 sites.forEach((s,i)=>{const n=sites[i+1];if(!n)return;const d=cl(1-(n.getBoundingClientRect().top-92)/vh);s.style.transform=`scale(${1-.07*d})`;s.style.filter=`brightness(${1-.55*d})`});
 const q=steps.getBoundingClientRect();steps.style.setProperty('--p',cl((vh*.85-q.top)/(vh*.6)))}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();window.calm=calm;setTimeout(()=>{if(!window.houseReady)document.documentElement.classList.add('nogl')},6000)}
{const $=i=>document.getElementById(i),calm=window.calm,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const cols=[...document.querySelectorAll('.col')],wall=$('wall'),sites=[...document.querySelectorAll('.site')],lay=$('lay'),stack=$('stack'),lys=[...$('ly').children],planes=[...stack.children].reverse(),flow=$('flow'),w0=$('w0'),w1=$('w1');let len=0;
const wire=()=>{const b=flow.getBoundingClientRect(),n=[...flow.querySelectorAll('.node')],P=n.map(e=>({x:e.offsetLeft,y:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight}));let d='';if(innerWidth>860){const m=p=>p.y+p.h/2,L=(a,b)=>`M${Math.min(a.x+a.w,b.x+b.w)} ${m(a)}`;
 d=`M${P[0].x+P[0].w} ${m(P[0])}H${P[1].x}M${P[1].x+P[1].w} ${m(P[1])}H${P[2].x}M${P[2].x+P[2].w/2} ${P[2].y+P[2].h}V${P[3].y}M${P[3].x} ${m(P[3])}H${P[4].x+P[4].w}M${P[4].x} ${m(P[4])}H${P[5].x+P[5].w}M${P[5].x+P[5].w/2} ${P[5].y}V${P[0].y+P[0].h}`}
 else for(let i=0;i<5;i++)d+=`M${P[i].w/2} ${P[i].y+P[i].h}V${P[i+1].y}`;
 w0.setAttribute('d',d);w1.setAttribute('d',d);len=w1.getTotalLength();w1.style.strokeDasharray=len};
const sc=()=>{const vh=innerHeight,r=wall.getBoundingClientRect();if(!calm&&r.top<vh&&r.bottom>0){const p=(vh-r.top)/(r.height+vh);cols.forEach((c,i)=>c.style.transform=`translateY(${(i%2?-1:1)*(p-.5)*460}px)`)}
 sites.forEach(s=>{const y=s.offsetTop,q=s.getBoundingClientRect(),p=cl(cl((vh*.4-q.top)/(vh*.4))*.12+(s.next?cl((vh-s.next.getBoundingClientRect().top)/(vh*.85)):cl((92-q.bottom+q.height*1)/(vh*.6)+0)),0,1.1);if(q.top<vh&&!calm)s.querySelectorAll('.sc').forEach(i=>{const box=i.parentElement.clientHeight-(i.previousElementSibling?40:0);i.style.transform=`translateY(${-Math.max(0,i.offsetHeight-box)*p*.55}px)`})});
 const f=flow.getBoundingClientRect();w1.style.strokeDashoffset=calm?0:len*(1-cl((vh*.7-f.top)/(f.height*.85)));
 const l=lay.getBoundingClientRect(),p=calm?1:cl(-l.top/(l.height-vh)),k=Math.min(4,Math.floor(p*5));stack.style.setProperty('--z',(innerWidth>860?14:8)+cl(p*2.6)*(innerWidth>860?84:46)+'px');stack.style.transform=`rotateX(56deg) rotateZ(${-46+p*16}deg)`;lys.forEach((e,i)=>e.classList.toggle('on',i===k));planes.forEach((e,i)=>e.classList.toggle('on',i===k))};
sites.forEach((s,i)=>s.next=sites[i+1]);addEventListener('scroll',sc,{passive:true});addEventListener('resize',()=>{wire();sc()});addEventListener('load',()=>{wire();sc()});wire();sc();
const kl=$('klist'),bs=[...kl.children],pics=[...$('pic').children];let cur=0,auto=!calm,seen=false,tm;
const pick=i=>{cur=i;const b=bs[i];bs.forEach(x=>x.setAttribute('aria-selected',x===b));pics.forEach(x=>x.classList.toggle('on',x.dataset.s===b.dataset.s));$('kt').textContent=b.firstChild.textContent;$('kc').textContent=b.dataset.c;clearTimeout(tm);if(auto&&seen)tm=setTimeout(()=>{let n=cur;do n=(n+1)%bs.length;while(bs[n].hidden);pick(n)},5000)};
const stop=()=>{auto=false;kl.classList.remove('auto');clearTimeout(tm)};if(!auto)stop();
kl.onclick=e=>{const b=e.target.closest('button');if(b){stop();pick(bs.indexOf(b))}};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;stop();for(const x of $('tabs').children)x.setAttribute('aria-pressed',x===b);bs.forEach(x=>x.hidden=!!b.dataset.t&&x.dataset.t!==b.dataset.t);pick(bs.findIndex(x=>!x.hidden))};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)pick(cur);else clearTimeout(tm)},{threshold:.3}).observe(kl);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.activeElement.closest?.('.dd'))document.activeElement.blur()})}
// Contact form: posts to the Cloudflare Worker, or to Netlify Forms on the Netlify copy
{
const f=document.getElementById('f'),msg=document.getElementById('msg'),b=f.querySelector('button');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  b.disabled=true;b.textContent='Sending…';
  try{
    const send=url=>fetch(url,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded',Accept:'application/json'},body:new URLSearchParams(new FormData(f)).toString()});
    let r=await send('/api/contact');
    if(r.status===404)r=await send('/'); // Netlify copy of the site has no /api/contact
    if(!r.ok)throw 0;
    msg.textContent='Thanks! Your request is in. Expect your free mock-up within 48 hours.';
    f.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(x=>x.disabled=true);
    b.textContent='Sent';
  }catch(_){
    msg.textContent='Sorry, the form could not send right now. Please try again in a minute.';
    b.disabled=false;b.textContent='Get my free mock-up';
  }
});
}
// Phone menu
{
const n=document.querySelector('.nav'),t=n.querySelector('.mt'),set=o=>{n.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
t.onclick=()=>set(!n.classList.contains('open'));
n.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
}
// The 3D house loads last, so it never slows the text down
{
const go=()=>import('/js/house.js').catch(()=>document.documentElement.classList.add('nogl'));
if(document.readyState==='complete')go();else addEventListener('load',go);
}
