// home: the 3D story, one line-up, one closing invitation
Pages.home={
render:()=>`<section class="story"><div class="pin"><div class="glow"></div><div class="word"></div><div id="stage"></div>
${CHAPTERS.map((c,i)=>`<div class="chapter${c.right?' right':''}"><${i?'h2':'h1'}>${c.title}</${i?'h2':'h1'}><p>${c.text}</p>${c.link?`<a class="btn alt" href="${c.link[0]}">${c.link[1]}</a>`:''}</div>`).join('')}</div></section>
<section class="space center"><h2 class="rise">The five</h2><div class="peaks rise">${Object.entries(SCENTS).map(([k,v],i)=>`<article class="peak${i?'':' open'}" style="--c:${v.tint}">
<img src="${THUMBS[k]||''}" alt="${v.name} bottle"><button class="pick" aria-expanded="${!i}"><span>${v.name}</span></button>
<div class="more"><h3>${v.name}</h3><p>${v.line}</p><p>${money(v.price)}</p><a class="view" href="#product-${k}">View perfume →</a></div></article>`).join('')}</div></section>
<section class="space center"><h2 class="rise">Find the one that stays with you.</h2><p class="rise" style="--d:.15s"><a class="btn alt" href="#shop">Shop the perfumes</a></p></section>`,
mount(){Stage.use('#stage',null);const story=document.querySelector('.story'),pin=story.firstElementChild,word=pin.querySelector('.word'),cards=[...pin.querySelectorAll('.chapter')];
const seen=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');seen.unobserve(x.target)}}),{threshold:.2});
document.querySelectorAll('.rise').forEach(n=>seen.observe(n));
const peaks=[...document.querySelectorAll('.peak')];
const open=n=>peaks.forEach(x=>{x.classList.toggle('open',x===n);x.querySelector('.pick').setAttribute('aria-expanded',x===n)});
peaks.forEach(n=>{n.onpointerenter=e=>{if(e.pointerType==='mouse')open(n)};n.onclick=n.onfocusin=()=>open(n)});
let cur=0,mx=0,shown='';pin.onpointermove=e=>mx=e.clientX/innerWidth-.5;
return time=>{const box=story.getBoundingClientRect();if(box.bottom<0)return;
const p=Math.max(0,Math.min(1,-box.top/(box.height-innerHeight)))*(CHAPTERS.length-1);
cur=calm?Math.round(p):lerp(cur,p,.055);const a=Math.floor(cur),b=Math.min(a+1,CHAPTERS.length-1),f=cur-a,e=f*f*f*(f*(f*6-15)+10),A=CHAPTERS[a],B=CHAPTERS[b],now=f<.5?A:B;
morph(A.bottle,B.bottle,e);slosh(cur*6);const small=innerWidth<768,W=6.16*cam.aspect,float=calm?0:Math.sin(time/1900);
rig.position.set(small?0:lerp(A.x,B.x,e)*W,(small?.7:-.2)+float*.08,0);rig.scale.setScalar(small?.58:.9);
spin.rotation.set(float*.03,calm?0:e*Math.PI*2+Math.sin(time/3200)*.35+mx*.5,calm?0:Math.sin(time/2700)*.025);
if(shown!==now.bottle){shown=now.bottle;word.textContent=SCENTS[shown].name.split(' ')[0];pin.style.setProperty('--tint',SCENTS[shown].tint)}
word.style.transform=calm?'':`translateX(${(cur-Math.round(cur))*-30-mx*3}vw)`;word.style.opacity=1-Math.abs(cur-Math.round(cur))*1.8;
cards.forEach((c,i)=>c.classList.toggle('on',i===Math.round(cur)))}}};
