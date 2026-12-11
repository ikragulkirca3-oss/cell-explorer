import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

const O = {
  nucleus: ['Çekirdek', 'Hücrenin yönetim merkezidir. DNA’yı taşır ve hücresel faaliyetleri kontrol eder.', 'Çift katlı çekirdek zarı, porlar, kromatin ve çekirdekçikten oluşur.', 'cekirdek.mp3', 0x9b78df],
  nucleolus: ['Çekirdekçik', 'Ribozom yapımında görev alan rRNA’nın üretildiği bölgedir.', 'Çekirdek içinde bulunan, zarla çevrili olmayan yoğun bölgedir.', 'cekirdekcik.mp3', 0xd9a7f2],
  mitochondrion: ['Mitokondri', 'Hücresel solunumla ATP üretiminde görev alır.', 'Çift zarlıdır; iç zarı krista adı verilen kıvrımları oluşturur.', 'mitokondri.mp3', 0xe58b55],
  er: ['Endoplazmik Retikulum', 'Hücre içinde madde taşınmasında görev alır. Granüllü ER proteinlerle, granülsüz ER lipitlerle ilişkilidir.', 'Hücre içinde uzanan kanal ve keseciklerden oluşan zar sistemidir.', 'endoplazmik-retikulum.mp3', 0x65b8ad],
  golgi: ['Golgi Aygıtı', 'Protein ve lipitleri işler, sınıflandırır ve paketler.', 'Üst üste dizilmiş yassı zar keseciklerinden oluşur.', 'golgi.mp3', 0xe6b65d],
  lysosome: ['Lizozom', 'Hücre içi sindirimde görev alır.', 'Sindirim enzimleri taşıyan tek zarlı keseciktir.', 'lizozom.mp3', 0xd97886],
  vacuole: ['Koful', 'Su, besin ve atık maddelerin depolanmasına yardımcı olur.', 'Tek zarlı keseciktir. Bitki hücresinde genellikle büyük merkezi koful bulunur.', 'koful.mp3', 0x75aee8],
  chloroplast: ['Kloroplast', 'Fotosentezin gerçekleştiği organeldir.', 'Çift zarlıdır; tilakoit, granum ve stroma yapıları bulunur.', 'kloroplast.mp3', 0x78bd72],
  ribosome: ['Ribozom', 'Protein sentezinin gerçekleştiği yapıdır.', 'Zarla çevrili değildir; büyük ve küçük alt birimlerden oluşur.', 'ribozom.mp3', 0xe6b65d],
  cytoplasm: ['Sitoplazma', 'Organellerin bulunduğu, hücre içini dolduran ve birçok yaşamsal tepkimenin gerçekleştiği bölgedir.', 'Büyük oranda sudan oluşan jel benzeri hücre içi ortamdır.', 'sitoplazma.mp3', 0x78b6a8],
  vesicle: ['Taşıma Keseciği', 'Hücre içinde maddelerin taşınmasına yardımcı olur.', 'Hücre zarıyla çevrili küçük keseciklerdir.', 'koful.mp3', 0xe6b65d],
  membrane: ['Hücre Zarı', 'Hücreyi dış ortamdan ayırır ve madde alışverişini düzenler.', 'Fosfolipit çift tabakası ve zar proteinlerinden oluşur.', 'hucre-zari.mp3', 0x72c8c2],
  cellwall: ['Hücre Duvarı', 'Bitki hücresine destek ve dayanıklılık sağlar.', 'Bitkilerde temel olarak selülozdan oluşan, hücre zarının dışındaki yapıdır.', 'hucre-duvari.mp3', 0xc5a66c]
};

const $ = s => document.querySelector(s);
$('#app').innerHTML = `<header><div class="brand">✳ cell<span>explorer</span></div><small>● 3B HÜCRE LABORATUVARI</small></header><main>
<section class="intro"><div class="eyebrow">BİYOLOJİYİ YAKINDAN KEŞFET</div><h1>Hücrenin içine<br><em>bir yolculuk.</em></h1><p>Hücreyi döndür, organelleri seç ve görevlerini keşfet.</p><div class="switch"><button class="active" data-cell="animal">Hayvan hücresi</button><button data-cell="plant">Bitki hücresi</button></div><p class="hint">Modeli sürükleyerek döndür, kaydırarak yakınlaştır. Bir organeli seçerek incele.</p></section>
<section class="viewer"><div class="bar">CANLI MODEL <span>360° ETKİLEŞİMLİ GÖRÜNÜM</span></div><div id="scene"><div class="model-loading">3B hücre modeli yükleniyor…</div></div><div class="bar bottom">● Organelleri seçebilirsin <button id="reset">Görünümü sıfırla ↺</button></div></section>
<aside class="detail"><div class="bar">KEŞİF PANELİ <span id="status">SEÇİM BEKLENİYOR</span></div><div id="details"><div class="empty">◎</div><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine tıkla veya aşağıdaki listeden seç.</p></div><div class="audio"><b>♫ &nbsp; Organeli dinle</b><small id="audio-status">Bir organel seçtiğinde ses durumu görünür.</small><audio id="player" preload="none"></audio><div><button id="play" disabled>▶ Dinle</button><button id="stop" disabled>Durdur</button></div><p id="transcript">Organel tanıtım metni burada görüntülenecek.</p></div></aside>
<section class="orgs"><div class="eyebrow">YAKINDAN TANI</div><h2>Hücrenin parçaları</h2><div id="list"></div></section></main><footer>CELL EXPLORER <span>KEŞFET · ÖĞREN · DİNLE</span></footer>`;

