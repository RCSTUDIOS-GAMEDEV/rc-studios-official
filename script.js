
/* =====================================================
   RC STUDIOS | REDLINE1 OFFICIAL WEBSITE
   FULL FIXED SCRIPT
===================================================== */

const SITE_BASE =
  "https://rcstudios-gamedev.github.io/rc-studios-official/";

const APK_DOWNLOAD_URL =
  "https://github.com/RCSTUDIOS-GAMEDEV/rc-studios-official/releases/download/v1.0.0/REDLINE1_v1.0.0.apk";

const SITE = {
  heroImage: "REDLINE1_Hero.png",
  iconImage: "REDLINE1_icon_1024.png",

  screenshots: [
    { src: "REDLINE1_Screenshot_01.jpg", alt: "REDLINE1 Gameplay 1" },
    { src: "REDLINE1_Screenshot_02.jpg", alt: "REDLINE1 Gameplay 2" },
    { src: "REDLINE1_Screenshot_03.jpg", alt: "REDLINE1 Gameplay 3" },
    { src: "REDLINE1_Screenshot_04.jpg", alt: "REDLINE1 Gameplay 4" },
    { src: "REDLINE1_Screenshot_05.jpg", alt: "REDLINE1 Gameplay 5" },
    { src: "REDLINE1_Screenshot_06.jpg", alt: "REDLINE1 Gameplay 6" },
    { src: "REDLINE1_Screenshot_07.jpg", alt: "REDLINE1 Gameplay 7" }
  ],

  supportEmail: "rcstudiosupport@gmail.com"
};

const RELEASES = [
  {
    version: "1.0.0",
    date: "December 22, 2026",
    size: "TBA",
    description: "The first official release of REDLINE1 by RC STUDIOS.",
    changes: [
      "Initial official release",
      "Mobile racing experience",
      "PLAY • RACE • EXPLORE"
    ],
    url: APK_DOWNLOAD_URL
  }
];

/* =====================================================
   HELPERS
===================================================== */

document.documentElement.classList.add("js");

const $ = selector => document.querySelector(selector);

const assetURL = filename =>
  new URL(filename, SITE_BASE).href;

const createElement = (tag, text = "", className = "") => {
  const element = document.createElement(tag);

  if (text) element.textContent = text;
  if (className) element.className = className;

  return element;
};

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion.matches ? "auto" : "smooth"
  });
};

/* =====================================================
   NAVIGATION
===================================================== */

const nav = $(".nav");
const menu = $(".menu");
const links = $("#links");

function closeMenu() {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");

  if (menu) menu.textContent = "Menu";
}

if (menu && nav) {
  menu.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(isOpen));
    menu.textContent = isOpen ? "Close" : "Menu";
  });

  links?.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

/* =====================================================
   HEADER + BACK TO TOP
===================================================== */

const topButton = $("#top");

function updateHeader() {
  nav?.classList.toggle("scrolled", window.scrollY > 20);

  if (topButton) {
    topButton.hidden = window.scrollY < 600;
  }
}

window.addEventListener("scroll", updateHeader, {
  passive: true
});

updateHeader();

topButton?.addEventListener("click", scrollToTop);

/* =====================================================
   IMAGE LOADER
===================================================== */

function loadImage(filename) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);
    image.onerror = () => reject(
      new Error("Unable to load image: " + filename)
    );

    image.src = assetURL(filename);
  });
}

/* =====================================================
   HERO IMAGE
===================================================== */

const heroArt = $("#heroArt");

if (heroArt && SITE.heroImage) {
  loadImage(SITE.heroImage)
    .then(image => {
      heroArt.style.backgroundImage =
        `url("${image.src}")`;

      heroArt.classList.add("has-image");

      const placeholder = heroArt.querySelector("span");
      placeholder?.remove();
    })
    .catch(error => console.warn(error.message));
}

/* =====================================================
   APP ICON
===================================================== */

const appIcon = $("#appIcon");

if (appIcon) {
  loadImage(SITE.iconImage)
    .then(image => {
      image.alt = "REDLINE1 App Icon";
      image.loading = "lazy";

      appIcon.replaceChildren(image);
    })
    .catch(error => console.warn(error.message));
}

/* =====================================================
   SCREENSHOT GALLERY
===================================================== */

const gallery = $("#gallery");
const viewer = $("#viewer");
const bigImage = $("#big");
const caption = $("#caption");
const previousButton = $("#prev");
const nextButton = $("#next");

const screenshots = SITE.screenshots;

let currentIndex = 0;
let lastOpenedButton = null;

