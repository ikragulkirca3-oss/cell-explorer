import * as THREE from 'three';
import './style.css';

const O={
 nucleus:['Çekirdek','Hücrenin yönetim merkezidir. DNA’yı taşır ve hücresel faaliyetleri kontrol eder.','Çift katlı çekirdek zarı, porlar, kromatin ve çekirdekçikten oluşur.','cekirdek.mp3',0x9b78df],
 nucleolus:['Çekirdekçik','Ribozom yapımında görev alan rRNA’nın üretildiği bölgedir.','Çekirdek içinde bulunan, zarla çevrili olmayan yoğun bölgedir.','cekirdekcik.mp3',0xd9a7f2],
 mitochondrion:['Mitokondri','Hücresel solunumla ATP üretiminde görev alır.','Çift zarlıdır; iç zarı krista adı verilen kıvrımları oluşturur.','mitokondri.mp3',0xe58b55],
 er:['Endoplazmik Retikulum','Hücre içinde madde taşınmasında görev alır. Granüllü ER proteinlerle, granülsüz ER lipitlerle ilişkilidir.','Hücre içinde uzanan kanal ve keseciklerden oluşan zar sistemidir.','endoplazmik-retikulum.mp3',0x65b8ad],
 golgi:['Golgi Aygıtı','Protein ve lipitleri işler, sınıflandırır ve paketler.','Üst üste dizilmiş yassı zar keseciklerinden oluşur.','golgi.mp3',0xe6b65d],
 ribosome:['Ribozom','Protein sentezinin gerçekleştiği yapıdır.','Büyük ve küçük iki alt birimden oluşur; zarlı değildir.','ribozom.mp3',0xe9d9a5],
 lysosome:['Lizozom','Hücre içi sindirimde görev alır.','Sindirim enzimleri taşıyan tek zarlı keseciktir.','lizozom.mp3',0xd97886],
 vacuole:['Koful','Su, besin ve atık maddelerin depolanmasına yardımcı olur.','Tek zarlı keseciktir. Bitki hücresinde genellikle büyük merkezi koful bulunur.','koful.mp3',0x75aee8],
 chloroplast:['Kloroplast','Fotosentezin gerçekleştiği organeldir.','Çift zarlıdır; tilakoit, granum ve stroma yapıları bulunur.','kloroplast.mp3',0x78bd72],
 membrane:['Hücre Zarı','Hücreyi dış ortamdan ayırır ve madde alışverişini düzenler.','Fosfolipit çift tabakası ve zar proteinlerinden oluşur.','hucre-zari.mp3',0x72c8c2],
 cellwall:['Hücre Duvarı','Bitki hücresine destek ve dayanıklılık sağlar.','Bitkilerde temel olarak selülozdan oluşan, hücre zarının dışındaki yapıdır.','hucre-duvari.mp3',0xc5a66c]
};
const $=s=>document.querySelector(s);
$('#app').innerHTML=`<header><div class="brand">✳ cell<span>explorer</span></div><small>● 3B HÜCRE LABORATUVARI</small></header><main>
<section class="intro"><div class="eyebrow">BİYOLOJİYİ YAKINDAN KEŞFET</div><h1>Hücrenin içine<br><em>bir yolculuk.</em></h1><p>Hücreyi döndür, organelleri seç ve görevlerini keşfet.</p><div class="switch"><button class="active" data-cell="animal">Hayvan hücresi</button><button data-cell="plant">Bitki hücresi</button></div><p class="hint">Modeli sürükleyerek döndür, kaydırarak yakınlaştır. Bir organeli seçerek incele.</p></section>
<section class="viewer"><div class="bar">CANLI MODEL <span>360° ETKİLEŞİMLİ GÖRÜNÜM</span></div><div id="scene"></div><div class="bar bottom">● Organelleri seçebilirsin <button id="reset">Görünümü sıfırla ↺</button></div></section>
<aside class="detail"><div class="bar">KEŞİF PANELİ <span id="status">SEÇİM BEKLENİYOR</span></div><div id="details"><div class="empty">◎</div><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine tıkla veya aşağıdaki listeden seç.</p></div><div class="audio"><b>♫ &nbsp; Organeli dinle</b><small id="audio-status">Bir organel seçtiğinde ses durumu görünür.</small><audio id="player" preload="none"></audio><div><button id="play" disabled>▶ Dinle</button><button id="stop" disabled>Durdur</button></div><p id="transcript">Organel tanıtım metni burada görüntülenecek.</p></div></aside>
<section class="orgs"><div class="eyebrow">YAKINDAN TANI</div><h2>Hücrenin parçaları</h2><div id="list"></div></section></main><footer>CELL EXPLORER <span>KEŞFET · ÖĞREN · DİNLE</span></footer>`;

