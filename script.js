function updateClock() {
  document.getElementById("clock").textContent = dayjs().format("HH:mm:ss");
}

updateClock(); // show immediately
setInterval(updateClock, 1000); // update every second