const host = $('#scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#101e29');
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
camera.position.set(0, 0, 7.8);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd8efff, 0x26333c, 2.15));
const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
keyLight.position.set(4, 5, 7);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x69cfc0, 22, 12);
rimLight.position.set(-4, 1, 3);
scene.add(rimLight);
const fillLight = new THREE.PointLight(0x7b8eea, 12, 10);
fillLight.position.set(2, -4, -2);
scene.add(fillLight);

const modelGroup = new THREE.Group();
scene.add(modelGroup);
const loader = new GLTFLoader();
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pickMeshes = [];
let currentType = 'animal';
let activeId = null;
let drag = false;
let down = null;
let lastX = 0;
let lastY = 0;
let rotX = -0.12;
let rotY = 0.25;
let loadToken = 0;

const MODEL_PATHS = {
  animal: 'models/animal-cell-cutaway-model.glb',
  plant: 'models/plant-cell-cutaway-model.glb'
};

function organelleForNode(name, type) {
  const n = (name || '').toLowerCase().replaceAll('_', ' ');
  if (n.includes('nucleolus') || n.includes('çekirdekçik')) return 'nucleolus';
  if (n.includes('nucleus') || n.includes('çekirdek')) return 'nucleus';
  if (n.includes('mitochond')) return 'mitochondrion';
  if (n.includes('endoplasmic reticulum')) return 'er';
  if (n.includes('golgi')) return 'golgi';
  if (n.includes('lysosome')) return 'lysosome';
  if (n.includes('vacuole')) return 'vacuole';
  if (n.includes('vesicle')) return 'vesicle';
  if (n.includes('chloroplast')) return 'chloroplast';
  if (n.includes('cell membrane')) return 'membrane';
  if (n.includes('cell wall')) return 'cellwall';
  if (n.includes('cytoplasm')) return 'cytoplasm';
  return null;
}

function setModelScaleAndCenter(root) {
  // Scale first, then center: the previous order could leave the model offset.
  const boundsBeforeScale = new THREE.Box3().setFromObject(root);
  const size = boundsBeforeScale.getSize(new THREE.Vector3());
  const largest = Math.max(size.x, size.y, size.z) || 1;
  root.scale.setScalar(4.25 / largest);
  root.updateMatrixWorld(true);
  const scaledBounds = new THREE.Box3().setFromObject(root);
  root.position.sub(scaledBounds.getCenter(new THREE.Vector3()));
  root.updateMatrixWorld(true);
}

function availableOrganelleIds(type) {
  return type === 'plant'
    ? ['nucleus', 'nucleolus', 'mitochondrion', 'er', 'golgi', 'vacuole', 'chloroplast', 'ribosome', 'cytoplasm', 'membrane', 'cellwall']
    : ['nucleus', 'nucleolus', 'mitochondrion', 'er', 'golgi', 'lysosome', 'vesicle', 'ribosome', 'cytoplasm', 'membrane'];
}

function renderOrganelleList(type) {
  $('#list').innerHTML = availableOrganelleIds(type)
    .map(id => `<button data-id="${id}"><i style="--c:#${O[id][4].toString(16)}"></i>${O[id][0]} <span>↗</span></button>`)
    .join('');
  $('#list').querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => selectOrganelle(button.dataset.id));
  });
}

