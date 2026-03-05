const DEFAULT_TARGET_ISO = "2026-04-03T00:00:00-04:00";

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
  status: document.getElementById("status"),
};

function pad2(n) {
  return String(n).padStart(2, "0");
}

function getTargetDate() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("date");
  const iso = fromUrl && fromUrl.trim().length ? fromUrl.trim() : DEFAULT_TARGET_ISO;

  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return new Date(DEFAULT_TARGET_ISO);
  return d;
}

const target = getTargetDate();


function render(msRemaining) {
  if (msRemaining <= 0) {
    els.days.textContent = "00";
    els.hours.textContent = "00";
    els.minutes.textContent = "00";
    els.seconds.textContent = "00";
    els.status.textContent = "🎉 Time’s up!";
    return;
  }

  const totalSeconds = Math.floor(msRemaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  els.days.textContent = String(days);
  els.hours.textContent = pad2(hours);
  els.minutes.textContent = pad2(minutes);
  els.seconds.textContent = pad2(seconds);
}

function tick() {
  const now = new Date();
  const ms = target.getTime() - now.getTime();
  render(ms);
}

tick();
setInterval(tick, 1000);