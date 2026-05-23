/* DIGITAL CLOCK */

function updateClock() {

  const now = new Date();

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const time =
    `${hours}:${minutes}:${seconds}`;

  document.getElementById("clock")
    .innerText = time;

  const options = {
    weekday: "long",
    month: "long",
    day: "numeric"
  };

  document.getElementById("date")
    .innerText =
    now.toLocaleDateString(
      "en-US",
      options
    );

    /* ANALOG CLOCK */

const hourHand =
document.getElementById("hour-hand");

const minuteHand =
document.getElementById("minute-hand");

const secondHand =
document.getElementById("second-hand");

const hourDeg =
(hours % 12) * 30 +
(minutes * 0.5);

const minuteDeg =
minutes * 6;

const secondDeg =
seconds * 6;

hourHand.style.transform =
`translateX(-50%) rotate(${hourDeg}deg)`;

minuteHand.style.transform =
`translateX(-50%) rotate(${minuteDeg}deg)`;

secondHand.style.transform =
`translateX(-50%) rotate(${secondDeg}deg)`;

}

setInterval(updateClock, 1000);

updateClock();



/* WORLD CLOCK */

function updateWorldClock() {

  const options = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  };

  document.getElementById("india").innerText =
    new Date().toLocaleTimeString(
      "en-IN",
      { ...options, timeZone: "Asia/Kolkata" }
    );

  document.getElementById("newyork").innerText =
    new Date().toLocaleTimeString(
      "en-US",
      { ...options, timeZone: "America/New_York" }
    );

  document.getElementById("london").innerText =
    new Date().toLocaleTimeString(
      "en-GB",
      { ...options, timeZone: "Europe/London" }
    );

  document.getElementById("tokyo").innerText =
    new Date().toLocaleTimeString(
      "en-JP",
      { ...options, timeZone: "Asia/Tokyo" }
    );

}

setInterval(updateWorldClock, 1000);

updateWorldClock();



/* STOPWATCH */

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateStopwatch() {

  seconds++;

  if (seconds == 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes == 60) {
    minutes = 0;
    hours++;
  }

  let h =
    hours < 10 ? "0" + hours : hours;

  let m =
    minutes < 10 ? "0" + minutes : minutes;

  let s =
    seconds < 10 ? "0" + seconds : seconds;

  document.getElementById("stopwatch")
    .innerText =
    `${h}:${m}:${s}`;

}

function startStopwatch() {

  if (timer !== null) {
    clearInterval(timer);
  }

  timer =
    setInterval(updateStopwatch, 1000);

}

function pauseStopwatch() {

  clearInterval(timer);

}

function resetStopwatch() {

  clearInterval(timer);

  seconds = 0;
  minutes = 0;
  hours = 0;

  document.getElementById("stopwatch")
    .innerText = "00:00:00";

  document.getElementById("laps")
    .innerHTML = "";

}

function addLap() {

  let h =
    hours < 10 ? "0" + hours : hours;

  let m =
    minutes < 10 ? "0" + minutes : minutes;

  let s =
    seconds < 10 ? "0" + seconds : seconds;

  const lapTime =
    `${h}:${m}:${s}`;

  const lapItem =
    document.createElement("li");

  lapItem.innerText =
    "Lap: " + lapTime;

  document.getElementById("laps")
    .appendChild(lapItem);

}