const box = document.getElementById("box");
const scoreText = document.getElementById("score");
let score = 0;

function moveBox() {
  const x = Math.random() * 250;
  const y = Math.random() * 250;
  box.style.left = x + "px";
  box.style.top = y + "px";
}

box.onclick = () => {
  score++;
  scoreText.textContent = score;
  moveBox();
};

moveBox();
