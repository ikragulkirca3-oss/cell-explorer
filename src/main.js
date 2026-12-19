import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

const O = {
  nucleus: ['Çekirdek', 'Hücrenin yönetim merkezidir. Hücrenin nasıl çalışacağını belirleyen bilgileri taşır ve hücredeki işleri yönetir.', 'İçinde DNA bulunur. DNA, hücrenin özellikleri ve görevleriyle ilgili bilgileri içerir. Çekirdeğin etrafı koruyucu bir zarla çevrilidir.', 'Çekirdek ses.mp3', 0x9b78df],
  mitochondrion: ['Mitokondri', 'Hücrenin enerji ihtiyacını karşılamasına yardımcı olur. Hücre, ihtiyaç duyduğu enerjiyi burada üretir.', 'İç içe kıvrılmış bir zarı vardır. Bu kıvrımlar, enerji üretiminin gerçekleştiği yüzeyi artırır.', 'mitokondri.mp3', 0xe58b55],
  er: ['Endoplazmik Retikulum', 'Hücre içinde maddelerin bir yerden başka bir yere taşınmasına yardımcı olur. Bazı bölümleri proteinlerin, bazı bölümleri yağların yapımında görev alır.', 'Hücrenin içinde uzanan kanallar ve keseciklerden oluşur. Çekirdeğin çevresinde de bulunabilir.', 'er.mp3', 0x65b8ad],
  golgi: ['Golgi Aygıtı', 'Hücrede üretilen maddeleri düzenler, paketler ve ihtiyaç duyulan yerlere gönderilmek üzere hazırlar. Bir kargo merkezi gibi çalışır.', 'Üst üste dizilmiş yassı keseciklerden oluşur.', 'golgi.mp3', 0xe6b65d],
  lysosome: ['Lizozom', 'Hücrede işe yaramayan veya parçalanması gereken maddeleri sindirir. Hücrenin temizliğine yardımcı olur.', 'İçinde maddeleri parçalayabilen özel enzimler bulunan küçük, zarla çevrili keseciklerdir.', 'lizozom.mp3', 0xd97886],
  vacuole: ['Koful', 'Su, besin ve atık maddeleri depolar. Bitki hücresinde su depolayarak hücrenin dik ve canlı kalmasına da yardımcı olur.', 'Zarla çevrili bir keseciktir. Bitki hücresinde genellikle büyük, hayvan hücresinde ise daha küçük kofullar bulunur.', 'koful.mp3', 0x75aee8],
  chloroplast: ['Kloroplast', 'Bitkilerin güneş ışığını kullanarak kendi besinlerini üretmesini sağlar. Bu olaya fotosentez denir.', 'Yeşil renk veren klorofil adlı maddeyi içerir. Çift zarla çevrilidir.', 'kloroplast.mp3', 0x78bd72],
  ribosome: ['Ribozom', 'Hücrenin ihtiyaç duyduğu proteinleri üretir. Proteinler, hücrenin yapımı ve çalışması için gereklidir.', 'Çok küçük taneciklerdir. Sitoplazmada serbest hâlde veya endoplazmik retikulumun üzerinde bulunabilir.', 'ribozom.mp3', 0xe6b65d],
  cytoplasm: ['Sitoplazma', 'Hücrenin içini doldurur. Organeller sitoplazmanın içinde bulunur ve hücredeki birçok olay burada gerçekleşir.', 'Jöleye benzeyen, büyük bölümü sudan oluşan bir sıvıdır.', 'Sitoplazma ses.mp3', 0x78b6a8],
  membrane: ['Hücre Zarı', 'Hücreyi dış ortamdan ayırır. Hangi maddelerin hücreye girip çıkacağını kontrol eder; böylece hücreyi korur.', 'Esnek ve ince bir yapıdır. Bazı maddelerin geçmesine izin verirken bazılarının geçişini engeller.', 'hucre-zari.mp3', 0x72c8c2],
  cellwall: ['Hücre Duvarı', 'Bitki hücresine şekil verir, destek olur ve onu korur. Hücrenin daha dayanıklı olmasını sağlar.', 'Hücre zarının dışında bulunur. Bitkilerde çoğunlukla selüloz adı verilen maddeden yapılmıştır.', 'hucre-duvari.mp3', 0xc5a66c],
  vesicle: ['Vezikül', 'Hücre içinde maddelerin taşınmasına yardımcı olur. Maddeleri bir yerden başka bir yere götüren küçük paketler gibi düşünülebilir.', 'İçinde madde taşıyan, zarla çevrili küçük keseciklerdir.', 'vezikul.mp3', 0x8ab6dc],
  centriole: ['Sentrozom', 'Hayvan hücresinin bölünmesine yardımcı olur. Hücre bölünürken kromozomların doğru şekilde ayrılmasında görev alır.', 'Genellikle birbirine dik duran iki küçük silindir biçimli sentriyolden oluşur.', 'sentrozom.mp3', 0xd1a0dc]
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
let useSpeechFallback = false;
let drag = false;
let down = null;
let lastX = 0;
let lastY = 0;
let rotX = -0.12;
let rotY = 0.25;
let loadToken = 0;

const MODEL_PATHS = {
  animal: 'models/animal-cell.glb',
  plant: 'models/plant-cell.glb'
};

function organelleForNode(object, type) {
  const materials = Array.isArray(object.material) ? object.material : [object.material];
  const names = materials
    .map(material => (material?.name || '').toLowerCase().replace(/[_-]+/g, ' ').trim())
    .filter(Boolean);
  const nodeName = (object.name || '').toLowerCase().replace(/[_-]+/g, ' ').trim();
  const allNames = [...names, nodeName].join(' | ');

  // Match the material labels used by the uploaded GLB models.
  if (/\b(nucleus|nucleoplasm|nucleolus)\b/.test(allNames)) return 'nucleus';
  if (/\bmitochondrion\b|\bmitochondria\b/.test(allNames)) return 'mitochondrion';
  if (/\b(endoplasmic reticulum|er)\b/.test(allNames)) return 'er';
  if (/\bgolgi\b/.test(allNames)) return 'golgi';
  if (/\blysosome\b/.test(allNames)) return 'lysosome';
  if (/\bvacuole\b/.test(allNames)) return 'vacuole';
  if (/\bchloroplast\b/.test(allNames)) return 'chloroplast';
  if (/\bribosome\b/.test(allNames)) return 'ribosome';
  if (/\b(cell membrane|plant membrane)\b/.test(allNames)) return 'membrane';
  if (/\bcell wall\b/.test(allNames)) return 'cellwall';
  if (/\bcytoplasm\b/.test(allNames)) return 'cytoplasm';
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
    ? ['nucleus', 'mitochondrion', 'vacuole', 'chloroplast', 'er', 'golgi', 'ribosome', 'cytoplasm', 'membrane', 'cellwall']
    : ['nucleus', 'mitochondrion', 'er', 'golgi', 'lysosome', 'vacuole', 'vesicle', 'centriole', 'ribosome', 'cytoplasm', 'membrane'];
}

function renderOrganelleList(type) {
  $('#list').innerHTML = availableOrganelleIds(type)
    .map(id => `<button data-id="${id}"><i style="--c:#${O[id][4].toString(16)}"></i>${O[id][0]} <span>↗</span></button>`)
    .join('');
  $('#list').querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => selectOrganelle(button.dataset.id));
  });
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
  useSpeechFallback = false;
  player.removeAttribute('src');
  player.load();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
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
  $('#details').innerHTML = `<h2>${name}</h2><label>NE İŞE YARAR?</label><p>${role}</p><label>NASIL BİR YAPISI VAR?</label><p>${structure}</p>`;
  const transcript = role + ' ' + structure;
  $('#transcript').textContent = transcript;
  $('#audio-status').textContent = 'Ses kaydı aranıyor…';
  player.src = import.meta.env.BASE_URL + 'audio/' + file;
  player.load();
  player.oncanplay = () => {
    $('#audio-status').textContent = 'Ses kaydı hazır.';
    $('#play').disabled = false;
    $('#stop').disabled = false;
  };
  player.onerror = () => {
    // If a recording has not been uploaded yet, read the organelle text aloud
    // using the browser's Turkish speech voice instead of leaving dead controls.
    useSpeechFallback = true;
    $('#audio-status').textContent = 'Kayıt henüz yüklenmemiş; tanıtım metni seslendirilebilir.';
    $('#play').disabled = !('speechSynthesis' in window);
    $('#stop').disabled = !('speechSynthesis' in window);
  };
}

