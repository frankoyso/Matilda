document.getElementById("y").textContent = new Date().getFullYear();

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const WA_NUMBER = "5493548575820";

function buildWhatsAppMessage(data) {
  const lines = [
    "Hola! Quiero reservar una mesa en Matilda.",
    "",
    `*Nombre:* ${data.name}`,
    `*Personas:* ${data.people}`,
    `*Fecha:* ${data.date}`,
    `*Hora:* ${data.time}`,
  ];

  if (data.note) {
    lines.push(`*Nota:* ${data.note}`);
  }

  lines.push("", "¡Gracias!");
  return lines.join("\n");
}

const reserveForm = document.getElementById("reserveForm");
if (reserveForm) {
  reserveForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!reserveForm.checkValidity()) {
      reserveForm.reportValidity();
      return;
    }

    const name = (document.getElementById("name")?.value || "").trim();
    const people = (document.getElementById("people")?.value || "").trim();
    const date = (document.getElementById("date")?.value || "").trim();
    const time = (document.getElementById("time")?.value || "").trim();
    const note = (document.getElementById("note")?.value || "").trim();

    const message = buildWhatsAppMessage({ name, people, date, time, note });
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

/* Fecha y hora con calendario rosita (sin azul del sistema) */
if (typeof flatpickr !== "undefined") {
  const locale = flatpickr.l10ns && flatpickr.l10ns.es ? flatpickr.l10ns.es : "default";

  function matchInputWidth(instance) {
    const input = instance._input || instance.input;
    if (!input || !instance.calendarContainer) return;
    const width = Math.round(input.getBoundingClientRect().width);
    instance.calendarContainer.style.setProperty("--fp-width", width + "px");
    instance.calendarContainer.style.width = width + "px";
  }

  const shared = {
    locale,
    disableMobile: true,
    onReady(_, __, instance) {
      instance.calendarContainer.classList.add("matilda-fp");
      matchInputWidth(instance);
    },
    onOpen(_, __, instance) {
      matchInputWidth(instance);
    },
  };

  flatpickr("#date", {
    ...shared,
    dateFormat: "d/m/Y",
    minDate: "today",
  });

  flatpickr("#time", {
    ...shared,
    enableTime: true,
    noCalendar: true,
    dateFormat: "H:i",
    time_24hr: true,
    minuteIncrement: 30,
    defaultHour: 20,
    defaultMinute: 0,
  });

  window.addEventListener("resize", () => {
    ["#date", "#time"].forEach((sel) => {
      const el = document.querySelector(sel);
      if (el && el._flatpickr) matchInputWidth(el._flatpickr);
    });
  });
}

/* Pétalos de rosa: caen de vez en cuando */
(function () {
  const field = document.getElementById("petalField");
  if (!field) return;

  const colors = [
    "linear-gradient(145deg, #ffe8f0 0%, #ffd0e0 40%, #f7b0c8 100%)",
    "linear-gradient(145deg, #ffd0e0 0%, #f7b0c8 50%, #e889ab 100%)",
    "linear-gradient(160deg, #fff7fa 0%, #ffd0e0 55%, #e889ab 100%)",
    "linear-gradient(145deg, #f7b0c8 0%, #e889ab 60%, #d46b92 100%)",
  ];

  function spawnPetal() {
    const el = document.createElement("span");
    el.className = "rose-petal fall";
    const size = 14 + Math.random() * 18;
    const left = Math.random() * 100;
    const sway = 40 + Math.random() * 70;
    el.style.setProperty("--size", size + "px");
    el.style.setProperty("--dur", 9 + Math.random() * 7 + "s");
    el.style.setProperty("--op", (0.45 + Math.random() * 0.4).toFixed(2));
    el.style.setProperty("--petal-color", colors[(Math.random() * colors.length) | 0]);
    el.style.setProperty("--x1", (Math.random() > 0.5 ? sway : -sway) + "px");
    el.style.setProperty("--x2", (Math.random() > 0.5 ? -sway * 1.2 : sway * 1.2) + "px");
    el.style.setProperty("--x3", (Math.random() > 0.5 ? sway * 0.8 : -sway * 0.8) + "px");
    el.style.setProperty("--x4", (Math.random() > 0.5 ? -sway * 0.5 : sway * 0.5) + "px");
    el.style.left = left + "%";
    el.style.top = "-5vh";
    field.appendChild(el);
    el.addEventListener("animationend", () => el.remove());
  }

  function softBurst() {
    const n = 1 + ((Math.random() * 3) | 0);
    for (let i = 0; i < n; i++) {
      setTimeout(spawnPetal, i * (180 + Math.random() * 320));
    }
  }

  softBurst();
  setTimeout(softBurst, 2200);

  function scheduleNext() {
    const wait = 2800 + Math.random() * 5200;
    setTimeout(() => {
      softBurst();
      scheduleNext();
    }, wait);
  }

  scheduleNext();
})();
