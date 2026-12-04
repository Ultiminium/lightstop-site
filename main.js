// Lightstop site: the hotkey demo, copy buttons and scroll reveals.
(() => {
  const keys = document.getElementById("saveKeys");
  const band = document.getElementById("savedBand");
  const toast = document.getElementById("toast");
  const pad = (n) => String(n).padStart(2, "0");
  let toastTimer;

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

  // How it works: one step at a time. Moves on by itself, left to right, until someone clicks a step.
  const stepper = document.getElementById("stepper");
  if (stepper) {
    const tabs = [...stepper.querySelectorAll(".steps button")];
    const texts = [...stepper.querySelectorAll(".step-text p")];
    const fill = document.createElement("span");
    fill.className = "fill";
    stepper.querySelector(".steps").append(fill);
    let current = 0, timer, idle;
    const show = (i) => {
      current = i;
      tabs.forEach((t, j) => t.setAttribute("aria-selected", String(j === i)));
      texts.forEach((p, j) => p.classList.toggle("active", j === i));
      fill.style.width = `${(i * 100) / tabs.length}%`;
    };
    const auto = () => {
      clearInterval(timer);
      timer = setInterval(() => show((current + 1) % tabs.length), 4500);
    };
    tabs.forEach((t, i) => t.addEventListener("click", () => {
      show(i);
      clearInterval(timer);
      clearTimeout(idle);
      idle = setTimeout(auto, 12000);  // starts cycling again after a while without clicks
    }));
    stepper.addEventListener("mouseenter", () => clearInterval(timer));
    stepper.addEventListener("mouseleave", () => { clearTimeout(idle); idle = setTimeout(auto, 3000); });
    show(0);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto();
  }

  if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const els = document.querySelectorAll(".section-title, .card, .render > p, .stepper, .panel");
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
