// The plain dark floor, the light and the two cameras.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export const CAMS = { close: { from: [3.05, 1.02, 2.0], to: [0, 1.08, .26], fov: 43 }, high: { from: [3.5, 5.6, 3.6], to: [0, .80, .22], fov: 26 }, clip: { from: [3.05, 1.02, 2.0], to: [.1, 1.13, .15], fov: 46 } };

export function makeView(canvas, figure) {
  const r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
  const s = new T.Scene(); s.background = new T.Color(0x0d0e11); s.fog = new T.Fog(0x0d0e11, 5, 15); const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .42;
  const key = new T.DirectionalLight(0xfff0dd, 3.1); key.position.set(2.4, 4.6, 3.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -2.2, near: .5, far: 12 }); key.shadow.normalBias = .018; key.shadow.bias = -.0004; key.shadow.radius = 3; s.add(key, key.target);
  const rim = new T.DirectionalLight(0x9fc0ff, 2.4); rim.position.set(-3, 3.2, -3.4); s.add(rim);
  const floor = new T.Mesh(new T.CircleGeometry(30, 64).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: 0x1d1e22, roughness: .92, metalness: 0, envMapIntensity: .3 })); floor.receiveShadow = true; s.add(floor, figure.group);
  const cam = new T.PerspectiveCamera(34, 16 / 9, .1, 40);
  function size(w, h, ratio = 1) { r.setPixelRatio(ratio); r.setSize(w, h, false); cam.aspect = w / h; }
  function draw(which) { const c = CAMS[which]; cam.position.set(...c.from); const wide = Math.max(1, 1.32 / cam.aspect); cam.fov = 2 * Math.atan(Math.tan(c.fov * Math.PI / 360) * wide) * 180 / Math.PI; cam.lookAt(...c.to); cam.updateProjectionMatrix(); r.render(s, cam); }
  return { r, s, cam, size, draw };
}
