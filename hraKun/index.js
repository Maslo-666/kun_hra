import { shift, moveCameraToHorse } from "./shift.js";
import { gameInfo } from "./game-info.js";
import { horse, drawHorse, handleHorse, jump } from "./horse.js";
import { trees, drawTree } from "./tree.js";
import { checkCollision } from "./collision.js";
import { apples, drawApple, collectApple } from "./apple.js";
import { shrews, drawShrew, collideShrew, handleShrew } from "./shrew.js";
import { log } from "./log.js";

const image = document.createElement("img");
image.src = "horse.png";

function handleKeyboardControl(keys, gameInfo, horse, trees) {
  document.addEventListener("keydown", (e) => {
    e.preventDefault();
    if (!keys[e.code]) {
      keys[e.code] = true;
    }

    if (gameInfo.gameOver) {
      if (Date.now() - gameInfo.gameOver > 500) {
        gameInfo.gameOver = 0;
        gameInfo.score = 0;
        trees.forEach((tree, i) => {
          tree.x = 800 + i * 300;
          tree.passed = false;
        });
        horse.y = 300;
        horse.dy = 0;
      }
    } else if (e.code === "Space") {
      if (horse.grounded) {
        jump(horse);
      }
    }
  });
  document.addEventListener("keyup", (e) => {
    delete keys[e.code];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.querySelector("#canvas");
  const ctx = canvas.getContext("2d");

  const scoreDiv = document.querySelector("#score");
  const livesDiv = document.querySelector("#lives");

  const skyGradient = ctx.createLinearGradient(0, 0, 0, 300);
  skyGradient.addColorStop(0, "lightblue");
  skyGradient.addColorStop(1, "#88aaff");

  const keys = {};
  handleKeyboardControl(keys, gameInfo, horse, trees);

  function loop() {
    //  Movement
    if (!gameInfo.gameOver) {
      handleHorse(horse, keys);
      shrews.forEach((shrew) => {
        handleShrew(shrew);
      });
    }
    checkCollision(horse, trees, (horse, tree, push) => {
      horse.colliding = true;
      if (Math.abs(push.xPush) > Math.abs(push.yPush)) {
        horse.y += push.yPush;
        horse.dy = 0;
        if (push.yPush <= 0) {
          horse.grounded = true;
        }
      } else {
        horse.x += push.xPush;
      }
    });

    checkCollision(horse, apples, (horse, apple, push) => {
      if (collectApple(apple)) {
        gameInfo.score++;
        scoreDiv.textContent = `SCORE: ${gameInfo.score}`;
      }
    });

    checkCollision(horse, shrews, (horse, shrew, push) => {
      if (collideShrew(horse, shrew, push)) {
        gameInfo.lives--;
        livesDiv.textContent = `LIVES: ${gameInfo.lives}`;
      }
    });

    //  Draw
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 20, canvas.width, canvas.height);

    ctx.fillStyle = "green";
    ctx.fillRect(0, 320 + shift.y, canvas.width, 120);

    drawHorse(ctx, horse, gameInfo, shift, image);

    trees.forEach((tree) => {
      drawTree(ctx, tree, shift, image);
    });
    apples.forEach((apple) => {
      drawApple(ctx, apple, shift, image);
    });
    shrews.forEach((shrew) => {
      drawShrew(ctx, shrew, shift, image);
    });

    moveCameraToHorse(horse, shift);

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  const globalData = {
    shrews,
    log,
    keys,
    gameInfo,
    horse,
    trees,
  };

  const globalDataDiv = document.body.appendChild(
    document.createElement("div")
  );
  globalDataDiv.style.height = "500px";
  globalDataDiv.style.width = "100%";
  globalDataDiv.style.height = "100%";
  globalDataDiv.style.backgroundColor = "#373a6d";
  globalDataDiv.style.whiteSpace = "pre-wrap";
  globalDataDiv.style.overflow = "auto";
  globalDataDiv.style.fontFamily = "monospace";

  function refreshGlobalData() {
    globalDataDiv.textContent = JSON.stringify(globalData, null, 2);
    requestAnimationFrame(refreshGlobalData);
  }
  refreshGlobalData();
});
