let hours = 0, minutes = 0, seconds = 0;
let interval = null;
let isRunning = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const laps = document.getElementById("laps");

function updateDisplay() {
  const h = hours.toString().padStart(2, '0');
  const m = minutes.toString().padStart(2, '0');
  const s = seconds.toString().padStart(2, '0');
  display.textContent = `${h}:${m}:${s}`;
}

function startTimer() {
  interval = setInterval(() => {
    seconds++;
    if (seconds >= 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes >= 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTimer();
    isRunning = true;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    resumeBtn.disabled = true;
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(interval);
  isRunning = false;

  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
  lapBtn.disabled = true;
});

resumeBtn.addEventListener("click", () => {
  startTimer();
  isRunning = true;

  resumeBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  hours = minutes = seconds = 0;
  updateDisplay();
  isRunning = false;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resumeBtn.disabled = true;
  lapBtn.disabled = true;
  laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
  if (!isRunning) return;
  const lapTime = display.textContent;
  const lapItem = document.createElement("div");
  lapItem.textContent = `Lap ${laps.children.length + 1}: ${lapTime}`;
  laps.prepend(lapItem);
});
