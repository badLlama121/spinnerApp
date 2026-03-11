const wheel = document.getElementById("wheel");
const result = document.getElementById("result");

const totalSegments = 12;
const degreesPerSegment = 360 / totalSegments;
let rotation = 0;
let spinning = false;
let pendingWinner = null;
const labels = [];

function getLabelRadius() {
  return wheel.clientWidth * 0.39;
}

function addLabels() {
  const labelRadius = getLabelRadius();

  for (let i = 1; i <= totalSegments; i += 1) {
    const centerAngle = (i - 0.5) * degreesPerSegment;
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = String(i);
    label.dataset.angle = String(centerAngle);
    label.style.transform = `translate(-50%, -50%) rotate(${centerAngle}deg) translateY(-${labelRadius}px) rotate(-${centerAngle}deg)`;
    wheel.appendChild(label);
    labels.push(label);
  }
}

function updateLabelPositions() {
  const labelRadius = getLabelRadius();

  for (const label of labels) {
    const centerAngle = Number(label.dataset.angle);
    label.style.transform = `translate(-50%, -50%) rotate(${centerAngle}deg) translateY(-${labelRadius}px) rotate(-${centerAngle}deg)`;
  }
}

function randomSegment() {
  return Math.floor(Math.random() * totalSegments) + 1;
}

function spin() {
  if (spinning) {
    return;
  }

  spinning = true;
  wheel.disabled = true;

  const winner = randomSegment();
  pendingWinner = winner;

  const winnerCenterAngle = (winner - 0.5) * degreesPerSegment;
  const targetModulo = (360 - winnerCenterAngle) % 360;
  const currentModulo = ((rotation % 360) + 360) % 360;

  const extraSpins = 5 + Math.floor(Math.random() * 3);
  const delta = extraSpins * 360 + ((targetModulo - currentModulo + 360) % 360);

  rotation += delta;
  wheel.style.transform = `rotate(${rotation}deg)`;

  result.textContent = "Spinning...";
}

wheel.addEventListener("click", spin);
wheel.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    spin();
  }
});

wheel.addEventListener("transitionend", () => {
  if (!spinning) {
    return;
  }

  spinning = false;
  wheel.disabled = false;
  result.textContent = `Winner: ${pendingWinner}`;
});

addLabels();
window.addEventListener("resize", updateLabelPositions);
