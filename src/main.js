// 게임의 시작점. 다른 파일들을 연결하고 매 순간 화면을 다시 그린다.

import * as THREE from 'three';
import { MAX_FRAME_SECONDS } from './config.js';
import { createCar, toggleGear, updateCar } from './car.js';
import { createCockpit } from './cockpit.js';
import { createCourse } from './course.js';
import { createHud } from './hud.js';
import { createInput } from './input.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.append(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9d3ee);
scene.fog = new THREE.Fog(0xa9d3ee, 150, 600);

scene.add(new THREE.HemisphereLight(0xffffff, 0x6b7a5a, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(30, 60, 20);
scene.add(sun);

const car = createCar();
const cockpit = createCockpit();
const hud = createHud();
const input = createInput({ onToggleGear: () => toggleGear(car) });

scene.add(createCourse(), cockpit.group);

function fitToWindow() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  cockpit.camera.aspect = window.innerWidth / window.innerHeight;
  cockpit.camera.updateProjectionMatrix();
}
window.addEventListener('resize', fitToWindow);
fitToWindow();

let previousTime = null;
renderer.setAnimationLoop((time) => {
  const elapsed = previousTime === null ? 0 : (time - previousTime) / 1000;
  const seconds = Math.min(elapsed, MAX_FRAME_SECONDS);
  previousTime = time;

  updateCar(car, input.read(), seconds);
  cockpit.update(car);
  hud.update(car);
  renderer.render(scene, cockpit.camera);
});
