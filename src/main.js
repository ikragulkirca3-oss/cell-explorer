import * as THREE from 'three';
import './style.css';

const O={
 nucleus:['Çekirdek','Hücrenin yönetim merkezidir. DNA’yı taşır ve hücresel faaliyetleri kontrol eder.','Çift katlı zar, porlar, kromatin ve çekirdekçikten oluşur.','cekirdek.mp3',0x9b78df],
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

const host=$('#scene'),scene=new THREE.Scene();scene.background=new THREE.Color('#111d28');
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=8.4;
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xc9e8ff,0x253040,2));const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(4,5,7);scene.add(light);
const group=new THREE.Group();scene.add(group);let hits=[],kind='animal',down=null,drag=false,lx=0,ly=0,rx=-.12,ry=.25;
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
function add(id,geo,pos,scale=[1,1,1],rot=[0,0,0],opacity=1){const m=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:O[id][4],roughness:.42,transparent:opacity<1,opacity,emissive:0x000000}));m.position.set(...pos);m.scale.set(...scale);m.rotation.set(...rot);m.userData.id=id;group.add(m);hits.push(m);}
function build(type){group.clear();hits=[];kind=type;const plant=type==='plant';
const shell=new THREE.Mesh(new THREE.SphereGeometry(2.55,56,40),new THREE.MeshPhysicalMaterial({color:plant?0x9e9b68:0x64a8a3,transparent:true,opacity:.13,roughness:.5}));shell.scale.set(plant?1.08:1.16,plant?1.08:.9,.72);group.add(shell);
if(plant)add('cellwall',new THREE.BoxGeometry(5.15,5.15,3.3),[0,0,-.1],[1,1,.72],[0,0,0],.13);
add('membrane',new THREE.SphereGeometry(2.47,48,32),[0,0,0],[plant?1.08:1.14,plant?1.08:.88,.72],[0,0,0],.16);
add('nucleus',new THREE.SphereGeometry(.78,36,28),[-.42,.05,.25],[1,.95,.82]);add('nucleolus',new THREE.SphereGeometry(.22,20,16),[-.28,.1,.91]);
add('mitochondrion',new THREE.CapsuleGeometry(.2,.62,8,14),[1.12,.72,.45],[1,1.3,.8],[0,0,-.8]);add('mitochondrion',new THREE.CapsuleGeometry(.19,.58,8,14),[-1.18,-.7,.35],[1,1.25,.8],[0,0,.8]);
add('er',new THREE.TorusGeometry(.78,.1,10,36,Math.PI*1.55),[-.85,.95,-.25],[1,.72,.8],[.3,.2,.3]);add('er',new THREE.TorusGeometry(.66,.09,10,36,Math.PI*1.4),[-.95,-.9,-.15],[1,.8,.8],[.2,.3,-.5]);add('golgi',new THREE.TorusGeometry(.45,.12,10,30,Math.PI*1.65),[.9,-.7,.55],[1.2,.72,.8],[.3,.2,.4]);
for(let i=0;i<9;i++){const a=i*2.4;add('ribosome',new THREE.SphereGeometry(.07,10,8),[Math.cos(a)*(.7+i%3*.3),Math.sin(a)*(.7+i%3*.3),.85-(i%2)*.3]);}
if(plant){add('chloroplast',new THREE.SphereGeometry(.34,20,16),[1.45,.25,.25],[1.2,.72,.8]);add('chloroplast',new THREE.SphereGeometry(.32,20,16),[-1.55,.55,-.05],[1.2,.72,.8]);add('vacuole',new THREE.SphereGeometry(.82,28,20),[.55,-.12,-.55],[1.2,1,.7],[0,0,0],.55);}
else{add('lysosome',new THREE.SphereGeometry(.2,18,14),[1.65,-.4,.45]);add('lysosome',new THREE.SphereGeometry(.17,18,14),[-1.65,.35,.5]);add('vacuole',new THREE.SphereGeometry(.27,18,14),[.35,1.25,-.2],[1.2,.8,.8],[0,0,0],.65);}
const ids=plant?['nucleus','nucleolus','mitochondrion','er','golgi','ribosome','vacuole','chloroplast','membrane','cellwall']:['nucleus','nucleolus','mitochondrion','er','golgi','ribosome','lysosome','vacuole','membrane'];
$('#list').innerHTML=ids.map(id=>`<button data-id="${id}"><i style="--c:#${O[id][4].toString(16)}"></i>${O[id][0]} ↗</button>`).join('');$('#list').querySelectorAll('button').forEach(b=>b.onclick=()=>select(b.dataset.id));select(null);}
function select(id){const p=$('#player');p.pause();p.removeAttribute('src');p.load();$('#play').disabled=true;$('#stop').disabled=true;
group.traverse(o=>{if(o.isMesh&&o.material.emissive)o.material.emissive.setHex(o.userData.id===id?0x455b36:0);});$('#list').querySelectorAll('button').forEach(b=>b.classList.toggle('selected',b.dataset.id===id));
if(!id){$('#status').textContent='SEÇİM BEKLENİYOR';$('#details').innerHTML='<div class="empty">◎</div><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine tıkla veya aşağıdaki listeden seç.</p>';$('#audio-status').textContent='Bir organel seçtiğinde ses durumu görünür.';$('#transcript').textContent='Organel tanıtım metni burada görüntülenecek.';return;}
const [name,role,structure,file]=O[id];$('#status').textContent='SEÇİLDİ';$('#details').innerHTML=`<h2>${name}</h2><label>GÖREVİ</label><p>${role}</p><label>YAPISI</label><p>${structure}</p>`;$('#transcript').textContent=role+' '+structure;$('#audio-status').textContent='Ses kaydı aranıyor…';p.src='/audio/'+file;p.load();p.oncanplay=()=>{$('#audio-status').textContent='Ses kaydı hazır.';$('#play').disabled=false;$('#stop').disabled=false;};p.onerror=()=>{$('#audio-status').textContent='Ses kaydı henüz eklenmedi.';};}
function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
renderer.domElement.onpointerdown=e=>{drag=true;down=[e.clientX,e.clientY];lx=e.clientX;ly=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};renderer.domElement.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lx)*.008;rx=Math.max(-1.1,Math.min(1.1,rx+(e.clientY-ly)*.008));lx=e.clientX;ly=e.clientY;};
renderer.domElement.onpointerup=e=>{drag=false;if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));ray.setFromCamera(pointer,camera);const h=ray.intersectObjects(hits).find(x=>x.object.userData.id);if(h)select(h.object.userData.id);}down=null;};
renderer.domElement.onwheel=e=>{camera.position.z=Math.max(5,Math.min(12,camera.position.z+e.deltaY*.006));};
function animate(){requestAnimationFrame(animate);group.rotation.x+=(rx-group.rotation.x)*.08;group.rotation.y+=(ry-group.rotation.y)*.08;renderer.render(scene,camera);}animate();
document.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-cell]').forEach(x=>x.classList.toggle('active',x===b));build(b.dataset.cell);});$('#reset').onclick=()=>{rx=-.12;ry=.25;camera.position.set(0,0,8.4);};$('#play').onclick=()=>$('#player').play();$('#stop').onclick=()=>{const p=$('#player');p.pause();p.currentTime=0;};build('animal');
