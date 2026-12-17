(() => {
  const target = new Date("2027-01-01T00:00:00+00:00").getTime();
  const fields = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };
  const label = document.getElementById("countdown-label");
  const countdown = document.getElementById("countdown");
  let timerId = null;
  let celebrationShown = false;
  const pad = value => String(value).padStart(2, "0");

  function showCelebration() {
    if (celebrationShown) return;
    celebrationShown = true;
    countdown.hidden = true;
    label.textContent = "BIENVENUE EN 2027";
    label.classList.add("celebration");
    const message = document.createElement("p");
    message.className = "new-year-message";
    message.setAttribute("role", "status");
    message.textContent = "Bonne année ! Que 2027 soit une année de résultats hors normes.";
    countdown.insertAdjacentElement("afterend", message);
    if (timerId !== null) window.clearInterval(timerId);
  }

  function updateCountdown() {
    const remaining = target - Date.now();
    if (remaining <= 0) {
      showCelebration();
      return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    fields.days.textContent = String(days);
    fields.hours.textContent = pad(hours);
    fields.minutes.textContent = pad(minutes);
    fields.seconds.textContent = pad(seconds);
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  updateCountdown();
  if (!celebrationShown) timerId = window.setInterval(updateCountdown, 1000);
})();