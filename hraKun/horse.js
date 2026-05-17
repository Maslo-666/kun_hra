import { ANIM } from "./anim.js";
import { drawCollisionBox } from "./collision.js";
import { zzfx } from "https://esm.sh/zzfx";

const GROUND = 300;
const GRAVITY = 1;
const HAMSTER_SPEED = 5;

export const horse = {
  x: 200,
  y: 300,
  dx: 0,
  dy: 0,
  direction: 1,
  collision: [15, -10, 72, 33],
};

export function hurt(horse) {
  if (horse.invincible) {
    return false;
  }
  horse.invincible = Date.now();

  hurtSound();
  return true;
}

export function drawHorse(ctx, horse, gameInfo, shift, image) {
  if (horse.invincible) {
    if (Math.random() < 0.5) {
      return;
    }
  }

  const state = horse.dx ? "RUN" : "IDLE";
  const direction = horse.direction > 0 ? "RIGHT" : "LEFT";

  const animation = ANIM.HAMSTER[state][direction];
  const frame = Math.floor((Date.now() / 100) % animation.length);
  const shake = gameInfo.gameOver ? 100 - 50 : 0;

  drawCollisionBox(ctx, horse, shift);

  ctx.drawImage(
    image,
    0 + animation[frame] * 512,
    0,
    512,
    512,
    horse.x + shake * Math.random() + shift.x,
    horse.y - 55 + shake * Math.random() + shift.y,
    100,
    100
  );
}

export function handleHorse(horse, keys) {
  let dx = 0;
  if (keys.ArrowLeft || keys.KeyA) {
    dx--;
  }
  if (keys.ArrowRight || keys.KeyD) {
    dx++;
  }
  if (dx) {
    horse.direction = dx;
  }
  horse.dx = dx * HAMSTER_SPEED;
  horse.y += horse.dy;
  horse.x += horse.dx;
  horse.dy += GRAVITY;
  if (horse.y > GROUND) {
    horse.y = GROUND;
    horse.dy = 0;
    horse.grounded = true;
  }

  if (horse.invincible) {
    if (Date.now() - horse.invincible > 3000) {
      delete horse.invincible;
    }
  }
}

export function jump(horse) {
  horse.dy = -20;
  horse.grounded = false;
}

function hurtSound() {
  zzfx(
    ...[
      4.7,
      ,
      71,
      0.01,
      0.08,
      0.13,
      ,
      2.7,
      ,
      45,
      ,
      ,
      ,
      0.3,
      ,
      ,
      ,
      0.51,
      0.01,
      ,
      402,
    ]
  ); // Jump 985
}
