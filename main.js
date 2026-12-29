{
  const root = document.documentElement;
  // Click events for Google Analytics (spec 018 FR-021): what was pressed and where, never any text of the visitor.
  const track = (name, label, el) => {
    const part = el.closest("section,header,footer");
    gtag("event", name, { label, place: part.id || part.classList[0] || part.localName, os: root.dataset.os, lang: root.lang });
  };
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-ev]");
    if (el) track(el.dataset.ev, el.dataset.label, el);
  });
  document.querySelectorAll("[data-faq]").forEach((d) => d.addEventListener("toggle", () => d.open && track("faq_open", d.dataset.faq, d)));
  document.querySelectorAll("video").forEach((v) => {
    const film = v.querySelector("source").getAttribute("src").split("/").pop();
    v.addEventListener("play", () => track("video_play", film, v), { once: true });
    v.addEventListener("ended", () => track("video_end", film, v), { once: true });
  });
  document.querySelectorAll("[data-set]").forEach((a) => {
    // Opened as a file (a local preview), a folder link does not find its index.html.
    if (location.protocol === "file:") a.href += "index.html";
    a.addEventListener("click", () => {
      try {
        localStorage.setItem("lang", a.dataset.set);
      } catch {}
    });
  });
  // Theme: the computer's choice until the visitor presses the button.
  const theme = document.getElementById("theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const badge = document.querySelector("[data-badge]");
  // unikorn.vn answers 404 until it has a badge for the product: no broken picture then.
  badge.addEventListener("error", () => (badge.parentElement.hidden = true));
  const paint = () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
    root.toggleAttribute("data-dark", dark);
    theme.setAttribute("aria-label", { vi: ["Chuyển sang nền tối", "Chuyển sang nền sáng"], en: ["Switch to dark mode", "Switch to light mode"] }[root.lang][+dark]);
    theme.title = theme.getAttribute("aria-label");
    badge.src = badge.dataset.badge + (dark ? "dark" : "light");
  };
  theme.addEventListener("click", () => {
    root.dataset.theme = root.hasAttribute("data-dark") ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
    paint();
    track("theme_click", root.dataset.theme, theme);
  });
  system.addEventListener("change", paint);
  paint();
  // The story: one frame stays in place and moves to the step being read. Without this script, with
  // reduced motion or on a phone, every step shows its own picture instead (style.css).
  const steps = [...document.querySelectorAll(".step")];
  const cam = document.createElement("span");
  cam.className = "cam";
  steps.forEach((s, i) =>
    s.querySelectorAll(".shot").forEach((n) => {
      const copy = n.cloneNode(true);
      copy.dataset.step = i;
      cam.append(copy);
    }),
  );
  document.querySelector(".stage").append(cam);
  const shots = [...cam.children];
  const show = (i) => {
    steps.forEach((s, n) => s.classList.toggle("on", n === i));
    // Every picture takes the current view, so the frame pans and zooms as one while they cross-fade.
    const now = shots.find((s) => +s.dataset.step === i && s.classList.contains(root.dataset.os));
    shots.forEach((s) => {
      s.style.cssText = now.getAttribute("data-view");
      s.classList.toggle("on", +s.dataset.step === i);
    });
  };
  shots.forEach((s) => s.setAttribute("data-view", s.getAttribute("style")));
  root.classList.add("js");

  // Mac or Windows: the pictures of the other system are fetched only when it is asked for.
  let reading = 0;
  const choose = () => {
    const os = root.dataset.os;
    document.querySelectorAll(`.shot.${os} img[data-src]`).forEach((i) => {
      i.src = i.dataset.src;
      delete i.dataset.src;
    });
    document.querySelectorAll("[data-os-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.osSet === os));
    document.querySelectorAll("video").forEach((v) => {
      v.pause();
      // The poster of a film is fetched only where the film is shown.
      if (!v.closest(os === "mac" ? ".win" : ".mac")) v.poster = v.dataset.poster;
    });
    show(reading);
  };
  document.querySelectorAll("[data-os-set]").forEach((b) =>
    b.addEventListener("click", () => {
      root.dataset.os = b.dataset.osSet;
      try {
        localStorage.setItem("os", root.dataset.os);
      } catch {}
      choose();
    }),
  );
  choose();
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && show((reading = steps.indexOf(e.target)))), {
    rootMargin: "-50% 0px -49% 0px",
  });
  steps.forEach((s) => seen.observe(s));

  document.getElementById("copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    await navigator.clipboard.writeText("brew install --cask lbngoc/tap/verso");
    const old = b.innerHTML;
    b.textContent = root.lang === "vi" ? "Đã sao chép" : "Copied";
    setTimeout(() => (b.innerHTML = old), 1600);
  });
}