function addSupplementaryOrganelles(root, type) {
  const addSphere = (id, position, radius, color) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 14, 10),
      new THREE.MeshStandardMaterial({ color, roughness: 0.58 })
    );
    mesh.position.set(...position);
    mesh.name = 'Added ' + O[id][0];
    mesh.userData.organelleId = id;
    mesh.userData.originalMaterials = mesh.material.clone();
    root.add(mesh);
    pickMeshes.push(mesh);
  };

  // Small, visible ribosome beads distributed through the cytoplasm.
  const animalDots = [[-.052,.079,.006],[-.044,.096,.018],[-.031,.052,.038],[-.012,.112,-.025],[.012,.047,.041],[.039,.073,.025],[.054,.091,-.012],[.015,.105,.039],[-.052,.061,-.018],[.045,.111,.018],[-.024,.094,-.046],[.061,.058,.008]];
  const plantDots = [[-.052,.025,.018],[-.045,.078,-.02],[-.018,.02,-.025],[.062,.027,-.012],[.063,.078,.024],[-.056,.069,.025],[.025,.02,.03],[-.005,.081,.025],[.067,.057,-.025],[-.046,.03,-.03],[.018,.078,-.025],[.057,.035,.03],[-.018,.078,.032],[.035,.026,-.03]];
  (type === 'plant' ? plantDots : animalDots).forEach((p,i) => addSphere('ribosome', p, 0.0022, i % 2 ? 0xd7a45e : 0xf0c978));

  if (type === 'plant') {
    // An inner, translucent cell membrane, inside the cell wall.
    const membrane = new THREE.Mesh(
      new THREE.BoxGeometry(0.142, 0.073, 0.082),
      new THREE.MeshPhysicalMaterial({ color: 0x65cdb8, roughness: 0.35, transparent: true, opacity: 0.10, side: THREE.DoubleSide, depthWrite: false })
    );
    membrane.position.set(0, 0.05, 0);
    membrane.name = 'Added Cell membrane';
    membrane.userData.organelleId = 'membrane';
    membrane.userData.originalMaterials = membrane.material.clone();
    root.add(membrane);
    pickMeshes.push(membrane);

    // Plant-cell ER and Golgi were absent from the downloaded model.
    const erMaterial = new THREE.MeshStandardMaterial({ color: 0x4eaaa5, roughness: 0.48 });
    const paths = [
      [[-.026,.064,.022],[-.018,.071,.025],[-.006,.071,.022],[.006,.065,.02],[.012,.057,.018]],
      [[-.03,.05,.02],[-.022,.043,.022],[-.01,.041,.024],[.002,.046,.023],[.01,.052,.02]],
      [[-.025,.075,.012],[-.015,.08,.009],[-.003,.078,.012],[.008,.073,.014]]
    ];
    paths.forEach((points,i) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.0017, 7, false), erMaterial.clone());
      tube.name = 'Added Endoplasmic reticulum ' + i;
      tube.userData.organelleId = 'er';
      tube.userData.originalMaterials = tube.material.clone();
      root.add(tube);
      pickMeshes.push(tube);
    });
    const golgiMaterial = new THREE.MeshStandardMaterial({ color: 0xe3ad58, roughness: 0.48 });
    for (let i=0;i<4;i++) {
      const sac = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), golgiMaterial.clone());
      sac.scale.set(0.0115 - i*0.0008, 0.0018, 0.0065 - i*0.00035);
      sac.position.set(0.041 + Math.sin(i*0.45)*0.0018, 0.022 + i*0.0035, 0.018);
      sac.name = 'Added Golgi sac ' + i;
      sac.userData.organelleId = 'golgi';
      sac.userData.originalMaterials = sac.material.clone();
      root.add(sac);
      pickMeshes.push(sac);
    }
  }
}

function clearSelectionAppearance() {
  modelGroup.traverse(object => {
    if (!object.isMesh || !object.userData.originalMaterials) return;
    object.material = Array.isArray(object.userData.originalMaterials)
      ? object.userData.originalMaterials.map(material => material.clone())
      : object.userData.originalMaterials.clone();
  });
}

function applySelectionAppearance(id) {
  clearSelectionAppearance();
  if (!id) return;
  modelGroup.traverse(object => {
    if (!object.isMesh || object.userData.organelleId !== id) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach(material => {
      if (material && 'emissive' in material) {
        material.emissive.setHex(O[id][4]);
        material.emissiveIntensity = 0.48;
      }
    });
  });
}

function selectOrganelle(id) {
  const player = $('#player');
  player.pause();
  player.removeAttribute('src');
  player.load();
  $('#play').disabled = true;
  $('#stop').disabled = true;
  activeId = id;
  applySelectionAppearance(id);
  $('#list').querySelectorAll('button').forEach(button => {
    button.classList.toggle('selected', button.dataset.id === id);
  });

  if (!id || !O[id]) {
    activeId = null;
    $('#status').textContent = 'SEÇİM BEKLENİYOR';
    $('#details').innerHTML = '<div class="empty">◎</div><h2>Bir organel seç</h2><p>Modelin üzerindeki yapılardan birine tıkla veya aşağıdaki listeden seç.</p>';
    $('#audio-status').textContent = 'Bir organel seçtiğinde ses durumu görünür.';
    $('#transcript').textContent = 'Organel tanıtım metni burada görüntülenecek.';
    return;
  }

  const [name, role, structure, file] = O[id];
  $('#status').textContent = 'SEÇİLDİ';
  $('#details').innerHTML = `<h2>${name}</h2><label>GÖREVİ</label><p>${role}</p><label>YAPISI</label><p>${structure}</p>`;
  $('#transcript').textContent = role + ' ' + structure;
  $('#audio-status').textContent = 'Ses kaydı aranıyor…';
  player.src = import.meta.env.BASE_URL + 'audio/' + file;
  player.load();
  player.oncanplay = () => {
    $('#audio-status').textContent = 'Ses kaydı hazır.';
    $('#play').disabled = false;
    $('#stop').disabled = false;
  };
  player.onerror = () => {
    $('#audio-status').textContent = 'Ses kaydı henüz eklenmedi.';
  };
}

