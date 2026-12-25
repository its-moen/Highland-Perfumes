// bottle data: body and cap are lofted rings [y, half width, half depth]; c = corner chamfer (2 is sharp), r = roundness
const MODELS={
green:{body:[[-1.5,.55,.4],[-1.25,.82,.6],[-.3,.93,.68],[.25,.9,.65],[.62,.8,.56],[.85,.62,.44],[.95,.3,.3]],c:1.42,r:0,cap:[[1.4,.28,.28],[1.56,.29,.29],[1.72,.36,.33],[1.86,.6,.48],[1.88,.66,.52],[2.08,.66,.52]],cc:1.9,cr:0,glass:'#4fd394',liquid:'#05603a',metal:'#e0bd68',top:'#e0bd68',rough:.04,clear:1,ink:'#f0d28b'},
ivory:{body:[[-1.5,.72,.72],[-1.4,.8,.8],[-.6,.8,.8],[.1,.8,.8],[.7,.8,.8],[.86,.7,.7],[.96,.28,.28]],c:2,r:1,cap:[[1.4,.42,.42],[1.43,.52,.52],[1.52,.52,.52],[1.65,.52,.52],[1.74,.52,.52],[1.77,.45,.45]],cc:2,cr:1,glass:'#fff6e0',liquid:'#f1d98e',metal:'#d9ad55',top:'#f4f2ee',rough:.45,clear:.85,ink:'#6b5128'},
amber:{body:[[-1.5,.93,.58],[-1.42,.98,.62],[-.6,.98,.62],[0,.98,.62],[.6,.98,.62],[.72,.93,.58],[.78,.32,.32]],c:1.93,r:0,cap:[[1.3,.56,.34],[1.33,.6,.37],[1.5,.6,.37],[1.65,.6,.37],[1.82,.6,.37],[1.85,.56,.34]],cc:1.95,cr:0,glass:'#ffe2c4',liquid:'#c8691f',metal:'#cfd2d6',top:'#111014',rough:.02,clear:1,ink:'#2b1608'},
rose:{body:[[-1.5,.78,.48],[-1.3,.9,.56],[-.6,.9,.56],[0,.9,.56],[.55,.9,.56],[.75,.76,.46],[.82,.3,.3]],c:1.78,r:0,cap:[[1.27,.3,.3],[1.36,.52,.36],[1.45,.56,.4],[1.68,.56,.4],[1.86,.46,.32],[1.88,.4,.28]],cc:1.4,cr:0,glass:'#ffe6dc',liquid:'#e79a80',metal:'#c98563',top:'#c98563',rough:.02,clear:1,ink:'#4a2318'},
citrus:{body:[[-1.6,.93,.44],[-1.52,.98,.48],[-.7,.98,.48],[0,.98,.48],[.82,.98,.48],[1,.82,.42],[1.06,.3,.3]],c:1.85,r:0,cap:[[1.45,.56,.56],[1.47,.58,.58],[1.65,.58,.58],[1.85,.58,.58],[2.02,.58,.58],[2.04,.55,.55]],cc:2,cr:1,glass:'#d8ffd9',liquid:'#d9b928',metal:'#d9ad55',top:'#141316',rough:.02,clear:1,ink:'#20301a'}};
const ANGLES=[[0,0],[Math.PI/2,0],[Math.PI/4,.3],[0,Math.PI/2],[0,-Math.PI/2]];
const T=window.THREE,el=document.createElement('canvas'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=q=>q==='#gl'?el:document.querySelector(q);
const lerp=(a,b,t)=>a+(b-a)*t,col=h=>new T.Color(h).convertSRGBToLinear();
const R=new T.WebGLRenderer({canvas:el,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.72;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100);cam.position.z=11.5;
// studio softboxes, baked into reflections
const studio=new T.Scene();studio.background=col('#241a1e');
[[-9,4,5,4,14,3.5],[9,1,3,2,12,4],[0,10,3,12,4,3],[3,2,-10,9,9,1.4],[0,-2,11,12,1,1.5],[-5,0,8,.5,12,5],[6,0,7,.3,12,4]].forEach(([x,y,z,w,h,k])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k*.5,k*.47,k*.45),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)});
scene.environment=new T.PMREMGenerator(R).fromScene(studio,.03).texture;
const key=new T.DirectionalLight(0xfff0dc,.9);key.position.set(-4,5,4);const back=new T.DirectionalLight(0xffd9c8,.9);back.position.set(3,2,-5);scene.add(key,back);
const rig=new T.Group(),spin=new T.Group();rig.add(spin);scene.add(rig);
// per-bottle detail read off the reference shots. base = solid glass foot, facet = cut-crystal depth, tube = dip tube bend
// collars: [radius, thickness, colour] from the body up
const GOLD='#e0bd68',BLK='#0c0b0d',CHR='#d5d8dc',CU='#c98563';
const stack=(a,b,n)=>Array.from({length:n},(_,i)=>i%2?b:a);
Object.entries({
green:{base:.32,facet:.055,plate:1,tube:.08,deep:'#011d1a',collars:stack([.32,.045,GOLD],[.29,.025,GOLD],7)},
ivory:{base:.3,facet:0,plate:0,tube:.04,deep:'#e8c873',collars:[[.29,.04,GOLD],[.27,.02,GOLD],[.27,.02,GOLD],[.27,.02,GOLD],[.27,.02,GOLD],[.27,.02,GOLD],[.3,.04,GOLD]]},
amber:{base:.52,facet:0,plate:0,tube:.4,deep:'#8a3206',collars:[[.4,.05,CHR],[.34,.06,BLK],[.34,.06,BLK],[.34,.06,BLK],[.34,.06,CHR],[.3,.03,BLK],[.38,.035,CHR]]},
rose:{base:.46,facet:0,plate:0,tube:.2,deep:'#c96a55',collars:[[.4,.05,CU],[.29,.04,CU],[.33,.055,CU],[.34,.055,CU],[.3,.03,CU],[.27,.02,CU],[.34,.05,CU]]},
citrus:{base:.42,facet:0,plate:0,tube:0,deep:'#0f6b3c',collars:[[.4,.035,GOLD],[.37,.035,BLK],[.38,.035,BLK],[.37,.035,BLK],[.4,.035,GOLD],[.31,.05,BLK],[.31,.05,BLK]]}
}).forEach(([k,v])=>Object.assign(MODELS[k],v));
const SEG=120;
function loft(n){const geo=new T.BufferGeometry(),len=((n-1)*SEG*6+SEG*6)*3;geo.setAttribute('position',new T.BufferAttribute(new Float32Array(len),3));geo.setAttribute('color',new T.BufferAttribute(new Float32Array(len),3));return geo}
function shape(geo,rings,c,r,facet=0){const p=geo.attributes.position;let i=0;
const at=(k,s)=>{s%=SEG;const a=s/SEG*Math.PI*2,x=Math.cos(a),z=Math.sin(a),[y,w,d]=rings[k],ax=Math.abs(x)/w,az=Math.abs(z)/d;
const zig=Math.abs((s/SEG*10+(k%2)*.5)%1-.5)*4-1,front=Math.pow(Math.abs(z),6);
const L=lerp(1/Math.max(ax,az,(ax+az)/c),1/Math.hypot(ax,az),r)*(1+facet*zig*(1-front));return[x*L,y,z*L]};
const put=(...v)=>v.forEach(q=>p.setXYZ(i++,...q)),last=rings.length-1;
for(let s=0;s<SEG;s++){for(let k=0;k<last;k++)put(at(k,s),at(k+1,s),at(k+1,s+1),at(k,s),at(k+1,s+1),at(k,s+1));
put([0,rings[0][0],0],at(0,s),at(0,s+1));put([0,rings[last][0],0],at(last,s+1),at(last,s))}
p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()}
const glass=new T.MeshPhysicalMaterial({transmission:1,thickness:.9,ior:1.52,clearcoat:1,clearcoatRoughness:.02,flatShading:true,envMapIntensity:.85});
const juice=new T.MeshPhysicalMaterial({roughness:.12,clearcoat:.25,envMapIntensity:.5,vertexColors:true,flatShading:true});
const metal=new T.MeshStandardMaterial({metalness:1,roughness:.28,envMapIntensity:.75});
const topMat=new T.MeshPhysicalMaterial({roughness:.18,clearcoat:1,flatShading:true});
const geos={body:loft(7),liquid:loft(7),cap:loft(6),plate:loft(3)};
const plate=new T.Mesh(geos.plate,metal);
spin.add(new T.Mesh(geos.liquid,juice),new T.Mesh(geos.body,glass),new T.Mesh(geos.cap,topMat),plate);
const edges=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.12}));spin.add(edges);
const neck=new T.Mesh(new T.CylinderGeometry(.25,.25,1,48),metal);spin.add(neck);
const collars=Array.from({length:7},()=>{const m=new T.Mesh(new T.BufferGeometry(),new T.MeshStandardMaterial({metalness:.9,roughness:.2}));spin.add(m);return m});
const tube=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0xfff6dc,transparent:true,opacity:.32,depthTest:false,depthWrite:false}));tube.renderOrder=2;spin.add(tube);
function swap(mesh,geo){mesh.geometry.dispose();mesh.geometry=geo}
// lettering printed straight onto the glass
function labelTex(k){const c=document.createElement('canvas');c.width=1024;c.height=768;const x=c.getContext('2d');x.fillStyle=MODELS[k].ink;x.textAlign='center';if(k==='green'){x.shadowColor='#000';x.shadowBlur=18}
x.font='italic 150px "Bodoni Moda",serif';x.fillText(SCENTS[k].name,512,300,940);x.font='84px "Bodoni Moda",serif';x.fillText('HIGHLAND',512,440);
x.fillRect(432,500,160,4);x.font='44px Figtree,sans-serif';x.fillText('Eau de parfum',512,590);x.fillText('100 ml',512,650);
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
let TEX={},surface=null;
const tag=new T.Mesh(new T.PlaneGeometry(1,.75,32,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false}));tag.renderOrder=3;spin.add(tag);
// contact shadow and the coloured light the liquid throws on the floor
const soft=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),q=x.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'#fff');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,256,256);return new T.CanvasTexture(c)})();
const floor=(color,w,d,opacity,blending)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:soft,color,transparent:true,opacity,blending,depthWrite:false}));m.rotation.x=-1.2;rig.add(m);return m};
const shadow=floor(0x000000,3,1.8,.8,T.NormalBlending),spill=floor(0xffffff,4.2,2,.55,T.AdditiveBlending);
// turned-wood podium from the ivory shot: growth rings on top, split bark round the side
function wood(top){const c=document.createElement('canvas');c.width=1024;c.height=top?1024:128;const x=c.getContext('2d');x.fillStyle=top?'#b98a5c':'#8d6440';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#5c3b22';
if(top)for(let r=14;r<510;r+=13){x.lineWidth=1+r%3;x.beginPath();x.arc(512+Math.sin(r)*5,512,r,0,7);x.stroke()}
else for(let i=0;i<260;i++){const u=i*97%1024;x.lineWidth=i%17?1:6;x.beginPath();x.moveTo(u,i%17?i*31%128:0);x.lineTo(u+i%5*3-6,128);x.stroke()}
const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:.75,transparent:true})}
const podium=new T.Mesh(new T.CylinderGeometry(1.45,1.48,.42,96),[wood(false),wood(true),wood(true)]);rig.add(podium);
// morph: every number and colour of bottle A moves toward bottle B
function morph(a,b,t){const A=MODELS[a],B=MODELS[b],n=k=>lerp(A[k],B[k],t),mix=k=>col(A[k]).lerp(col(B[k]),t);
const rings=k=>A[k].map((v,i)=>v.map((q,j)=>lerp(q,B[k][i][j],t)));
const body=rings('body'),cap=rings('cap'),low=body[0][0],top=body[6][0],c=n('c'),round=n('r'),base=n('base'),mid=body[3];
shape(geos.body,body,c,round,n('facet'));shape(geos.cap,cap,n('cc'),n('cr'));
const fill=body.map(([y,w,d])=>[low+base+(y-low)*(.85-base/(top-low)),w*.82,d*.78]);
shape(geos.liquid,fill,c,round,n('facet')*.6);surface=fill[6][0];
const p=geos.liquid.attributes.position,q=geos.liquid.attributes.color,deep=mix('deep'),hi=mix('liquid'),v=new T.Color();
for(let i=0;i<p.count;i++){const h=(p.getY(i)-fill[0][0])/(surface-fill[0][0]);v.copy(deep).lerp(hi,Math.min(1,h*1.5));if(h>.999)v.multiplyScalar(1.12);q.setXYZ(i,v.r,v.g,v.b)}
q.needsUpdate=true;geos.liquid.userData.rest=p.array.slice();
juice.emissive.copy(hi).multiplyScalar(.03);
glass.color.copy(mix('glass'));glass.roughness=n('rough');glass.transmission=n('clear');metal.color.copy(mix('metal'));topMat.color.copy(mix('top'));
const M=t<.5?A:B,key=t<.5?a:b;topMat.metalness=M.top===M.metal?1:.15;
const k=n('plate'),sh=body[4];plate.visible=k>.05;shape(geos.plate,[[sh[0]+.04,sh[1]*1.03*k,sh[2]*1.04*k],[body[5][0]+.03,body[5][1]*1.05*k,body[5][2]*1.05*k],[top+.05,.34,.34]],c,round);
const gap=cap[0][0]-top;neck.scale.y=gap+.1;neck.position.y=top+gap/2;
collars.forEach((m,i)=>{const [ra,th,hex]=A.collars[i],[rb,tb,hb]=B.collars[i];swap(m,new T.CylinderGeometry(lerp(ra,rb,t)+lerp(th,tb,t)*.5,lerp(ra,rb,t)+lerp(th,tb,t)*.5,gap/7*.97,64));m.material.color.copy(col(hex)).lerp(col(hb),t);m.position.y=top+gap*(i+.5)/7});
const bend=n('tube'),V=(x,y,z)=>new T.Vector3(x,y,z);
swap(tube,new T.TubeGeometry(new T.CatmullRomCurve3([V(0,top+gap*.5,0),V(0,top-.3,0),V(bend*.35,mid[0]-.3,0),V(bend,low+base+.12,0)]),48,.018,8));
swap(edges,new T.EdgesGeometry(geos.body,16));
const w=Math.min(1.3,mid[1]*1.45),lp=tag.geometry.attributes.position;
for(let i=0;i<lp.count;i++){const u=(i%33)/32-.5,x=u*w,z=lerp(mid[2],Math.sqrt(Math.max(0,mid[2]**2-x*x)),round);lp.setXYZ(i,x,(i<33?.5:-.5)*w*.75-.3,z+.02)}
lp.needsUpdate=true;tag.material.map=TEX[key];tag.material.opacity=Math.min(1,Math.abs(t-.5)*3);tag.material.needsUpdate=true;
const wd=(a==='ivory'?1-t:0)+(b==='ivory'?t:0);podium.visible=wd>.02;podium.material.forEach(m=>m.opacity=wd);podium.position.y=low-.23;
shadow.position.y=low-.01;spill.position.set(.9,low,-.2);spill.material.color.copy(hi).multiplyScalar(1-wd*.7)}
// the liquid surface tips while the bottle is turning, then settles
let tilt=0,was=0;
function slosh(angle){const d=angle-was;was=angle;tilt=lerp(tilt,Math.max(-.12,Math.min(.12,d*1.6)),.08);
const p=geos.liquid.attributes.position,rest=geos.liquid.userData.rest;
for(let i=0;i<p.count;i++)if(rest[i*3+1]>surface-.001)p.setY(i,surface+rest[i*3]*(calm?0:tilt));p.needsUpdate=true}