const host=$('#scene'),scene=new THREE.Scene();scene.background=new THREE.Color('#101e29');
const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,0,8.2);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd8efff,0x26333c,2.15));
const keyLight=new THREE.DirectionalLight(0xffffff,3.2);keyLight.position.set(4,5,7);scene.add(keyLight);
const rimLight=new THREE.PointLight(0x69cfc0,22,12);rimLight.position.set(-4,1,3);scene.add(rimLight);
const fillLight=new THREE.PointLight(0x7b8eea,12,10);fillLight.position.set(2,-4,-2);scene.add(fillLight);
const group=new THREE.Group();scene.add(group);
let hits=[],kind='animal',drag=false,down=null,lx=0,ly=0,rx=-.12,ry=.25;
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
const mat=(color,roughness=.38,metalness=0,opacity=1)=>new THREE.MeshPhysicalMaterial({color,roughness,metalness,transparent:opacity<1,opacity,side:THREE.DoubleSide,clearcoat:.25,clearcoatRoughness:.3});
function mesh(id,geometry,position,scale=[1,1,1],rotation=[0,0,0],options={}) {
 const m=new THREE.Mesh(geometry,mat(options.color??O[id][4],options.roughness??.38,options.metalness??0,options.opacity??1));
 m.position.set(...position);m.scale.set(...scale);m.rotation.set(...rotation);m.userData.id=id;
 group.add(m);if(options.pick!==false)hits.push(m);return m;
}
function tube(id,points,radius,color){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));return mesh(id,new THREE.TubeGeometry(curve,36,radius,8,false),[0,0,0],[1,1,1],[0,0,0],{color:color??O[id][4]});}
function shell(plant){
 // İnce ve yarı saydam hücre zarı: görünür ama ışın seçiminde hedef değil.
 const g=new THREE.SphereGeometry(2.35,64,48);
 mesh('membrane',g,[0,0,0],plant?[1.08,1.08,.78]:[1.18,.91,.78],[0,0,0],{opacity:.105,roughness:.24,pick:false,color:plant?0x9dcf91:0x77d2c6});
 // İç sitoplazma hacmi
 mesh('membrane',new THREE.SphereGeometry(2.28,48,36),[0,0,0],plant?[1.06,1.06,.75]:[1.15,.89,.75],[0,0,0],{opacity:.045,pick:false,color:0x8fcac0});
 if(plant){
  const edges=new THREE.EdgesGeometry(new THREE.BoxGeometry(5.15,5.15,3.45));
  const frame=new THREE.LineSegments(edges,new THREE.LineBasicMaterial({color:0xc5a66c,transparent:true,opacity:.72}));
  frame.scale.set(1,1,.82);group.add(frame);
  // Hücre duvarının seçilebilir köşe/kenar parçaları
  const wall=mesh('cellwall',new THREE.BoxGeometry(5.1,5.1,3.35),[0,0,0],[1,1,.82],[0,0,0],{opacity:.055,roughness:.8,color:0xd0b27b});
  wall.material.depthWrite=false;wall.userData.id='cellwall';hits=hits.filter(h=>h!==wall);
 }
}
function build(type){
 group.clear();hits=[];kind=type;const plant=type==='plant';shell(plant);
 // Çekirdek ve çekirdek zarı
 mesh('nucleus',new THREE.SphereGeometry(.83,48,36),[-.48,.08,.12],[1,1,.9],[0,0,0],{color:0x8066c6,roughness:.32});
 mesh('nucleus',new THREE.SphereGeometry(.77,40,32),[-.48,.08,.16],[1,1,.9],[0,0,0],{opacity:.22,color:0xd1b6ff,pick:false});
 mesh('nucleolus',new THREE.SphereGeometry(.24,28,20),[-.28,.12,.91],[1,1,.8],[0,0,0],{color:0xe2a4ed});
 // Çekirdekçik çevresindeki kromatin benzeri iplikler
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const pts=[];for(let j=0;j<9;j++){const t=j/8;pts.push([-.48+Math.cos(a+t*2.4)*(.25+t*.2),.08+Math.sin(a+t*2.4)*(.23+t*.18),.55+t*.12]);}tube('nucleus',pts,.018,0xc8a9ed);}
 // Mitokondriler: oval gövde + iç krista kıvrımları
 function mitochondrion(pos,rot,scale=1){
  mesh('mitochondrion',new THREE.CapsuleGeometry(.24,.62,8,20),pos,[scale,scale*1.12,scale*.78],rot,{color:0xd9824e,roughness:.3});
  const [x,y,z]=pos;for(let k=0;k<3;k++){const xx=x+(k-1)*.1*scale;tube('mitochondrion',[[xx-.09*scale,y-.3*scale,z+.18*scale],[xx+.06*scale,y-.16*scale,z+.2*scale],[xx-.06*scale,y,z+.2*scale],[xx+.07*scale,y+.16*scale,z+.18*scale],[xx-.04*scale,y+.3*scale,z+.12*scale]],.025*scale,0xf6c08b);}
 }
 mitochondrion([1.18,.82,.42],[0,0,-.78],.9);mitochondrion([-1.32,-.72,.25],[0,0,.72],.78);
 // Endoplazmik retikulum: çekirdeğin çevresine kıvrılan kanallar
 for(let n=0;n<4;n++){const y=.92-n*.23;const pts=[];for(let j=0;j<16;j++){const t=j/15;pts.push([-.95+Math.cos(t*Math.PI*1.65+n*.23)*(.35+n*.06),y+Math.sin(t*Math.PI*1.65+n*.23)*(.22+n*.025),-.18-n*.045]);}tube('er',pts,.065,0x4ba99d);}
 for(let n=0;n<3;n++){const pts=[];for(let j=0;j<15;j++){const t=j/14;pts.push([-.9+Math.cos(t*Math.PI*1.45+n*.35)*(.38+n*.07),-.72+Math.sin(t*Math.PI*1.45+n*.35)*(.2+n*.03),-.25-n*.04]);}tube('er',pts,.075,0x4ba99d);}
 // Granüllü ER üzerindeki ribozom tanecikleri
 for(let i=0;i<34;i++){const a=i*2.399;const x=-.92+Math.cos(a)*(.4+(i%4)*.09);const y=.82+Math.sin(a)*(.28+(i%3)*.06);mesh('ribosome',new THREE.SphereGeometry(.052,12,10),[x,y,.04],[1,1,1],[0,0,0],{color:0xf0d7a0,roughness:.5});}
 // Golgi: üst üste dizilmiş yassı, kıvrımlı kesecikler
 for(let i=0;i<5;i++){const t=i-2;mesh('golgi',new THREE.CapsuleGeometry(.12,.62-Math.abs(t)*.08,5,16),[.94,-.72+t*.16,.5+Math.abs(t)*.035],[1.3,.72,.62],[0,0,-.08],{color:i%2?0xe9c16d:0xdba84e});}
 for(let i=0;i<4;i++){mesh('golgi',new THREE.SphereGeometry(.095,14,12),[1.48+i*.1,-.27-i*.1,.48],[1,1,1],[0,0,0],{color:0xf0cb83});}
 if(plant){
  // Bitki hücresi: geniş merkezi koful ve kloroplastlar
  mesh('vacuole',new THREE.SphereGeometry(1,48,36),[.38,-.1,-.48],[1.05,1.12,.68],[0,0,0],{opacity:.48,color:0x5c9ed5,roughness:.22});
  for(const p of [[1.48,.65,.18],[-1.48,.68,.08],[1.48,-.88,-.12],[-1.48,-.72,-.18]]){
   mesh('chloroplast',new THREE.CapsuleGeometry(.22,.52,8,20),p,[1.05,.9,.78],[0,0,-.65],{color:0x56a86b});
   for(let j=0;j<4;j++){const x=p[0]+(j-1.5)*.085;tube('chloroplast',[[x,p[1]-.22,p[2]+.15],[x+.03,p[1]-.08,p[2]+.17],[x-.02,p[1]+.07,p[2]+.17],[x,p[1]+.22,p[2]+.12]],.026,0xa6d982);}
  }
 } else {
  mesh('lysosome',new THREE.SphereGeometry(.22,24,18),[1.63,-.42,.45],[1,1,1],[0,0,0],{color:0xd76f85});
  mesh('lysosome',new THREE.SphereGeometry(.17,20,16),[-1.67,.36,.5],[1,1,1],[0,0,0],{color:0xd76f85});
  mesh('vacuole',new THREE.SphereGeometry(.26,24,18),[.42,1.38,-.25],[1.1,.8,.8],[0,0,0],{opacity:.65,color:0x75aee8});
 }
 // Serbest ribozomlar
 for(let i=0;i<16;i++){const a=i*2.4;mesh('ribosome',new THREE.SphereGeometry(.052,12,10),[Math.cos(a)*(.9+i%3*.2),Math.sin(a)*(.9+i%3*.2),.68-(i%3)*.24],[1,1,1],[0,0,0],{color:0xf0d7a0});}
 const ids=plant?['nucleus','nucleolus','mitochondrion','er','golgi','ribosome','vacuole','chloroplast','membrane','cellwall']:['nucleus','nucleolus','mitochondrion','er','golgi','ribosome','lysosome','vacuole','membrane'];
 $('#list').innerHTML=ids.map(id=>`<button data-id="${id}"><i style="--c:#${O[id][4].toString(16)}"></i>${O[id][0]} <span>↗</span></button>`).join('');
 $('#list').querySelectorAll('button').forEach(b=>b.onclick=()=>select(b.dataset.id));select(null);
}
function select(id){
 const p=$('#player');p.pause();p.removeAttribute('src');p.load();$('#play').disabled=true;$('#stop').disabled=true;
 group.traverse(o=>{if(o.isMesh&&o.material?.emissive){o.material.emissive.setHex(o.userData.id===id?0x344b35:0);}});
 $('#list').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.id===id));
 if(!id){$('#status').textContent='SEÇİM BEKLENİYOR';$('#details').innerHTML='<div class="empty">◎</div><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine tıkla veya aşağıdaki listeden seç.</p>';$('#audio-status').textContent='Bir organel seçtiğinde ses durumu görünür.';$('#transcript').textContent='Organel tanıtım metni burada görüntülenecek.';return;}
 const [name,role,structure,file]=O[id];$('#status').textContent='SEÇİLDİ';$('#details').innerHTML=`<h2>${name}</h2><label>GÖREVİ</label><p>${role}</p><label>YAPISI</label><p>${structure}</p>`;$('#transcript').textContent=role+' '+structure;$('#audio-status').textContent='Ses kaydı aranıyor…';
 p.src=import.meta.env.BASE_URL+'audio/'+file;p.load();p.oncanplay=()=>{$('#audio-status').textContent='Ses kaydı hazır.';$('#play').disabled=false;$('#stop').disabled=false;};p.onerror=()=>{$('#audio-status').textContent='Ses kaydı henüz eklenmedi.';};
}
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(host);resize();
renderer.domElement.onpointerdown=e=>{drag=true;down=[e.clientX,e.clientY];lx=e.clientX;ly=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};
renderer.domElement.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lx)*.008;rx=Math.max(-1.1,Math.min(1.1,rx+(e.clientY-ly)*.008));lx=e.clientX;ly=e.clientY;};
renderer.domElement.onpointerup=e=>{drag=false;if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));ray.setFromCamera(pointer,camera);const h=ray.intersectObjects(hits,false)[0];if(h?.object.userData.id)select(h.object.userData.id);}down=null;};
renderer.domElement.onpointercancel=()=>{drag=false;down=null;};
renderer.domElement.onwheel=e=>{camera.position.z=Math.max(5.3,Math.min(11,camera.position.z+e.deltaY*.006));};
function animate(){requestAnimationFrame(animate);group.rotation.x+=(rx-group.rotation.x)*.08;group.rotation.y+=(ry-group.rotation.y)*.08;renderer.render(scene,camera);}animate();
document.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-cell]').forEach(x=>x.classList.toggle('active',x===b));build(b.dataset.cell);});
$('#reset').onclick=()=>{rx=-.12;ry=.25;camera.position.set(0,0,8.2);};
$('#play').onclick=()=>$('#player').play();$('#stop').onclick=()=>{const p=$('#player');p.pause();p.currentTime=0;};build('animal');
