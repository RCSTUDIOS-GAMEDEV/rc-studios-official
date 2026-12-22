/* ========= EDIT THIS PART ========= */

/* ========= RC STUDIOS CONFIGURATION ========= */

const APK_DOWNLOAD_URL =
  "https://github.com/RCSTUDIOS-GAMEDEV/rc-studios-official/releases/download/v1.0.0/REDLINE1_v1.0.0.apk";

const SITE = {
  heroImage: "",
  iconImage: "Redline1_appicon.png",
  screenshots: [],
  supportEmail: "rcstudiosupport@gmail.com"
};

const RELEASES = [
  {
    version: "1.0.0",
    date: "December 22, 2026",
    size: "Check APK file size",
    description: "The first official release of REDLINE1 by RC STUDIOS.",
    changes: [
      "Initial official release",
      "Mobile racing experience",
      "PLAY • RACE • EXPLORE"
    ],
    url: ""
  }
];


/* ========= NO EDITS NEEDED BELOW ========= */

document.documentElement.classList.add("js");
const $ = s => document.querySelector(s);
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
const isLink = url => /^https:\/\/\S+$/.test(url || "");
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Navigation
const nav = $(".nav"), menu = $(".menu");
const setMenu = open => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
};
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", e => {
  if (!nav.contains(e.target) || e.target.closest("#links a")) setMenu(false);
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});
matchMedia("(min-width: 900px)").addEventListener("change", () => setMenu(false));

// Header background and back to top
const top_ = $("#top");
const onScroll = () => {
  nav.classList.toggle("scrolled", scrollY > 20);
  top_.hidden = scrollY < 600;
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
top_.addEventListener("click", () => {
  $(".brand").focus({ preventScroll: true });
  scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
});

// Optional hero and icon: placeholders stay if a file is missing
const preload = (src, done) => {
  if (!src) return;
  const img = new Image();
  img.onload = () => done(img);
  img.onerror = () => console.warn("Image not found:", src);
  img.src = src;
};
preload(SITE.heroImage, () => {
  const art = $("#heroArt");
  art.style.backgroundImage = `url("${SITE.heroImage}")`;
  art.classList.add("has-image");
  art.textContent = "";
});
preload(SITE.iconImage, img => {
  img.alt = "REDLINE1 app icon";
  $("#appIcon").replaceChildren(img);
});

// Screenshot gallery
const viewer = $("#viewer"), shots = SITE.screenshots;
let current = 0, opener;
const show = i => {
  current = (i + shots.length) % shots.length;
  $("#big").src = shots[current].src;
  $("#big").alt = shots[current].alt || `REDLINE1 screenshot ${current + 1}`;
  $("#caption").textContent = `${$("#big").alt} (${current + 1} of ${shots.length})`;
};
shots.forEach((shot, i) => {
  const button = el("button", "", "shot loading");
  button.type = "button";
  const img = el("img");
  img.alt = shot.alt || `REDLINE1 screenshot ${i + 1}`;
  img.onload = () => button.classList.remove("loading");
  img.onerror = () => {
    button.classList.remove("loading");
    button.classList.add("failed");
    button.disabled = true;
    button.textContent = "This image couldn't load";
  };
  img.src = shot.src;
  button.append(img);
  button.addEventListener("click", () => { opener = button; show(i); viewer.showModal(); });
  $("#gallery").append(button);
});
if (!shots.length) $("#gallery").append(el("p", "Screenshots coming soon."));
$("#prev").hidden = $("#next").hidden = shots.length < 2;
$("#prev").addEventListener("click", () => show(current - 1));
$("#next").addEventListener("click", () => show(current + 1));
$("#big").addEventListener("error", () => { $("#caption").textContent = "This image couldn't load."; });
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => { if (opener) opener.focus(); });
viewer.addEventListener("keydown", e => {
  if (shots.length < 2) return;
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// Releases
const notes = r => {
  const box = el("div");
  box.append(el("p", r.date, "date"), el("p", r.description));
  const list = el("ul");
  (r.changes || []).forEach(c => list.append(el("li", c)));
  box.append(list);
  return box;
};
const latest = RELEASES[0];
if (latest) {
  $("#latest").append(el("h3", `Version ${latest.version}`), notes(latest));
  ["version", "date", "size"].forEach(key => {
    $(`[data-field="${key}"]`).textContent = latest[key] || "Coming soon";
  });
} else {
  $("#latest").append(el("p", "Release notes coming soon."));
  $("#versions").append(el("p", "No releases have been published yet."));
}
RELEASES.forEach((r, i) => {
  const item = el("details");
  item.open = i === 0;
  item.append(el("summary", `Version ${r.version}`), notes(r));
  const url = i === 0 ? APK_DOWNLOAD_URL : r.url;
  if (isLink(url)) {
    const link = el("a", `Download version ${r.version}`);
    link.href = url;
    item.append(link);
  } else {
    item.append(el("p", "Download coming soon.", "date"));
  }
  $("#versions").append(item);
});

// Download button
const apk = $("#apk");
if (isLink(APK_DOWNLOAD_URL)) {
  apk.href = APK_DOWNLOAD_URL;
} else {
  apk.addEventListener("click", e => {
    e.preventDefault();
    $("#status").textContent = "Coming soon. The APK isn't available to download yet.";
  });
}

// Footer
$("#year").textContent = new Date().getFullYear();
if (/^\S+@\S+\.\S+$/.test(SITE.supportEmail)) {
  const link = el("a", `Email support: ${SITE.supportEmail}`);
  link.href = `mailto:${SITE.supportEmail}`;
  $("#contact").replaceChildren(link);
}

// Scroll reveal
const sections = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !calm.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    observer.unobserve(entry.target);
  }));
  sections.forEach(s => observer.observe(s));
} else {
  sections.forEach(s => s.classList.add("in"));
}
