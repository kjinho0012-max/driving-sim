// 화면 위에 겹쳐 보이는 글자(속도, 전진/후진)를 맡는 파일.

export function createHud() {
  const speedText = document.querySelector('#speed');
  const gearText = document.querySelector('#gear');

  return {
    update(car) {
      const kmh = Math.round(car.speed * 3.6);
      // 아주 천천히 움직일 때 0으로 보이면 멈춘 것으로 착각하므로 최소 1을 표시한다.
      speedText.textContent = car.speed > 0 ? Math.max(kmh, 1) : 0;

      const isReverse = car.gear === -1;
      gearText.textContent = isReverse ? '후진' : '전진';
      gearText.classList.toggle('reverse', isReverse);
    },
  };
}
