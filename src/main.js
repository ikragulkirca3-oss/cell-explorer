import * as THREE from 'three';
import './style.css';

const data={
 nucleus:['Çekirdek','Hücrenin yönetim merkezidir. DNA’yı taşır ve faaliyetleri kontrol eder.','Çift katlı çekirdek zarı, porlar ve çekirdekçikten oluşur.','cekirdek.mp3',0x9875df],
 mitochondrion:['Mitokondri','Hücresel solunumla ATP üretiminde görev alır.','Çift zarlıdır; iç zarı kıvrılarak kristaları oluşturur.','mitokondri.mp3',0xe68b58],
 er:['Endoplazmik retikulum','Hücre içinde madde taşınmasına yardımcı olur.','Kanal ve keseciklerden oluşan zar sistemidir.','endoplazmik-retikulum.mp3',0x65b8ad],
 golgi:['Golgi aygıtı','Protein ve lipitleri işler, sınıflandırır ve paketler.','Üst üste dizilmiş yassı zar keseciklerinden oluşur.','golgi.mp3',0xe4b45c],
 ribosome:['Ribozom','Protein sentezinin gerçekleştiği yapıdır.','Büyük ve küçük iki alt birimden oluşur; zarlı değildir.','ribozom.mp3',0xf0dca4],
 lysosome:['Lizozom','Hücre içi sindirimde görev alır.','Sindirim enzimleri taşıyan tek zarlı keseciktir.','lizozom.mp3',0xd97886],
 vacuole:['Koful','Su, besin ve atık maddelerin depolanmasına yardımcı olur.','Tek zarlı keseciktir; bitki hücresinde genellikle büyüktür.','koful.mp3',0x75aee8],
 chloroplast:['Kloroplast','Fotosentezin gerçekleştiği organeldir.','Çift zarlıdır; klorofil, tilakoit, granum ve stroma içerir.','kloroplast.mp3',0x78bd72],
 membrane:['Hücre zarı','Hücreyi dış ortamdan ayırır ve madde alışverişini düzenler.','Fosfolipit çift tabakası ve zar proteinlerinden oluşur.','hucre-zari.mp3',0x72c8c2],
 cellwall:['Hücre duvarı','Bitki hücresine destek ve dayanıklılık sağlar.','Bitkilerde temel olarak selülozdan oluşur.','hucre-duvari.mp3',0xc5a66c]
};
const animal=['nucleus','mitochondrion','er','golgi','ribosome','lysosome','vacuole','membrane'];
const plant=['nucleus','mitochondrion','er','golgi','ribosome','vacuole','chloroplast','membrane','cellwall'];
document.querySelector('#app').innerHTML=`<header><b>✳ cell<span>explorer</span></b><small>3B HÜCRE LABORATUVARI</small></header><main><section class="intro"><small>BİYOLOJİYİ YAKINDAN KEŞFET</small><h1>Hücrenin içine<br><em>bir yolculuk.</em></h1><p>Hücreyi döndür, organelleri seç ve görevlerini keşfet.</p><nav><button class="active" data-type="animal">Hayvan hücresi</button><button data-type="plant">Bitki hücresi</button></nav><p class="hint">Döndürmek için sürükle, yakınlaştırmak için kaydır.</p></section><section class="viewer"><div class="bar">CANLI MODEL <button id="reset">Görünümü sıfırla ↺</button></div><div id="scene"></div></section><aside><small>KEŞİF PANELİ</small><div id="detail"><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine dokun.</p></div><div class="audio"><b>♫ Organeli dinle</b><p id="audio-status">Bir organel seç.</p><button id="play" disabled>▶ Dinle</button><button id="stop" disabled>Durdur</button><p id="transcript"></p><audio id="player"></audio></div></aside><section class="list"><h2>Hücrenin parçaları</h2><div id="chips"></div></section></main><footer>CELL EXPLORER <span>Keşfet · Öğren · Dinle</span></footer>`;
const host=document.querySelector('#scene'),scene=new THREE.Scene();scene.background=new THREE.Color('#111d28');
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.z=8.5;
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd9efff,0x26313b,2));const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(4,5,7);scene.add(light);
const group=new THREE.Group();scene.add(group);let meshes=[],type='animal',rx=-.12,ry=.2,drag=false,lx=0,ly=0,down=null;
const mat=(c,o=1)=>new THREE.MeshPhysicalMaterial({color:c,roughness:.42,transparent:o<1,opacity:o,clearcoat:.3});
function add(id,g,p,s=[1,1,1],o=1){const m=new THREE.Mesh(g,mat(data[id][4],o));m.position.set(...p);m.scale.set(...s);m.userData.id=id;group.add(m);meshes.push(m);}
function build(t){type=t;group.clear();meshes=[];const isPlant=t==='plant';const shell=new THREE.Mesh(new THREE.SphereGeometry(2.5,48,36),mat(isPlant?0x9b8d5d:0x6aa9a6,.16));shell.scale.set(isPlant?1.05:1.15,isPlant?1.05:.88,.7);group.add(shell);
if(isPlant)add('cellwall',new THREE.BoxGeometry(5,5,3),[0,0,0],[1,1,.7],.12);
add('membrane',new THREE.SphereGeometry(2.4,40,32),[0,0,0],[isPlant?1.04:1.13,isPlant?1.04:.88,.7],.12);
add('nucleus',new THREE.SphereGeometry(.78,32,24),[-.4,.05,.3],[1,.95,.8]);
add('mitochondrion',new THREE.CapsuleGeometry(.2,.65,8,14),[1.1,.7,.5],[1,1.3,.8]);
add('mitochondrion',new THREE.CapsuleGeometry(.18,.58,8,14),[-1.15,-.7,.4],[1,1.3,.8]);
add('er',new THREE.TorusGeometry(.75,.1,10,32,Math.PI*1.5),[-.9,.95,-.2],[1,.72,.8]);
add('golgi',new THREE.TorusGeometry(.45,.11,10,28,Math.PI*1.6),[.9,-.7,.6],[1.2,.72,.8]);
for(let i=0;i<8;i++){let a=i*2.4;add('ribosome',new THREE.SphereGeometry(.07,10,8),[Math.cos(a)*1.1,Math.sin(a),.85]);}
if(isPlant){add('chloroplast',new THREE.SphereGeometry(.33,20,16),[1.45,.25,.25],[1.2,.72,.8]);add('vacuole',new THREE.SphereGeometry(.75,24,18),[.4,-.1,-.5],[1.2,1,.7],.5);}else{add('lysosome',new THREE.SphereGeometry(.2,16,12),[1.6,-.4,.5]);add('vacuole',new THREE.SphereGeometry(.23,16,12),[.3,1.2,-.2]);}
chips();select(null);}
function chips(){let ids=type==='plant'?plant:animal;document.querySelector('#chips').innerHTML=ids.map(id=>'<button data-id="'+id+'">'+data[id][0]+'</button>').join('');document.querySelectorAll('#chips button').forEach(b=>b.onclick=()=>select(b.dataset.id));}
function select(id){const d=document.querySelector('#detail'),p=document.querySelector('#player');p.pause();p.removeAttribute('src');p.load();document.querySelector('#play').disabled=true;document.querySelector('#stop').disabled=true;
group.traverse(m=>{if(m.isMesh&&m.material.emissive)m.material.emissive.setHex(m.userData.id===id?0x4b6339:0);});
if(!id){d.innerHTML='<h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine dokun.</p>';document.querySelector('#audio-status').textContent='Bir organel seç.';document.querySelector('#transcript').textContent='';return;}
const v=data[id];d.innerHTML='<h2>'+v[0]+'</h2><small>GÖREVİ</small><p>'+v[1]+'</p><small>YAPISI</small><p>'+v[2]+'</p>';document.querySelector('#transcript').textContent=v[1]+' '+v[2];document.querySelector('#audio-status').textContent='Ses kaydı kontrol ediliyor…';p.src='/audio/'+v[3];p.load();p.oncanplay=()=>{document.querySelector('#audio-status').textContent='Ses kaydı hazır.';document.querySelector('#play').disabled=false;document.querySelector('#stop').disabled=false;};p.onerror=()=>document.querySelector('#audio-status').textContent='Ses kaydı henüz eklenmedi.';}
renderer.domElement.addEventListener('pointerdown',e=>{drag=true;down=[e.clientX,e.clientY];lx=e.clientX;ly=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(drag){ry+=(e.clientX-lx)*.008;rx=Math.max(-1,Math.min(1,rx+(e.clientY-ly)*.008));lx=e.clientX;ly=e.clientY;}});
renderer.domElement.addEventListener('pointerup',e=>{drag=false;if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6){const r=renderer.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height*2-1));const ray=new THREE.Raycaster();ray.setFromCamera(v,camera);const hit=ray.intersectObjects(meshes)[0];if(hit)select(hit.object.userData.id);}down=null;});
renderer.domElement.addEventListener('wheel',e=>camera.position.z=Math.max(5,Math.min(12,camera.position.z+e.deltaY*.006)),{passive:true});
function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
function animate(){requestAnimationFrame(animate);group.rotation.x+=(rx-group.rotation.x)*.08;group.rotation.y+=(ry-group.rotation.y)*.08;renderer.render(scene,camera);}animate();
document.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-type]').forEach(x=>x.classList.toggle('active',x===b));build(b.dataset.type);});
document.querySelector('#reset').onclick=()=>{rx=-.12;ry=.2;camera.position.set(0,0,8.5);};
document.querySelector('#play').onclick=()=>document.querySelector('#player').play();document.querySelector('#stop').onclick=()=>{let p=document.querySelector('#player');p.pause();p.currentTime=0;};
build('animal');