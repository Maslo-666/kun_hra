import { ANIM } from "./anim.js";
import { drawCollisionBox } from "./collision.js";
import { hurt } from "./horse.js";
import { log } from "./log.js";
import { zzfx } from "https://esm.sh/zzfx";

const GROUND = 300;
const GRAVITY = 0.5;
const FROG_SPEED = 4;

export const shrews = [
  {
    x: 0,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
  {
    x: -200,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
  {
    x: -400,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
  {
    x: -600,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
  {
    x: -800,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
  {
    x: -1000,
    y: 300,
    dx: 0,
    dy: 0,
    direction: -1,
    collision: [25, -25, 50, 50],
  },
];

export function drawShrew(ctx, shrew, shift, image) {
  drawCollisionBox(ctx, shrew, shift);

  const direction = shrew.direction > 0 ? "RIGHT" : "LEFT";
  const state = shrew.ko ? "KO" : shrew.grounded ? "IDLE" : "JUMP";

  const animation = ANIM.FROG[state][direction];
  const frame = Math.floor((Date.now() / 100) % animation.length);
  ctx.drawImage(
    image,
    animation[frame] * 512,
    0,
    512,
    512,
    shrew.x + shift.x + 25,
    shrew.y + shift.y - 25,
    50,
    50
  );
}

export function collideShrew(horse, shrew, push) {
  if (shrew.ko) {
    return false;
  }
  if (Math.abs(push.yPush) < Math.abs(push.xPush)) {
    if (push.yPush < 0) {
      horse.dy = -10;
      koShrew(shrew);
      return false;
    }
  }

  log.push = push;
  return hurt(horse);
}

function koShrew(shrew) {
  shrew.ko = true;
  koShrewSound();
}

export function handleShrew(shrew) {
  const dx = shrew.direction;
  if (shrew.lastJump === undefined) {
    shrew.lastJump = Date.now() + Math.random() * 10000;
  }

  if (Date.now() - shrew.lastJump > 3000) {
    if (!shrew.ko) {
      shrew.lastJump = Date.now();
      shrew.dy = -15;
      shrew.grounded = false;
    }
  }

  if (!shrew.grounded) {
    shrew.dx = dx * FROG_SPEED;
    shrew.x += shrew.dx;
  }
  shrew.y += shrew.dy;
  shrew.dy += GRAVITY;
  if (shrew.y > GROUND) {
    shrew.y = GROUND;
    shrew.dy = 0;
    if (!shrew.grounded) {
      shrew.grounded = true;
      shrew.direction = -shrew.direction;
    }
  }
}

function koShrewSound() {
  zzfx(
    ...[
      3.6,
      ,
      338,
      0.01,
      0.03,
      0.15,
      ,
      2.3,
      -3,
      -39,
      ,
      ,
      ,
      ,
      34,
      ,
      0.03,
      0.63,
      0.04,
      ,
      364,
    ]
  ); // Pickup 978
}
