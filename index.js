let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;
const display = document.getElementById("display");
const lapsList = document.getElementById("laps");
let laps = [];

function formatTime(ms) {
  let milliseconds = ms % 1000;
  let totalSeconds = Math.floor(ms / 1000);
  let seconds = totalSeconds % 60;
  let minutes = Math.floor(totalSeconds / 60) % 60;
  let hours = Math.floor(totalSeconds / 3600);

  return (
    (hours < 10 ? "0" : "") +
    hours +
    ":" +
    (minutes < 10 ? "0" : "") +
    minutes +
    ":" +
    (seconds < 10 ? "0" : "") +
    seconds +
    "." +
    milliseconds.toString().padStart(3, "0")
  );
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function startStopwatch() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(() => {
      elapsedTime = Date.now() - startTime;
      updateDisplay();
    }, 16);
    running = true;
  }
}

function pauseStopwatch() {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
}

function resetStopwatch() {
  clearInterval(timerInterval);
  running = false;
  elapsedTime = 0;
  updateDisplay();
  laps = [];
  renderLaps();
}

function lapStopwatch() {
  if (running) {
    laps.push(formatTime(elapsedTime));
    renderLaps();
  }
}

function renderLaps() {
  lapsList.innerHTML = "";
  laps.forEach((lap, idx) => {
    const li = document.createElement("li");
    li.textContent = `Lap ${idx + 1}: ${lap}`;
    lapsList.appendChild(li);
  });
}

updateDisplay();