function addPlantERAndGolgi(root) {
  // Build thin, curved membranes in the same local space as the nucleus.
  // The source model is a cutaway; its visible face is the positive Z side.
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3();
  root.traverse(o => {
    if (o.isMesh && o.userData.organelleId === 'nucleus') {
      bounds.union(new THREE.Box3().setFromObject(o));
    }
  });
  if (bounds.isEmpty()) return;
  const n = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());
  const cell = new THREE.Box3().setFromObject(root);
  const r = size.x * 0.5;
  // The cutaway face is in front of the nucleus. Place the new
  // structures at that face, at the same depth as the visible organelles.
  const surfaceMeshes = [];
  root.traverse(o => {
    if (o.isMesh && o.userData.organelleId === 'cytoplasm') surfaceMeshes.push(o);
  });
  const surfaceRay = new THREE.Raycaster();
  function surfaceZ(x, y) {
    surfaceRay.set(new THREE.Vector3(x, y, cell.max.z + 1), new THREE.Vector3(0, 0, -1));
    const hit = surfaceRay.intersectObjects(surfaceMeshes, false)[0];
    return hit ? hit.point.z : cell.max.z * 0.85;
  }
  const z = surfaceZ(n.x + size.x * 0.55, n.y) + size.x * 0.025;
  const er = new THREE.MeshStandardMaterial({color: 0x70bdb0, roughness: 0.65});
  const golgi = new THREE.MeshStandardMaterial({color: 0xe6ad57, roughness: 0.58});
  function membrane(points, width, thickness, material, id) {
    const curve = new THREE.CatmullRomCurve3(points);
    const vertices = [], indices = [];
    const steps = 36, sides = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, p = curve.getPoint(t), tangent = curve.getTangent(t);
      const side = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize();
      const taper = 0.35 + 0.65 * Math.sin(Math.PI * t);
      for (let k = 0; k < sides; k++) {
        const angle = k * Math.PI * 2 / sides;
        const v = p.clone().addScaledVector(side, Math.cos(angle) * width * taper);
        v.z += Math.sin(angle) * thickness * taper;
        vertices.push(v.x, v.y, v.z);
      }
    }
    for (let i = 0; i < steps; i++) for (let k = 0; k < sides; k++) {
      const a = i * sides + k, b = i * sides + (k + 1) % sides;
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material.clone());
    mesh.material.side = THREE.DoubleSide;
    mesh.userData.organelleId = id;
    mesh.userData.originalMaterials = mesh.material.clone();
    modelGroup.add(mesh); pickMeshes.push(mesh);
  }
  // Short folded sheets hug the lower/right surface of the nucleus.
  // Their placement is constrained to the cell interior, not the outer wall.
  for (let j = 0; j < 3; j++) {
    const points = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, angle = -1.55 + t * 1.65;
      const rad = r * (1.02 + j * 0.17 + 0.035 * Math.sin(t * 4 * Math.PI));
      points.push(new THREE.Vector3(n.x + Math.cos(angle) * rad,
        n.y + Math.sin(angle) * rad, surfaceZ(n.x + Math.cos(angle) * rad, n.y + Math.sin(angle) * rad) + r * (0.04 + j * 0.025)));
    }
    membrane(points, r * 0.075, r * 0.025, er, 'er');
  }
  // Golgi: four compact, curved flattened sacs beside the ER.
  // Keep them on the camera-facing cutaway plane so they remain visible
  // and can be selected reliably.
  const margin = r * 0.42;
  // Place the Golgi immediately beside the upper/right end of the ER,
  // rather than isolated near the outer edge of the cell.
  const gx = THREE.MathUtils.clamp(n.x + r * 1.22, cell.min.x + margin, cell.max.x - margin);
  const gy = THREE.MathUtils.clamp(n.y + r * 0.16, cell.min.y + margin, cell.max.y - margin);
  const frontZ = surfaceZ(gx, gy) + r * 0.105;
  for (let j = 0; j < 4; j++) {
    const y = gy - j * r * 0.095;
    const w = r * (0.43 - Math.abs(j - 1.5) * 0.035);
    const points = [
      new THREE.Vector3(gx - w, y, frontZ),
      new THREE.Vector3(gx - w * 0.55, y + r * 0.07, frontZ + r * 0.008),
      new THREE.Vector3(gx + w * 0.35, y + r * 0.07, frontZ + r * 0.008),
      new THREE.Vector3(gx + w, y - r * 0.015, frontZ)
    ];
    const curve = new THREE.CatmullRomCurve3(points);
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 28, r * 0.055, 10, false),
      golgi.clone()
    );
    mesh.userData.organelleId = 'golgi';
    mesh.userData.originalMaterials = mesh.material.clone();
    mesh.renderOrder = 30;
    modelGroup.add(mesh);
    pickMeshes.push(mesh);
  }
}

