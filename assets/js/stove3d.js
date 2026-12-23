// Parázsló – 3D cserépkályha a Műhely felvonáshoz
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function webglOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
if (webglOK()) {
  const a = document.querySelector('[data-stove="a"]'), b = document.querySelector('[data-stove="b"]');
  if (a) window.__b3 = init(a, false);
  if (b) window.__f3 = init(b, true);
  document.documentElement.classList.add('has3d');
}

function init(host, FIRE) {
  const T = 0.25, W = 4 * T, D = 3 * T, Y0 = 0.14, ROWS = 7, TOP = Y0 + ROWS * T;
  const wrap = document.createElement('div'); wrap.className = 'st3d';
  host.appendChild(wrap); host.classList.add('is3d');
  const label = document.createElement('div'); label.className = 'st3d-lbl'; label.setAttribute('aria-hidden', 'true'); wrap.appendChild(label);
  const hint = document.createElement('div'); hint.className = 'st3d-hint'; hint.setAttribute('aria-hidden', 'true'); hint.textContent = FIRE ? 'Húzd el a forgatáshoz' : 'Koppints · húzd el a forgatáshoz'; wrap.appendChild(hint);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  const target = new THREE.Vector3(0, 0.95, 0), tgtGoal = target.clone();
  let az = 0.62, azGoal = 0.62, el = 0.2, rad = 5.4, radGoal = 5.4;

  // fények
  scene.add(new THREE.HemisphereLight(0xfff1df, 0x1a1410, 0.35));
  const key = new THREE.DirectionalLight(0xffe6c8, 2.1); key.position.set(2.6, 4.2, 3.2); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -1.6; key.shadow.camera.right = 1.6; key.shadow.camera.top = 2.6; key.shadow.camera.bottom = -0.4; key.shadow.bias = -0.0004; key.shadow.radius = 4;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb6c8, 0.9); rim.position.set(-3, 2.2, -2.5); scene.add(rim);
  const fireLight = new THREE.PointLight(0xff8a3a, 0, 3, 2); fireLight.position.set(0, 0.36, 0.5); scene.add(fireLight);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.38 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // anyagok
  const glaze = new THREE.MeshPhysicalMaterial({ color: 0x2f5246, roughness: 0.24, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, sheen: 0.2 });
  const glazeDark = glaze.clone(); glazeDark.color.set(0x24403a);
  const stone = new THREE.MeshStandardMaterial({ color: 0x2b2622, roughness: 0.82 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x2a2421, roughness: 0.42, metalness: 0.85 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0b0908, roughness: 0.05, metalness: 0, clearcoat: 1, transparent: true, opacity: FIRE ? 0.38 : 0.92, emissive: 0xff7a2a, emissiveIntensity: 0 });
  const brickTex = makeBrickTexture(); brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
  const brick = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.9, color: 0xffffff });
  const brickDark = new THREE.MeshStandardMaterial({ color: 0x241a14, roughness: 1 });
  const flueMat = new THREE.MeshStandardMaterial({ color: 0x5a3a22, emissive: 0xff8a3a, emissiveIntensity: 0.9, roughness: 0.6 });

  const root = new THREE.Group(); scene.add(root);

  // lábazat
  const base = new THREE.Group(); root.add(base);
  const plinth = mesh(new RoundedBoxGeometry(W + 0.12, Y0, D + 0.12, 3, 0.015), stone); plinth.position.y = Y0 / 2; base.add(plinth);

  // samott mag: hátfal, oldalfalak, tűztér, füstjárat – a front nyitva, hogy belelássunk
  const core = new THREE.Group(); root.add(core);
  const cw = W - 0.08, cd = D - 0.08, cH = ROWS * T;
  const seg = [[0, 0.46], [0.46, 1.06], [1.06, cH]]; // három lépésben nő
  const coreSegs = seg.map(([a, b]) => {
    const g = new THREE.Group(); g.position.y = Y0 + a; const h = b - a;
    const back = mesh(new THREE.BoxGeometry(cw, h, 0.08), brick); back.position.set(0, h / 2, -cd / 2 + 0.04); g.add(back);
    const left = mesh(new THREE.BoxGeometry(0.08, h, cd), brick); left.position.set(-cw / 2 + 0.04, h / 2, 0); g.add(left);
    const right = left.clone(); right.position.x = cw / 2 - 0.04; g.add(right);
    const inner = mesh(new THREE.BoxGeometry(cw - 0.16, h, 0.02), brickDark); inner.position.set(0, h / 2, -cd / 2 + 0.09); g.add(inner);
    core.add(g); return g;
  });
  // tűztér padló és boltozat
  const fbFloor = mesh(new THREE.BoxGeometry(cw - 0.16, 0.04, cd - 0.1), brick); fbFloor.position.set(0, 0.02, 0); coreSegs[0].add(fbFloor);
  const fbTop = mesh(new THREE.BoxGeometry(cw - 0.16, 0.05, cd - 0.1), brick); fbTop.position.set(0, 0.44, 0); coreSegs[0].add(fbTop);
  // füstjárat: kanyargó cső a mag belsejében
  const pts = []; const xs = [0, 0.26, -0.26, 0.26, -0.26, 0.26, -0.1, 0];
  for (let i = 0; i < xs.length; i++) pts.push(new THREE.Vector3(xs[i], Y0 + 0.47 + i * (cH - 0.55) / (xs.length - 1), -0.05));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
  const flueGeo = new THREE.TubeGeometry(curve, 160, 0.035, 12, false);
  const flue = mesh(flueGeo, flueMat, false); core.add(flue);
  flueGeo.setDrawRange(0, 0);
  const flueIdx = flueGeo.index.count;

  // csempék
  const frameGeo = new RoundedBoxGeometry(T - 0.006, T - 0.006, 0.05, 3, 0.012);
  const pillowGeo = new RoundedBoxGeometry(T * 0.68, T * 0.68, 0.04, 4, 0.018);
  const slots = []; // {row, pos, quat}
  const faces = [
    { n: 4, axis: 'x', z: D / 2, rot: 0 }, { n: 4, axis: 'x', z: -D / 2, rot: Math.PI },
    { n: 3, axis: 'z', x: W / 2, rot: Math.PI / 2 }, { n: 3, axis: 'z', x: -W / 2, rot: -Math.PI / 2 }];
  for (let r = 0; r < ROWS; r++) {
    faces.forEach((f, fi) => {
      for (let c = 0; c < f.n; c++) {
        if (fi === 0 && r < 2 && (c === 1 || c === 2)) continue; // ajtó helye
        const off = (c - (f.n - 1) / 2) * T, y = Y0 + T / 2 + r * T;
        const p = f.axis === 'x' ? new THREE.Vector3(off * (fi === 1 ? -1 : 1), y, f.z) : new THREE.Vector3(f.x, y, off * (fi === 3 ? 1 : -1));
        slots.push({ row: r, pos: p, rot: f.rot });
      }
    });
  }
  const N = slots.length;
  const frames = new THREE.InstancedMesh(frameGeo, glaze, N), pillows = new THREE.InstancedMesh(pillowGeo, glaze, N);
  [frames, pillows].forEach(m => { m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); root.add(m); });
  const tmp = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < N; i++) { col.setHSL(0.45 + (Math.random() - 0.5) * 0.02, 0.27 + Math.random() * 0.06, 0.24 + Math.random() * 0.05); frames.setColorAt(i, col); pillows.setColorAt(i, col.clone().offsetHSL(0, 0, 0.02)); }
  const tileState = new Float32Array(N); // 0..1 megjelenés
  function writeTile(i) {
    const s = slots[i], k = tileState[i], e = 1 - Math.pow(1 - k, 3);
    const out = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), s.rot);
    tmp.rotation.set(0, s.rot, 0);
    tmp.position.copy(s.pos).addScaledVector(out, 0.025 + (1 - e) * 0.5); tmp.position.y += (1 - e) * 0.35;
    const sc = Math.max(0.0001, k < 0.001 ? 0 : 0.6 + 0.4 * e); tmp.scale.set(sc, sc, sc); tmp.updateMatrix(); frames.setMatrixAt(i, tmp.matrix);
    tmp.position.addScaledVector(out, 0.035); tmp.updateMatrix(); pillows.setMatrixAt(i, tmp.matrix);
  }
  for (let i = 0; i < N; i++) writeTile(i);

  // ajtó
  const door = new THREE.Group(); root.add(door);
  const dFrame = mesh(new RoundedBoxGeometry(2 * T, 2 * T, 0.06, 2, 0.01), iron); dFrame.position.set(0, Y0 + T, D / 2 + 0.02); door.add(dFrame);
  const dWin = mesh(new THREE.BoxGeometry(2 * T - 0.12, 2 * T - 0.18, 0.02), glass); dWin.position.set(0, Y0 + T + 0.03, D / 2 + 0.055); door.add(dWin);
  const handle = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12), iron); handle.position.set(0.2, Y0 + T, D / 2 + 0.08); door.add(handle);
  const ash = mesh(new THREE.BoxGeometry(0.22, 0.03, 0.02), iron); ash.position.set(0, Y0 + 0.05, D / 2 + 0.055); door.add(ash);

  // fa és láng a tűztérben
  const logMat = new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.9, emissive: 0xff5a1a, emissiveIntensity: 0 });
  const logs = new THREE.Group(); root.add(logs);
  [[-0.02, 0.2, 0.9], [0.03, 0.26, -0.7], [0, 0.32, 0.2]].forEach(([x, y, r]) => { const l = mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.4, 10), logMat); l.rotation.z = Math.PI / 2; l.rotation.y = r * 0.3; l.position.set(x, y, 0.12); logs.add(l); });
  logs.visible = false;
  const flameTex = makeFlameTexture();
  const flames = [];
  for (let k = 0; k < 4; k++) {
    const m = new THREE.MeshBasicMaterial({ map: flameTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.3), m); f.position.set(-0.12 + k * 0.08, 0.4, 0.16 + (k % 2) * 0.03); f.userData.ph = Math.random() * 6; root.add(f); flames.push(f);
  }
  const fstate = { flame: 0, heat: 0, core: 0, smoky: 0 };

  // párkány
  const crown = new THREE.Group(); root.add(crown);
  const c1 = mesh(new RoundedBoxGeometry(W + 0.04, 0.05, D + 0.04, 2, 0.01), glazeDark); c1.position.y = TOP + 0.025; crown.add(c1);
  const c2 = mesh(new RoundedBoxGeometry(W + 0.14, 0.08, D + 0.14, 3, 0.02), glaze); c2.position.y = TOP + 0.09; crown.add(c2);
  const c3 = mesh(new RoundedBoxGeometry(W + 0.08, 0.04, D + 0.08, 2, 0.01), glazeDark); c3.position.y = TOP + 0.15; crown.add(c3);

  // tervrajz: szaggatott körvonal az induláshoz
  const bpMat = new THREE.LineDashedMaterial({ color: 0xf2a65a, dashSize: 0.04, gapSize: 0.035, transparent: true, opacity: 0.8 });
  const bp = new THREE.Group(); root.add(bp);
  [[W + 0.12, Y0, D + 0.12, Y0 / 2], [W, ROWS * T, D, Y0 + ROWS * T / 2], [W + 0.14, 0.17, D + 0.14, TOP + 0.085]].forEach(([w, h, d, y]) => {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), bpMat); l.position.y = y; l.computeLineDistances(); bp.add(l);
  });
  for (let r = 1; r < ROWS; r++) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(W, 0.0001)), bpMat); }
  function mesh(g, m, shadow = true) { const x = new THREE.Mesh(g, m); x.castShadow = shadow; x.receiveShadow = true; return x; }

  // állapot és animációk
  const v0 = FIRE ? 1 : 0;
  const st = { base: v0, seg: [v0, v0, v0], flue: v0, door: v0, crown: v0 };
  const goal = { base: v0, seg: [v0, v0, v0], flue: v0, door: v0, crown: v0 };
  const rowGoal = new Array(ROWS).fill(v0), rowStart = new Array(ROWS).fill(-1e9);
  if (FIRE) { tileState.fill(1); for (let i = 0; i < N; i++) writeTile(i); }
  let xray = 0, xrayGoal = 0;
  function apply() {
    base.visible = st.base > 0.001; base.position.y = -0.2 * (1 - ease(st.base)); base.scale.setScalar(0.9 + 0.1 * ease(st.base));
    coreSegs.forEach((g, i) => { const k = ease(st.seg[i]); g.visible = k > 0.001; g.scale.set(1, Math.max(0.001, k), 1); });
    flueGeo.setDrawRange(0, Math.floor(flueIdx * st.flue / 6) * 6);
    door.visible = st.door > 0.001; door.position.z = 0.6 * (1 - ease(st.door));
    crown.visible = st.crown > 0.001; crown.position.y = 0.5 * (1 - ease(st.crown));
    bpMat.opacity = 0.8 * (1 - ease(st.base * 0.5 + st.seg[2] * 0.5)); bp.visible = bpMat.opacity > 0.01;
    const op = 1 - xray * 0.85;
    [glaze, glazeDark].forEach(m => { m.transparent = op < 0.999; m.opacity = op; m.depthWrite = op > 0.9; });
  }
  const ease = k => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);
  function approach(cur, g, dt, speed) { return cur + (g - cur) * Math.min(1, dt * speed); }

  // lépések (a home.js szólítja meg)
  const FOCUS = [0.2, 0.4, 0.8, 1.3, 0.35, 0.5, 0.4, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
  const LBL = ['Lábazat', 'Tűztér · samott', 'Füstjárat', 'Füstjárat', '1. sor csempe', '2. sor csempe', 'Öntöttvas ajtó', '3. sor', '4. sor', '5. sor', '6. sor', '7. sor', 'Párkány'];
  const ANCHOR = [[0.55, 0.07, 0.45], [0, 0.35, 0.3], [0.2, 0.9, 0.1], [-0.2, 1.6, 0.1], [0.5, 0.26, 0.38], [0.5, 0.51, 0.38], [0, 0.4, 0.42], [0.5, 0.76, 0.38], [0.5, 1.01, 0.38], [0.5, 1.26, 0.38], [0.5, 1.51, 0.38], [0.5, 1.76, 0.38], [0.6, 2.0, 0.45]];
  let lblIdx = -1, lblT = 0;
  function step(i) {
    if (i === 0) goal.base = 1;
    if (i === 1) goal.seg[0] = 1;
    if (i === 2) { goal.seg[1] = 1; goal.flue = 0.5; }
    if (i === 3) { goal.seg[2] = 1; goal.flue = 1; }
    if (i === 4) startRow(0); if (i === 5) startRow(1);
    if (i === 6) goal.door = 1;
    if (i >= 7 && i <= 11) startRow(i - 5);
    if (i === 12) goal.crown = 1;
    tgtGoal.y = Math.min(1.1, Math.max(0.5, FOCUS[i] * 0.6 + 0.25));
    radGoal = i < 2 ? 4.2 : 5.2;
    if (i === 12) { radGoal = 5.5; tgtGoal.y = 1.0; }
    lblIdx = i; lblT = performance.now();
    hint.classList.add('gone');
  }
  function startRow(r) { rowGoal[r] = 1; rowStart[r] = performance.now(); }
  function reset() {
    goal.base = 0; goal.seg = [0, 0, 0]; goal.flue = 0; goal.door = 0; goal.crown = 0;
    Object.assign(st, { base: 0, seg: [0, 0, 0], flue: 0, door: 0, crown: 0 });
    rowGoal.fill(0); tileState.fill(0); for (let i = 0; i < N; i++) writeTile(i); frames.instanceMatrix.needsUpdate = pillows.instanceMatrix.needsUpdate = true;
    tgtGoal.y = 0.95; radGoal = 5.4; xrayGoal = 0; lblIdx = -1; label.classList.remove('on'); hint.classList.remove('gone');
  }
  function setXray(on) { xrayGoal = on ? 1 : 0; }

  // forgatás húzással, koppintás építéshez
  let drag = null, dragged = false;
  wrap.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, az: azGoal }; dragged = false; });
  window.addEventListener('pointermove', e => {
    if (!drag) return; const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) { dragged = true; azGoal = drag.az - dx * 0.008; }
  });
  window.addEventListener('pointerup', () => { drag = null; });
  wrap.addEventListener('touchmove', e => { if (dragged) e.preventDefault(); }, { passive: false });

  const api = { step, reset, setXray, consumeDrag: () => { const d = dragged; dragged = false; return d; },
    fire(o) { Object.assign(fstate, o); logs.visible = !!o.loaded; logMat.color.set(o.wet ? 0x4a3a2c : 0x6b4a2e); } };

  // méret és rajzolás
  function size() { const w = wrap.clientWidth, h = wrap.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(wrap); size();
  let visible = true;
  new IntersectionObserver(en => { visible = en[0].isIntersecting; if (visible) loop(performance.now()); }, { rootMargin: '100px' }).observe(wrap);
  let last = performance.now(), running = false;
  const v = new THREE.Vector3();
  function loop(now) {
    if (running) return; running = true;
    const tick = t => {
      if (!visible) { running = false; return; }
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      const sp = reduce ? 1000 : 5;
      st.base = approach(st.base, goal.base, dt, sp);
      for (let i = 0; i < 3; i++) st.seg[i] = approach(st.seg[i], goal.seg[i], dt, sp * 0.8);
      st.flue = approach(st.flue, goal.flue, dt, sp * 0.5);
      st.door = approach(st.door, goal.door, dt, sp); st.crown = approach(st.crown, goal.crown, dt, sp);
      xray = approach(xray, xrayGoal, dt, 6);
      let dirty = false;
      for (let i = 0; i < N; i++) {
        const r = slots[i].row; if (!rowGoal[r] && tileState[i] === 0) continue;
        const delay = (i % 14) * 0.035, el2 = (t - rowStart[r]) / 1000 - delay;
        const g = rowGoal[r] ? Math.min(1, Math.max(0, el2 / 0.45)) : 0;
        if (reduce && rowGoal[r]) tileState[i] = 1; else if (Math.abs(tileState[i] - g) > 0.0005) tileState[i] = g;
        writeTile(i); dirty = true;
      }
      if (dirty) { frames.instanceMatrix.needsUpdate = true; pillows.instanceMatrix.needsUpdate = true; }
      apply();
      if (FIRE) {
        const fl = fstate.flame, flick = 0.85 + 0.15 * Math.sin(t / 90) * Math.sin(t / 137);
        flames.forEach(f => { f.material.opacity = Math.min(1, fl * 1.1); const s2 = (0.6 + fl * 0.6) * (0.9 + 0.2 * Math.sin(t / 110 + f.userData.ph)); f.scale.set(1, s2, 1); f.position.y = 0.3 + 0.15 * s2 * 0.5; });
        fireLight.intensity = fl * 2.2 * flick + fstate.core * 0.3; glass.emissiveIntensity = fl * 0.35 * flick;
        logMat.emissiveIntensity = Math.max(fl * 0.4, fstate.core * 0.25);
        flueMat.emissiveIntensity = 0.15 + fl * 1.4; flueMat.color.setRGB(0.35 + fl * 0.3, 0.23, 0.13);
        brick.emissive.setRGB(1, 0.35, 0.1); brick.emissiveIntensity = fstate.core * 0.45;
        glaze.emissive.setRGB(0.9, 0.35, 0.1); glaze.emissiveIntensity = fstate.heat * 0.07; glazeDark.emissive.copy(glaze.emissive); glazeDark.emissiveIntensity = glaze.emissiveIntensity;
      } else flueMat.emissiveIntensity = 0.7 + 0.35 * Math.sin(t / 380);
      if (!drag && !reduce) azGoal += Math.sin(t / 4000) * 0.0006;
      az = approach(az, azGoal, dt, 6); rad = approach(rad, radGoal, dt, 2.5); target.lerp(tgtGoal, Math.min(1, dt * 2.5));
      camera.position.set(target.x + rad * Math.sin(az) * Math.cos(el), target.y + rad * Math.sin(el) + 0.25, target.z + rad * Math.cos(az) * Math.cos(el));
      camera.lookAt(target);
      renderer.render(scene, camera);
      // felirat a 3D pont fölött
      if (lblIdx >= 0) {
        const a = ANCHOR[lblIdx]; v.set(a[0], a[1], a[2]).project(camera);
        const x = (v.x * 0.5 + 0.5) * wrap.clientWidth, y = (-v.y * 0.5 + 0.5) * wrap.clientHeight;
        label.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; label.textContent = LBL[lblIdx];
        label.classList.toggle('on', t - lblT < 2600);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  loop(performance.now());
  if (FIRE) { lblIdx = -1; }
  return api;
}

function makeFlameTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 100, 2, 32, 80, 60);
  g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.25, 'rgba(255,170,70,.95)'); g.addColorStop(0.6, 'rgba(230,80,20,.55)'); g.addColorStop(1, 'rgba(120,10,0,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(60, 50, 62, 90, 32, 126); x.bezierCurveTo(2, 90, 4, 50, 32, 4); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeBrickTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#8a6646'; x.fillRect(0, 0, 512, 512);
  const bw = 128, bh = 48;
  for (let r = 0; r < 512 / bh + 1; r++) for (let k = -1; k < 512 / bw + 1; k++) {
    const ox = (r % 2) * bw / 2, l = 52 + Math.random() * 14;
    x.fillStyle = `hsl(${26 + Math.random() * 8}, ${32 + Math.random() * 10}%, ${l}%)`;
    x.fillRect(k * bw + ox + 3, r * bh + 3, bw - 6, bh - 6);
    for (let n = 0; n < 40; n++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`; x.fillRect(k * bw + ox + 3 + Math.random() * (bw - 8), r * bh + 3 + Math.random() * (bh - 8), 2, 2); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(1.5, 2.5); t.anisotropy = 4; return t;
}
