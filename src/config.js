// 게임의 모든 수치를 모아 둔 파일. 느낌을 바꾸고 싶으면 여기 숫자만 고치면 된다.
// 길이 단위는 미터(m), 시간 단위는 초, 속도 단위는 km/h.

export const CAR = {
  maxSpeedKmh: 80, // 전진 최고 속도
  maxReverseSpeedKmh: 10, // 후진 최고 속도
  secondsTo50Kmh: 6, // 0→50km/h 가속에 걸리는 시간
  secondsToStopFrom50Kmh: 3, // 50→0km/h 제동에 걸리는 시간
  secondsToCoastFrom50Kmh: 15, // 키에서 손을 뗐을 때 50→0km/h까지 걸리는 시간

  maxSteerDegrees: 35, // 느릴 때 앞바퀴가 꺾이는 최대 각도
  maxSideAcceleration: 4, // 옆으로 쏠리는 힘의 한계(m/s²). 작을수록 빠를 때 핸들이 덜 꺾인다
  secondsToFullSteer: 0.6, // 핸들을 끝까지 돌리는 시간
  secondsToCenterSteer: 0.35, // 핸들이 가운데로 돌아오는 시간

  wheelBase: 2.6, // 앞바퀴와 뒷바퀴 사이 거리
  width: 1.8,
  length: 4.2,
};

export const ROAD = {
  laneWidth: 3.5,
  length: 1000,
  lineWidth: 0.15,
  postSpacing: 20, // 길가 기둥 간격
};

export const START = {
  x: ROAD.laneWidth / 2, // 우측통행이므로 오른쪽 차로 가운데
  z: 0,
};

// 운전석 시점. 위치는 차의 가운데 바닥을 기준으로 한다.
export const COCKPIT = {
  fieldOfView: 60, // 위아래로 보이는 범위(도). 클수록 넓게 보이고 더 빠르게 느껴진다
  eyeX: -0.4, // 운전석은 왼쪽이므로 음수
  eyeHeight: 1.22,
  eyeZ: 0.1,
  lookDownDegrees: 3, // 시선을 아래로 살짝 내리는 각도
  steeringWheelTurnDegrees: 150, // 화면 속 핸들이 한쪽으로 돌아가는 최대 각도
};

export const MAX_FRAME_SECONDS = 0.05; // 화면이 잠깐 멈춰도 차가 순간이동하지 않게 막는 값
