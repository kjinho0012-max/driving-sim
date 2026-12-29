// 키보드 입력을 읽는 파일.

const DRIVING_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];

export function createInput({ onToggleGear }) {
  const pressed = new Set();

  window.addEventListener('keydown', (event) => {
    if (DRIVING_KEYS.includes(event.code)) {
      event.preventDefault(); // 방향키로 웹페이지가 스크롤되는 것을 막는다
      pressed.add(event.code);
    }
    // event.code는 키보드의 위치를 뜻해서 한글 입력 상태에서도 R키를 알아본다.
    // Ctrl+R(새로고침)은 전진/후진 전환으로 처리하지 않는다.
    if (event.code === 'KeyR' && !event.repeat && !event.ctrlKey && !event.metaKey) {
      onToggleGear();
    }
  });

  window.addEventListener('keyup', (event) => pressed.delete(event.code));

  // 다른 창으로 넘어가면 키가 계속 눌린 것으로 남지 않게 모두 지운다.
  window.addEventListener('blur', () => pressed.clear());

  return {
    read() {
      return {
        accelerate: pressed.has('ArrowUp'),
        brake: pressed.has('ArrowDown'),
        // 왼쪽은 1, 오른쪽은 -1, 둘 다 누르거나 안 누르면 0
        steer: Number(pressed.has('ArrowLeft')) - Number(pressed.has('ArrowRight')),
      };
    },
  };
}
