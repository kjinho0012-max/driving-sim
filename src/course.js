// 바닥과 도로를 만드는 파일.

import * as THREE from 'three';
import { ROAD } from './config.js';

const BEHIND_START = 50; // 출발 지점 뒤쪽으로 이어지는 도로 길이

// 바닥에 납작하게 놓인 직사각형을 만든다.
function flatStrip(width, length, color, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width, length),
    new THREE.MeshStandardMaterial({ color }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}

export function createCourse() {
  const group = new THREE.Group();
  const centerZ = BEHIND_START - ROAD.length / 2;
  const roadWidth = ROAD.laneWidth * 2;

  // 높이를 조금씩 다르게 해야 겹친 면이 깜빡거리지 않는다.
  group.add(flatStrip(3000, 3000, 0x6fa35a, 0, 0, centerZ));
  group.add(flatStrip(roadWidth + 1, ROAD.length, 0x4a4d52, 0, 0.02, centerZ));

  // 노란 중앙선과 흰 바깥선
  group.add(flatStrip(ROAD.lineWidth, ROAD.length, 0xf2c230, 0, 0.04, centerZ));
  for (const side of [-1, 1]) {
    group.add(flatStrip(ROAD.lineWidth, ROAD.length, 0xffffff, (side * roadWidth) / 2, 0.04, centerZ));
  }

  group.add(createRoadsidePosts(roadWidth / 2 + 1.5));
  return group;
}

// 빈 도로에서도 속도가 느껴지도록 길가에 일정한 간격으로 기둥을 세운다.
function createRoadsidePosts(distanceFromCenter) {
  const perSide = Math.floor(ROAD.length / ROAD.postSpacing);
  const posts = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.15, 1, 0.15),
    new THREE.MeshStandardMaterial({ color: 0xf4f4f4 }),
    perSide * 2,
  );
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < perSide; i++) {
    const z = BEHIND_START - i * ROAD.postSpacing;
    posts.setMatrixAt(i * 2, matrix.makeTranslation(-distanceFromCenter, 0.5, z));
    posts.setMatrixAt(i * 2 + 1, matrix.makeTranslation(distanceFromCenter, 0.5, z));
  }
  return posts;
}
