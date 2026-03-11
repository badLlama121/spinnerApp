const wheel = document.getElementById("wheel");
const result = document.getElementById("result");
const labelsOverlay = document.getElementById("labels-overlay");

const totalSegments = SEGMENTS.length;
const degreesPerSegment = 360 / totalSegments;
let rotation = 0;
let spinning = false;
let pendingWinner = null;
let rafId = null;
const labelEls = [];

function buildWheel() {
  // Rebuild conic-gradient to match SEGMENTS count
  const colors = ["#4f46e5", "#22c55e"];
  const stops = SEGMENTS.map((_, i) => {
    const start = i * degreesPerSegment;
    const end = start + degreesPerSegment;
    return `${colors[i % colors.length]} ${start}deg ${end}deg`;
  }).join(",\n      ");
  wheel.style.background = `conic-gradient(from 0deg,\n      ${stops})`;
}

function addLabels() {
  labelsOverlay.innerHTML = "";
  labelEls.length = 0;
  for (let i = 0; i < totalSegments; i += 1) {
    const label = document.createElement("span");
    label.className = "label";
    label.textContent = SEGMENTS[i];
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
  return Math.floor(Math.random() * totalSegments);
}

function spin() {
  if (spinning) {
    return;
  }

  spinning = true;
  wheel.disabled = true;

  const winner = randomSegment();
  pendingWinner = winner;

  const winnerCenterAngle = (winner + 0.5) * degreesPerSegment;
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
  result.textContent = `Winner: ${SEGMENTS[pendingWinner]}`;
});

buildWheel();
addLabels();
window.addEventListener("resize", () => {
  placeLabels(spinning ? getComputedWheelAngle() : rotation);
});
