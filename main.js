// Lightstop site: the hotkey demo, copy buttons and scroll reveals.
(() => {
  const keys = document.getElementById("saveKeys");
  const band = document.getElementById("savedBand");
  const toast = document.getElementById("toast");
  const clock = document.getElementById("bufClock");
  const pad = (n) => String(n).padStart(2, "0");
  let toastTimer;

  // The buffer fills up once on load, like the app's replay bar.
  const total = 120;
  const start = performance.now();
  const fill = (t) => {
    const s = Math.min(total, Math.round(((t - start) / 1400) * total));
    clock.textContent = `${Math.floor(s / 60)}:${pad(s % 60)} / 2:00`;
    if (s < total) requestAnimationFrame(fill);
  };
  requestAnimationFrame(fill);

  function save() {
    band.classList.remove("flash");
    void band.offsetWidth;
    band.classList.add("flash");
    const d = new Date();
    const name = `Lightstop ${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ` +
      `${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}.mp4`;
    toast.innerHTML = "";
    const b = document.createElement("b");
    b.textContent = name;
    toast.append("Saved ", b);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const press = () => {
    keys.classList.add("down");
    setTimeout(() => keys.classList.remove("down"), 140);
    save();
  };
  keys.addEventListener("click", save);
  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key === "F10") {
      e.preventDefault();
      if (!e.repeat) press();
    }
  });

  document.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.parentElement.querySelector("code").textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Select it";
      }
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    });
  });

  if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const els = document.querySelectorAll(".facts, .section-title, .card, .render-copy p, .list, .pipeline li, .note, .settings-shot .frame, .settings-copy p, .panel");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 3) * 60}ms`;
      io.observe(el);
    });
  }
})();