function addAnimalVacuole(root) {
  // Hayvan hücresine küçük, zarla çevrili bir koful ekle.
  // Konumu modelin kendi sınırlarından hesaplanır; mevcut organeller taşınmaz.
  const bounds = new THREE.Box3().setFromObject(root);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const largest = Math.max(size.x, size.y, size.z) || 1;

  const geometry = new THREE.SphereGeometry(1, 24, 18);
  const material = new THREE.MeshStandardMaterial({
    color: 0x75aee8,
    roughness: 0.32,
    metalness: 0.02,
    transparent: true,
    opacity: 0.88
  });
  const vacuole = new THREE.Mesh(geometry, material);
  vacuole.scale.set(size.x * 0.075, size.y * 0.065, size.z * 0.075);
  vacuole.position.set(
    center.x + size.x * 0.27,
    center.y - size.y * 0.19,
    center.z + size.z * 0.08
  );
  vacuole.userData.organelleId = 'vacuole';
  vacuole.userData.originalMaterials = material.clone();
  root.add(vacuole);
  pickMeshes.push(vacuole);
}

function addRibosomePickTargets(root) {
  const sources = [];
  root.traverse(object => {
    if (object.isMesh && object.userData.organelleId === 'ribosome') sources.push(object);
  });

  for (const source of sources) {
    const position = source.geometry.attributes.position;
    if (!position) continue;
    const index = source.geometry.index;
    const count = position.count;
    const parent = Array.from({length: count}, (_, i) => i);
    const find = x => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };
    const union = (a, b) => {
      const ra = find(a), rb = find(b);
      if (ra !== rb) parent[rb] = ra;
    };
    const vertexKey = new Map();
    const keyAt = i => {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
      return [x.toFixed(5), y.toFixed(5), z.toFixed(5)].join(',');
    };
    if (!index) {
      for (let i = 0; i < count; i++) {
        const key = keyAt(i);
        if (vertexKey.has(key)) union(i, vertexKey.get(key));
        else vertexKey.set(key, i);
      }
    }
    const triCount = index ? index.count : count;
    for (let i = 0; i + 2 < triCount; i += 3) {
      const a = index ? index.getX(i) : i;
      const b = index ? index.getX(i + 1) : i + 1;
      const c = index ? index.getX(i + 2) : i + 2;
      union(a, b); union(b, c);
    }
    const components = new Map();
    for (let i = 0; i < count; i++) {
      const rootId = find(i);
      if (!components.has(rootId)) components.set(rootId, []);
      components.get(rootId).push(i);
    }

    for (const vertices of components.values()) {
      if (vertices.length < 8) continue;
      const center = new THREE.Vector3();
      for (const i of vertices) center.add(new THREE.Vector3(position.getX(i), position.getY(i), position.getZ(i)));
      center.divideScalar(vertices.length);
      let radius = 0;
      for (const i of vertices) {
        radius = Math.max(radius, center.distanceTo(new THREE.Vector3(position.getX(i), position.getY(i), position.getZ(i))));
      }
      const targetRadius = Math.max(radius * 1.65, 0.009);
      const target = new THREE.Mesh(
        new THREE.SphereGeometry(targetRadius, 12, 10),
        source.material.clone()
      );
      target.position.copy(center);
      target.userData.organelleId = 'ribosome';
      target.userData.originalMaterials = target.material.clone();
      source.add(target);
      pickMeshes.push(target);
    }
  }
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
      const id = organelleForNode(object, type);
      if (!id) return;
      object.userData.organelleId = id;
      // Keep the outer plant layers translucent so the interior stays visible.
      if (type === 'plant' && (id === 'cellwall' || id === 'membrane' || id === 'cytoplasm')) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        const adjusted = materials.map(material => {
          const m = material.clone();
          m.transparent = true;
          m.opacity = id === 'cellwall' ? 0.28 : id === 'membrane' ? 0.16 : 0.08;
          m.depthWrite = false;
          m.side = THREE.DoubleSide;
          return m;
        });
        object.material = Array.isArray(object.material) ? adjusted : adjusted[0];
        object.renderOrder = id === 'cellwall' ? 3 : 2;
      }
      object.userData.originalMaterials = Array.isArray(object.material)
        ? object.material.map(material => material.clone())
        : object.material.clone();
      pickMeshes.push(object);
    });
    if (type === 'animal') addAnimalVacuole(root);
    addRibosomePickTargets(root);
    setModelScaleAndCenter(root);
    modelGroup.add(root);
    if (type === 'plant') {
      // Build in unrotated model coordinates, not camera/world coordinates.
      const rotation = modelGroup.rotation.clone();
      modelGroup.rotation.set(0, 0, 0);
      modelGroup.updateMatrixWorld(true);
      addPlantERAndGolgi(root);
      modelGroup.rotation.copy(rotation);
      modelGroup.updateMatrixWorld(true);
    }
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
$('#play').addEventListener('click', () => {
  if (useSpeechFallback && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance($('#transcript').textContent);
    utterance.lang = 'tr-TR';
    window.speechSynthesis.speak(utterance);
    return;
  }
  $('#player').play();
});
$('#stop').addEventListener('click', () => {
  const player = $('#player');
  player.pause();
  player.currentTime = 0;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
});

loadCellModel('animal');
