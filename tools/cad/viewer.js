import {
  Color, DirectionalLight, EdgesGeometry, HemisphereLight, LineBasicMaterial,
  LineSegments, Mesh, MeshStandardMaterial, OrthographicCamera, Scene,
  Spherical, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';

const loader = new STLLoader();

async function preparePart(source) {
  const geometry = await loader.loadAsync(source);
  geometry.center();
  geometry.computeBoundingSphere();
  const scale = 1 / geometry.boundingSphere.radius;
  geometry.scale(scale, scale, scale);
  const part = new Mesh(geometry, new MeshStandardMaterial({
    color: 0xbac8e4, roughness: 0.42, metalness: 0.15,
  }));
  const edges = new LineSegments(new EdgesGeometry(geometry, 32),
    new LineBasicMaterial({color: 0x16243c, transparent: true, opacity: 0.42}));
  part.add(edges);
  return part;
}

export function createViewer(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new Scene();
  scene.background = new Color(0x0c1020);
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  camera.position.z = 5;
  scene.add(camera);
  const light = (color, intensity, x, y, z) => {
    const lamp = new DirectionalLight(color, intensity);
    lamp.position.set(x, y, z);
    camera.add(lamp);
  };
  light(0xfff7e8, 2.5, -3, 5, 4);
  light(0x90b8ff, 1.4, 4, -2, 2);
  light(0xb1d9ff, 3, 1, 3, -3);
  scene.add(new HemisphereLight(0xe0ecff, 0x8794ba, 1.15));

  const controls = new OrbitControls(camera, canvas);
  controls.maxTargetRadius = 1;
  controls.rotateSpeed = 0.65;
  controls.minZoom = 0.55;
  controls.maxZoom = 5;
  const draw = () => renderer.render(scene, camera);
  controls.addEventListener('change', draw);
  new ResizeObserver(([entry]) => {
    const {width, height} = entry.contentRect;
    if (!width || !height) return;
    const halfWidth = 1.12 * width / height;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = 1.12;
    camera.bottom = -1.12;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }).observe(canvas);

  function zoom(factor) {
    camera.zoom = Math.max(controls.minZoom, Math.min(controls.maxZoom, camera.zoom * factor));
    camera.updateProjectionMatrix();
    controls.update();
    draw();
  }

  const reset = () => {
    controls.reset();
    draw();
  };
  canvas.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const step = Math.PI / 12;
    const direction = new Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    switch (event.key) {
      case 'ArrowLeft': direction.theta += step; break;
      case 'ArrowRight': direction.theta -= step; break;
      case 'ArrowUp': direction.phi += step; break;
      case 'ArrowDown': direction.phi -= step; break;
      case '+': case '=': zoom(1.25); break;
      case '-': zoom(0.8); break;
      case 'Home': case '0': reset(); break;
      default: return;
    }
    event.preventDefault();
    if (event.key.startsWith('Arrow')) {
      camera.position.setFromSpherical(direction.makeSafe()).add(controls.target);
      controls.update();
    }
  });

  // Reuse one scene and keep both small models ready after the first switch.
  const parts = new Map();
  let current;
  async function show(source, tilt, roll) {
    if (!parts.has(source)) parts.set(source, await preparePart(source));
    const part = parts.get(source);
    if (current) scene.remove(current);
    current = part;
    part.rotation.set(tilt, 0, roll);
    scene.add(part);
    reset();
  }
  return {show, zoom, reset};
}