if (gallery) {
  gallery.replaceChildren();

  gallery.style.display = "grid";
  gallery.style.gridTemplateColumns =
    "repeat(auto-fit, minmax(min(100%, 240px), 1fr))";
  gallery.style.gap = "18px";

  screenshots.forEach((shot, index) => {
    const button = createElement("button", "", "shot");

    button.type = "button";
    button.style.display = "block";
    button.style.width = "100%";
    button.style.padding = "0";
    button.style.overflow = "hidden";
    button.style.cursor = "pointer";

    button.setAttribute(
      "aria-label",
      `View screenshot ${index + 1}`
    );

    const image = createElement("img");

    image.src = assetURL(shot.src);
    image.alt = shot.alt;
    image.loading = "lazy";
    image.decoding = "async";

    image.style.display = "block";
    image.style.width = "100%";
    image.style.height = "auto";
    image.style.aspectRatio = "16 / 9";
    image.style.objectFit = "cover";

    image.onerror = () => {
      console.error("Screenshot failed:", image.src);
      button.classList.add("failed");
      button.disabled = true;
    };

    button.appendChild(image);

    button.addEventListener("click", () => {
      if (!viewer || !bigImage) return;

      lastOpenedButton = button;
      showScreenshot(index);

      if (typeof viewer.showModal === "function") {
        viewer.showModal();
      }
    });

    gallery.appendChild(button);
  });
}

function showScreenshot(index) {
  if (!screenshots.length || !bigImage) return;

  currentIndex =
    (index + screenshots.length) % screenshots.length;

  const shot = screenshots[currentIndex];

  bigImage.src = assetURL(shot.src);
  bigImage.alt = shot.alt;

  if (caption) {
    caption.textContent =
      `${shot.alt} (${currentIndex + 1} of ${screenshots.length})`;
  }
}

if (previousButton) {
  previousButton.hidden = screenshots.length < 2;

  previousButton.addEventListener("click", () => {
    showScreenshot(currentIndex - 1);
  });
}

if (nextButton) {
  nextButton.hidden = screenshots.length < 2;

  nextButton.addEventListener("click", () => {
    showScreenshot(currentIndex + 1);
  });
}

if (viewer) {
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });

  viewer.addEventListener("close", () => {
    lastOpenedButton?.focus();
  });

  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      showScreenshot(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showScreenshot(currentIndex + 1);
    }
  });
}

/* =====================================================
   RELEASE INFORMATION
===================================================== */

const latestContainer = $("#latest");
const versionsContainer = $("#versions");

function createReleaseNotes(release) {
  const box = createElement("div", "", "release-notes");

  box.append(
    createElement("p", release.date, "date"),
    createElement("p", release.description)
  );

  if (Array.isArray(release.changes)) {
    const list = createElement("ul");

    release.changes.forEach(change => {
      list.appendChild(createElement("li", change));
    });

    box.appendChild(list);
  }

  return box;
}

const latest = RELEASES[0];

if (latest) {
  latestContainer?.replaceChildren(
    createElement("h3", `Version ${latest.version}`),
    createReleaseNotes(latest)
  );

  ["version", "date", "size"].forEach(key => {
    const field = $(`[data-field="${key}"]`);

    if (field) {
      field.textContent = latest[key] || "TBA";
    }
  });
}

if (versionsContainer) {
  versionsContainer.replaceChildren();

  RELEASES.forEach((release, index) => {
    const item = createElement("details", "", "version-item");

    item.open = index === 0;

    item.append(
      createElement("summary", `Version ${release.version}`),
      createReleaseNotes(release)
    );

    const link = createElement(
      "a",
      `Download version ${release.version}`
    );

    link.href = release.url || APK_DOWNLOAD_URL;
    link.rel = "noopener noreferrer";

    item.appendChild(link);
    versionsContainer.appendChild(item);
  });
}

/* =====================================================
   APK DOWNLOAD
===================================================== */

const apkButton = $("#apk");

if (apkButton) {
  apkButton.href = APK_DOWNLOAD_URL;
  apkButton.target = "_blank";
  apkButton.rel = "noopener noreferrer";
}

/* =====================================================
   SUPPORT EMAIL
===================================================== */

const contact = $("#contact");

if (contact) {
  const emailLink = createElement(
    "a",
    SITE.supportEmail
  );

  emailLink.href = `mailto:${SITE.supportEmail}`;

  contact.replaceChildren(
    document.createTextNode("Support email: "),
    emailLink
  );
}

/* =====================================================
   FOOTER YEAR
===================================================== */

const year = $("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealSections = document.querySelectorAll(".reveal");

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion.matches
) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05
  });

  revealSections.forEach(section => observer.observe(section));
} else {
  revealSections.forEach(section => {
    section.classList.add("in");
  });
}

/* =====================================================
   INITIALIZATION
===================================================== */

console.log("RC STUDIOS website initialized.");
console.log("Screenshots configured:", screenshots.length);
console.log("Screenshot gallery:", gallery ? "FOUND" : "NOT FOUND");
console.log("Release:", latest?.version || "NONE");
