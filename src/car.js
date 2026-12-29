// 자동차의 움직임을 계산하는 파일. 화면에 그리는 일은 carModel.js가 맡는다.

import { CAR, START } from './config.js';

const toMetersPerSecond = (kmh) => kmh / 3.6;
const FIFTY = toMetersPerSecond(50);

const ACCELERATION = FIFTY / CAR.secondsTo50Kmh;
const BRAKING = FIFTY / CAR.secondsToStopFrom50Kmh;
const COASTING = FIFTY / CAR.secondsToCoastFrom50Kmh;
const MAX_STEER = (CAR.maxSteerDegrees * Math.PI) / 180;

// value를 target 쪽으로 최대 step만큼만 옮긴다.
function moveToward(value, target, step) {
  if (value < target) return Math.min(value + step, target);
  return Math.max(value - step, target);
}

export function createCar() {
  return {
    x: START.x,
    z: START.z,
    heading: 0, // 차가 바라보는 방향(라디안). 0이면 -z 방향, 커지면 왼쪽으로 돈다
    speed: 0, // 빠르기(m/s). 항상 0 이상이고 방향은 gear가 정한다
    gear: 1, // 1은 전진, -1은 후진
    wheel: 0, // 핸들 위치. -1(오른쪽 끝) ~ 1(왼쪽 끝)
    steerAngle: 0, // 앞바퀴가 실제로 꺾인 각도(라디안)
  };
}

// 정지 상태에서만 전진과 후진을 바꾼다.
export function toggleGear(car) {
  if (car.speed === 0) car.gear *= -1;
}

export function updateCar(car, input, seconds) {
  updateSpeed(car, input, seconds);
  updateSteering(car, input, seconds);
  moveCar(car, seconds);
}

function updateSpeed(car, input, seconds) {
  const maxSpeed = toMetersPerSecond(car.gear === 1 ? CAR.maxSpeedKmh : CAR.maxReverseSpeedKmh);

  if (input.brake) {
    car.speed = moveToward(car.speed, 0, BRAKING * seconds);
  } else if (input.accelerate) {
    car.speed = moveToward(car.speed, maxSpeed, ACCELERATION * seconds);
  } else {
    car.speed = moveToward(car.speed, 0, COASTING * seconds);
  }
}

function updateSteering(car, input, seconds) {
  const turnTime = input.steer === 0 ? CAR.secondsToCenterSteer : CAR.secondsToFullSteer;
  car.wheel = moveToward(car.wheel, input.steer, seconds / turnTime);

  // 빠를수록 앞바퀴가 꺾일 수 있는 각도가 작아진다.
  const limitAtSpeed = Math.atan2(CAR.wheelBase * CAR.maxSideAcceleration, car.speed ** 2);
  car.steerAngle = car.wheel * Math.min(MAX_STEER, limitAtSpeed);
}

// 실제 차처럼 뒷바퀴는 똑바로 굴러가고 앞바퀴가 방향을 바꾼다.
function moveCar(car, seconds) {
  const distance = car.speed * car.gear * seconds;
  const half = CAR.wheelBase / 2;

  let rearX = car.x + Math.sin(car.heading) * half;
  let rearZ = car.z + Math.cos(car.heading) * half;

  rearX -= Math.sin(car.heading) * distance;
  rearZ -= Math.cos(car.heading) * distance;

  // 움직인 거리가 0이면 방향도 바뀌지 않는다.
  car.heading += (distance / CAR.wheelBase) * Math.tan(car.steerAngle);

  car.x = rearX - Math.sin(car.heading) * half;
  car.z = rearZ - Math.cos(car.heading) * half;
}
