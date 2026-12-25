// one WebGL canvas, moved into whichever page needs it
let tick=null,dirty='';
const Stage={use(sel,bg){document.querySelector(sel).appendChild(el);scene.background=bg?col(bg):null;cam.position.set(0,0,11.5);cam.aspect=el.parentNode.clientWidth?(el.parentNode.clientWidth/(el.parentNode.clientHeight||innerHeight)):1;Stage.size()},
size(){const h=el.parentNode;if(!h)return;const story=h.closest('.pin'),b=story||h;R.setSize(b.clientWidth,b.clientHeight,false);cam.aspect=b.clientWidth/b.clientHeight;cam.updateProjectionMatrix()}};
function route(keepScroll){const [r,arg]=(location.hash.slice(1)||'home').split('-'),page=Pages[r]||Pages.home;
el.remove();tick=null;
document.querySelector('#header').innerHTML=UI.header(r);document.querySelector('#page').innerHTML=page.render(arg);
if(page.mount)tick=page.mount(arg);if(keepScroll!==true)scrollTo(0,0)}
document.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset;if(!d)return;
if(d.add){Cart.add(d.add);document.querySelector('#header').innerHTML=UI.header(location.hash.slice(1).split('-')[0]||'home');e.target.textContent='Added'}
if(d.qty){Cart.set(d.qty,+d.to);route(true)}
if(d.filter){filter=d.filter;route(true)}
if('order' in d)document.querySelector('#msg').textContent='Test complete. No order or payment was sent.'});
document.addEventListener('change',e=>{if(e.target.id==='sort'){sort=e.target.value;route(true)}});
function loop(time){if(tick){tick(time);R.render(scene,cam)}requestAnimationFrame(loop)}
function start(){Object.keys(SCENTS).forEach(k=>TEX[k]=labelTex(k));
// product photos are renders of the 3D models
scene.background=col('#24171d');R.setSize(400,480,false);cam.aspect=400/480;cam.updateProjectionMatrix();cam.position.set(0,0,10);
Object.keys(SCENTS).forEach(k=>{morph(k,k,0);R.render(scene,cam);THUMBS[k]=el.toDataURL('image/jpeg',.9)});
document.querySelector('#footer').innerHTML=UI.footer();addEventListener('hashchange',route);addEventListener('resize',Stage.size);route();requestAnimationFrame(loop)}
Promise.race([document.fonts.load('italic 150px "Bodoni Moda"'),new Promise(r=>setTimeout(r,1500))]).finally(start);
