const wheel = document.getElementById("wheel");
const result = document.getElementById("result");
const labelsOverlay = document.getElementById("labels-overlay");

const totalSegments = 12;
const degreesPerSegment = 360 / totalSegments;
let rotation = 0;
let spinning = false;
let pendingWinner = null;
let rafId = null;
const labelEls = [];

function addLabels() {
  for (let i = 1; i <= totalSegments; i += 1) {
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = String(i);
    labelsOverlay.appendChild(label);
    labelEls.push(label);
  }
  placeLabels(0);
}

/** Place each label at the correct x,y for the given wheel rotation (degrees). */
function placeLabels(wheelAngleDeg) {
  // offsetWidth includes the border, giving us the full visual diameter
  const r = wheel.offsetWidth * 0.31;
  const cx = wheel.offsetWidth / 2;
  const cy = wheel.offsetHeight / 2;

  for (let idx = 0; idx < labelEls.length; idx += 1) {
    const segCenter = (idx + 0.5) * degreesPerSegment + wheelAngleDeg;
    const rad = (segCenter * Math.PI) / 180;
    labelEls[idx].style.left = `${cx + Math.sin(rad) * r}px`;
    labelEls[idx].style.top  = `${cy - Math.cos(rad) * r}px`;
  }
}

/** Read the browser's current interpolated CSS rotation during a transition. */
function getComputedWheelAngle() {
  const m = new DOMMatrix(getComputedStyle(wheel).transform);
  return Math.atan2(m.b, m.a) * (180 / Math.PI);
}

function animateLabels() {
  placeLabels(getComputedWheelAngle());
  if (spinning) {
    rafId = requestAnimationFrame(animateLabels);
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

  rafId = requestAnimationFrame(animateLabels);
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
  cancelAnimationFrame(rafId);
  rafId = null;
  placeLabels(rotation);

  wheel.disabled = false;
  result.textContent = `Winner: ${pendingWinner}`;
});

addLabels();
window.addEventListener("resize", () => {
  placeLabels(spinning ? getComputedWheelAngle() : rotation);
});