function showModelError(message) {
  const notice = document.createElement('div');
  notice.className = 'model-loading';
  notice.textContent = message;
  host.appendChild(notice);
}

function loadCellModel(type) {
  currentType = type;
  activeId = null;
  const token = ++loadToken;
  modelGroup.clear();
  pickMeshes = [];
  selectOrganelle(null);
  renderOrganelleList(type);
  const oldNotice = host.querySelector('.model-loading');
  if (oldNotice) oldNotice.remove();
  const notice = document.createElement('div');
  notice.className = 'model-loading';
  notice.textContent = '3B hücre modeli yükleniyor…';
  host.appendChild(notice);

  const url = import.meta.env.BASE_URL + MODEL_PATHS[type];
  loader.load(url, gltf => {
    if (token !== loadToken) return;
    notice.remove();
    const root = gltf.scene;
    root.traverse(object => {
      if (!object.isMesh) return;
      const id = organelleForNode(object.name, type);
      if (!id) return;
      object.userData.organelleId = id;
      object.userData.originalMaterials = Array.isArray(object.material)
        ? object.material.map(material => material.clone())
        : object.material.clone();
      pickMeshes.push(object);
    });
    addSupplementaryOrganelles(root, type);
    setModelScaleAndCenter(root);
    modelGroup.add(root);
    $('#status').textContent = 'MODEL HAZIR';
    if (pickMeshes.length === 0) {
      showModelError('Model açıldı ancak seçilebilir organel bulunamadı.');
    }
  }, undefined, error => {
    if (token !== loadToken) return;
    notice.textContent = 'Model yüklenemedi. Sayfayı yenileyip tekrar deneyebilirsin.';
    console.error('GLB model loading failed:', error);
  });
}

function resize() {
  const width = host.clientWidth;
  const height = host.clientHeight;
  if (!width || !height) return;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(host);
resize();

renderer.domElement.addEventListener('pointerdown', event => {
  drag = true;
  down = [event.clientX, event.clientY];
  lastX = event.clientX;
  lastY = event.clientY;
  renderer.domElement.setPointerCapture(event.pointerId);
});
renderer.domElement.addEventListener('pointermove', event => {
  if (!drag) return;
  rotY += (event.clientX - lastX) * 0.008;
  rotX = Math.max(-1.1, Math.min(1.1, rotX + (event.clientY - lastY) * 0.008));
  lastX = event.clientX;
  lastY = event.clientY;
});
renderer.domElement.addEventListener('pointerup', event => {
  drag = false;
  if (down && Math.hypot(event.clientX - down[0], event.clientY - down[1]) < 6) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -((event.clientY - rect.top) / rect.height * 2 - 1));
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pickMeshes, true);
    const hit = hits.find(h => h.object.userData.organelleId && !['membrane','cellwall','cytoplasm'].includes(h.object.userData.organelleId)) || hits[0];
    if (hit?.object.userData.organelleId) selectOrganelle(hit.object.userData.organelleId);
  }
  down = null;
});
renderer.domElement.addEventListener('pointercancel', () => {
  drag = false;
  down = null;
});
renderer.domElement.addEventListener('wheel', event => {
  camera.position.z = Math.max(5.3, Math.min(11, camera.position.z + event.deltaY * 0.006));
}, { passive: true });

function animate() {
  requestAnimationFrame(animate);
  modelGroup.rotation.x += (rotX - modelGroup.rotation.x) * 0.08;
  modelGroup.rotation.y += (rotY - modelGroup.rotation.y) * 0.08;
  renderer.render(scene, camera);
}
animate();

document.querySelectorAll('[data-cell]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-cell]').forEach(item => item.classList.toggle('active', item === button));
    camera.position.set(0, 0, 7.8);
    rotX = -0.12;
    rotY = 0.25;
    loadCellModel(button.dataset.cell);
  });
});
$('#reset').addEventListener('click', () => {
  rotX = -0.12;
  rotY = 0.25;
  camera.position.set(0, 0, 7.8);
});
$('#play').addEventListener('click', () => $('#player').play());
$('#stop').addEventListener('click', () => {
  const player = $('#player');
  player.pause();
  player.currentTime = 0;
});

loadCellModel('animal');
