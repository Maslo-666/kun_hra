export const shift = {
  x: 0,
  y: 0,
};

export function moveCameraToHorse(horse, shift) {
  const dx = -horse.x + 200 - shift.x;
  const dy = -horse.y + 300 - shift.y;
  shift.x += dx / 10;
  // shift.y += dy / 100;
}
