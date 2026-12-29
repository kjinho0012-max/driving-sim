// 운전석에서 보이는 것(보닛, 대시보드, 핸들, 앞유리 기둥)과 1인칭 카메라를 만드는 파일.

import * as THREE from 'three';
import { CAR, COCKPIT } from './config.js';

const toRadians = (degrees) => (degrees * Math.PI) / 180;

function box(width, height, length, material, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, length), material);
  mesh.position.set(x, y, z);
  return mesh;
}

// 두 점을 잇는 막대. 앞유리 양옆의 비스듬한 기둥에 쓴다.
function bar(from, to, thickness, material) {
  const length = from.distanceTo(to);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(thickness, thickness, length), material);
  mesh.position.copy(from).add(to).multiplyScalar(0.5);
  mesh.lookAt(to);
  return mesh;
}

function createSteeringWheel(material) {
  const wheel = new THREE.Group();
  const radius = 0.18;
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(radius, 0.016, 12, 40), material));
  wheel.add(box(radius * 2, 0.035, 0.02, material, 0, 0, 0)); // 가로 살
  wheel.add(box(0.035, radius, 0.02, material, 0, -radius / 2, 0)); // 아래쪽 살
  wheel.add(box(0.12, 0.09, 0.03, material, 0, 0, 0)); // 가운데
  return wheel;
}

export function createCockpit() {
  const group = new THREE.Group();

  const paint = new THREE.MeshStandardMaterial({ color: 0x2f6fde });
  const interior = new THREE.MeshStandardMaterial({ color: 0x2b2e33 });
  const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x0d0e10 });

  // 차의 앞쪽은 -z 방향
  const windshieldZ = -1;
  const front = -CAR.length / 2;
  const hoodLength = windshieldZ - front;
  group.add(box(CAR.width, 0.5, hoodLength, paint, 0, 0.7, front + hoodLength / 2));
  group.add(box(CAR.width, 0.5, 0.5, interior, 0, 0.73, windshieldZ + 0.25));

  for (const side of [-1, 1]) {
    const x = side * (CAR.width / 2 - 0.05);
    const bottom = new THREE.Vector3(x, 0.95, windshieldZ);
    const top = new THREE.Vector3(x, 1.55, -0.3);
    group.add(bar(bottom, top, 0.04, interior));
  }

  // 핸들은 윗부분이 앞으로 기울어진 받침 위에서 돌아간다.
  const wheelMount = new THREE.Group();
  wheelMount.position.set(COCKPIT.eyeX, 0.94, -0.38);
  wheelMount.rotation.x = -0.4;
  const steeringWheel = createSteeringWheel(wheelMaterial);
  wheelMount.add(steeringWheel);
  group.add(wheelMount);

  // 카메라를 차 안에 붙여 두면 차와 함께 움직이고 회전한다.
  const camera = new THREE.PerspectiveCamera(COCKPIT.fieldOfView, 1, 0.2, 800);
  camera.position.set(COCKPIT.eyeX, COCKPIT.eyeHeight, COCKPIT.eyeZ);
  camera.rotation.x = -toRadians(COCKPIT.lookDownDegrees);
  group.add(camera);

  return {
    group,
    camera,
    // 계산된 자동차 상태를 화면 속 모형에 옮긴다.
    update(car) {
      group.position.set(car.x, 0, car.z);
      group.rotation.y = car.heading;
      steeringWheel.rotation.z = car.wheel * toRadians(COCKPIT.steeringWheelTurnDegrees);
    },
  };
}
