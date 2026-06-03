const presetSemitones = [-1, -2, -3, -4, -5];

const elements = {
  originalBpm: document.querySelector("#originalBpm"),
  targetBpm: document.querySelector("#targetBpm"),
  semitone: document.querySelector("#semitone"),
  requiredPitch: document.querySelector("#requiredPitch"),
  newBpm: document.querySelector("#newBpm"),
  presetList: document.querySelector("#presetList"),
};

function toNumber(input) {
  return Number.parseFloat(input.value);
}

function isEmpty(input) {
  return input.value.trim() === "";
}

function isPositiveNumber(value) {
  return Number.isFinite(value) && value > 0;
}

function formatNumber(value) {
  return Number.isFinite(value) ? value.toFixed(2) : "--";
}

function calculateSemitones(originalBpm, targetBpm) {
  return 12 * Math.log2(targetBpm / originalBpm);
}

function calculateBpmFromSemitones(originalBpm, semitones) {
  return originalBpm * Math.pow(2, semitones / 12);
}

function setValidity(input, isValid) {
  const isInvalid = !isEmpty(input) && !isValid;

  input.classList.toggle("invalid", isInvalid);
  input.setAttribute("aria-invalid", String(isInvalid));
}

function renderPresets(originalBpm) {
  elements.presetList.innerHTML = "";

  presetSemitones.forEach((semitones) => {
    const bpm = isPositiveNumber(originalBpm)
      ? calculateBpmFromSemitones(originalBpm, semitones)
      : Number.NaN;

    const item = document.createElement("div");
    item.className = "preset-item";
    item.innerHTML = `
      <span>${semitones} semitones</span>
      <strong>${formatNumber(bpm)} BPM</strong>
    `;

    elements.presetList.append(item);
  });
}

function updateCalculator() {
  const originalBpm = toNumber(elements.originalBpm);
  const targetBpm = toNumber(elements.targetBpm);
  const semitone = toNumber(elements.semitone);

  const hasOriginalBpm = isPositiveNumber(originalBpm);
  const hasTargetBpm = isPositiveNumber(targetBpm);
  const hasSemitone = Number.isFinite(semitone);

  setValidity(elements.originalBpm, hasOriginalBpm);
  setValidity(elements.targetBpm, hasTargetBpm);
  setValidity(elements.semitone, hasSemitone);

  const requiredPitch = hasOriginalBpm && hasTargetBpm
    ? calculateSemitones(originalBpm, targetBpm)
    : Number.NaN;

  const newBpm = hasOriginalBpm && hasSemitone
    ? calculateBpmFromSemitones(originalBpm, semitone)
    : Number.NaN;

  elements.requiredPitch.textContent = `${formatNumber(requiredPitch)} semitones`;
  elements.newBpm.textContent = `${formatNumber(newBpm)} BPM`;

  renderPresets(originalBpm);
}

Object.values(elements)
  .filter((element) => element instanceof HTMLInputElement)
  .forEach((input) => input.addEventListener("input", updateCalculator));

updateCalculator();
