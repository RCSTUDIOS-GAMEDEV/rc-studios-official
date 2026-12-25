/* =====================================================
   RC STUDIOS | REDLINE1 OFFICIAL WEBSITE
   COMPLETE WEBSITE SCRIPT
   Version: 1.1
===================================================== */

const SITE_BASE =
  "https://rcstudios-gamedev.github.io/rc-studios-official/";

const APK_DOWNLOAD_URL =
  "https://github.com/RCSTUDIOS-GAMEDEV/rc-studios-official/releases/download/v1.0.0/REDLINE1_v1.0.0.apk";

const SITE = {
  heroImage: "REDLINE1_Hero.png",
  iconImage: "Redline1_appicon.png",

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

/* =====================================================
   RELEASE HISTORY
===================================================== */

const RELEASES = [
  {
    version: "1.0.0",
    date: "December 22, 2026",
    size: "270.95 MB",

    description:
      "The first official release of REDLINE1 by RC STUDIOS.",

    changes: [
      "Initial official release",
      "Mobile racing experience",
      "PLAY • RACE • EXPLORE"
    ],

    url: APK_DOWNLOAD_URL
  }
];

/* =====================================================
   INITIALIZATION
===================================================== */

document.documentElement.classList.add("js");

/* =====================================================
   HELPERS
===================================================== */

const $ = selector =>
  document.querySelector(selector);

const assetURL = filename =>
  new URL(filename, SITE_BASE).href;

const createElement = (
  tag,
  text = "",
  className = ""
) => {
  const element = document.createElement(tag);

  if (text) {
    element.textContent = text;
  }

  if (className) {
    element.className = className;
  }

  return element;
};

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion.matches
      ? "auto"
      : "smooth"
  });
}

function loadImage(filename) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.decoding = "async";

    image.onload = () => resolve(image);

    image.onerror = () => {
      reject(
        new Error(
          "Unable to load image: " + filename
        )
      );
    };

    image.src = assetURL(filename);
  });
}

/* =====================================================
   NAVIGATION
===================================================== */

const nav = $(".nav");
const menu = $(".menu");
const links = $("#links");

function closeMenu() {
  if (!nav || !menu) return;

  nav.classList.remove("open");

  menu.setAttribute(
    "aria-expanded",
    "false"
  );

  menu.textContent = "Menu";
}

function toggleMenu() {
  if (!nav || !menu) return;

  const isOpen = nav.classList.toggle("open");

  menu.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menu.textContent = isOpen
    ? "Close"
    : "Menu";
}

if (menu && nav) {
  menu.setAttribute("aria-expanded", "false");

  menu.addEventListener("click", toggleMenu);

  links?.addEventListener("click", event => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

/* =====================================================
   HEADER + BACK TO TOP
===================================================== */

const topButton = $("#top");

function updateHeader() {
  nav?.classList.toggle(
    "scrolled",
    window.scrollY > 20
  );

  if (topButton) {
    topButton.hidden = window.scrollY < 600;
  }
}

window.addEventListener(
  "scroll",
  updateHeader,
  { passive: true }
);

updateHeader();

topButton?.addEventListener(
  "click",
  scrollToTop
);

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

      heroArt
        .querySelector("span")
        ?.remove();
    })
    .catch(error => {
      console.warn(
        "[REDLINE1] Hero image error:",
        error.message
      );
    });
}

/* =====================================================
   APP ICON
===================================================== */

const appIcon = $("#appIcon");

if (appIcon && SITE.iconImage) {
  loadImage(SITE.iconImage)
    .then(image => {
      const icon = createElement("img");

      icon.src = image.src;
      icon.alt = "REDLINE1 App Icon";
      icon.loading = "eager";
      icon.decoding = "async";

      icon.style.display = "block";
      icon.style.width = "100%";
      icon.style.height = "100%";
      icon.style.objectFit = "cover";

      appIcon.replaceChildren(icon);

      appIcon.classList.add("has-image");
      appIcon.classList.remove("icon-fallback");
    })
    .catch(error => {
      console.warn(
        "[REDLINE1] App icon error:",
        error.message
      );

      appIcon.classList.add("icon-fallback");

      if (!appIcon.querySelector("span")) {
        appIcon.appendChild(
          createElement("span", "R1")
        );
      }
    });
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

function showScreenshot(index) {
  if (!screenshots.length || !bigImage) {
    return;
  }

  currentIndex =
    (index + screenshots.length) %
    screenshots.length;

  const shot = screenshots[currentIndex];

  bigImage.src = assetURL(shot.src);
  bigImage.alt = shot.alt;

  if (caption) {
    caption.textContent =
      `${shot.alt} (${currentIndex + 1} of ${screenshots.length})`;
  }

  bigImage.onerror = () => {
    console.error(
      "[REDLINE1] Viewer image failed:",
      bigImage.src
    );
  };
}

function openViewer(index, button) {
  if (!viewer || !bigImage) return;

  lastOpenedButton = button;

  showScreenshot(index);

  if (typeof viewer.showModal === "function") {
    if (!viewer.open) {
      viewer.showModal();
    }
  } else {
    viewer.hidden = false;
    viewer.classList.add("open");
    viewer.setAttribute("aria-modal", "true");
  }
}

function closeViewer() {
  if (!viewer) return;

  if (
    typeof viewer.close === "function" &&
    viewer.open
  ) {
    viewer.close();
  } else {
    viewer.hidden = true;
    viewer.classList.remove("open");
    viewer.removeAttribute("aria-modal");

    lastOpenedButton?.focus();
  }
}

if (gallery) {
  gallery.replaceChildren();

  gallery.style.display = "grid";

  gallery.style.gridTemplateColumns =
    "repeat(auto-fit, minmax(min(100%, 240px), 1fr))";

  gallery.style.gap = "18px";

  screenshots.forEach((shot, index) => {
    const button = createElement(
      "button",
      "",
      "shot"
    );

    button.type = "button";

    button.style.display = "block";
    button.style.width = "100%";
    button.style.padding = "0";
    button.style.overflow = "hidden";
    button.style.cursor = "pointer";

    button.setAttribute(
      "aria-label",
      `View screenshot ${index + 1}: ${shot.alt}`
    );

    button.setAttribute(
      "aria-haspopup",
      "dialog"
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
      console.error(
        "[REDLINE1] Screenshot failed:",
        image.src
      );

      button.classList.add("failed");
      button.disabled = true;

      button.setAttribute(
        "aria-label",
        `Screenshot ${index + 1} unavailable`
      );
    };

    button.appendChild(image);

    button.addEventListener("click", () => {
      openViewer(index, button);
    });

    gallery.appendChild(button);
  });
}

/* =====================================================
   GALLERY CONTROLS
===================================================== */

if (previousButton) {
  previousButton.hidden =
    screenshots.length < 2;

  previousButton.addEventListener("click", () => {
    showScreenshot(currentIndex - 1);
  });
}

if (nextButton) {
  nextButton.hidden =
    screenshots.length < 2;

  nextButton.addEventListener("click", () => {
    showScreenshot(currentIndex + 1);
  });
}

/* =====================================================
   VIEWER EVENTS
===================================================== */

if (viewer) {
  viewer.addEventListener("click", event => {
    if (event.target === viewer) {
      closeViewer();
    }
  });

  viewer.addEventListener("close", () => {
    lastOpenedButton?.focus();
  });

  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showScreenshot(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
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
  const box = createElement(
    "div",
    "",
    "release-notes"
  );

  box.append(
    createElement(
      "p",
      release.date || "Date TBA",
      "date"
    ),

    createElement(
      "p",
      release.description || ""
    )
  );

  if (
    Array.isArray(release.changes) &&
    release.changes.length
  ) {
    const list = createElement("ul");

    release.changes.forEach(change => {
      list.appendChild(
        createElement("li", change)
      );
    });

    box.appendChild(list);
  }

  return box;
}

const latest = RELEASES[0] || null;

/*
  UPCOMING UPDATE
  This is displayed in the What's New section only.
  It does NOT change the currently downloadable APK.
*/
const UPCOMING_UPDATE = {
  version: "1.1",
  date: "Scheduled for January 5, 2027",
  description:
    "REDLINE1 v1.1 focuses on smoother gameplay, mobile performance, and circuit racing. The city environment has been removed to reduce unnecessary scene workload and keep development focused on the racing experience.",
  changes: [
    "Removed the city environment to help improve gameplay smoothness on mobile devices.",
    "Shifted development focus toward circuit-based racing and track gameplay.",
    "Continued Android performance testing and optimization.",
    "Car Shop improvements, including preview layout and purchase interaction fixes.",
    "Garage customization improvements for vehicle appearance and selection."
  ]
};

/*
  WHAT'S NEW
  Show the scheduled v1.1 update without pretending it is
  already released or changing the v1.0.0 download details.
*/
if (latestContainer) {
  latestContainer.replaceChildren(
    createElement(
      "h3",
      `REDLINE1 v${UPCOMING_UPDATE.version}: PERFORMANCE & GAMEPLAY UPDATE`
    ),

    createReleaseNotes(UPCOMING_UPDATE),

    createElement(
      "p",
      `Currently available download: Version ${latest?.version || "TBA"}`,
      "date"
    )
  );
}

/*
  DOWNLOAD DETAILS
  These values always come from the latest published release.
*/
if (latest) {
  ["version", "date", "size"].forEach(key => {
    const field = $(
      `[data-field="${key}"]`
    );

    if (field) {
      field.textContent =
        latest[key] || "TBA";
    }
  });
}

/* =====================================================
   VERSION HISTORY
===================================================== */

if (versionsContainer) {
  versionsContainer.replaceChildren();

  RELEASES.forEach((release, index) => {
    const item = createElement(
      "details",
      "",
      "version-item"
    );

    item.open = index === 0;

    item.append(
      createElement(
        "summary",
        `Version ${release.version}`
      ),

      createReleaseNotes(release)
    );

    const link = createElement(
      "a",
      `Download version ${release.version}`
    );

    link.href =
      release.url || APK_DOWNLOAD_URL;

    link.target = "_blank";

    link.rel =
      "noopener noreferrer";

    item.appendChild(link);

    versionsContainer.appendChild(item);
  });
}

/* =====================================================
   APK DOWNLOAD
===================================================== */

const apkButton = $("#apk");

if (apkButton) {
  apkButton.href =
    latest?.url || APK_DOWNLOAD_URL;

  apkButton.target = "_blank";

  apkButton.rel =
    "noopener noreferrer";
}

/* =====================================================
   SUPPORT EMAIL
===================================================== */

const contact = $("#contact");

if (contact && SITE.supportEmail) {
  const emailLink = createElement(
    "a",
    SITE.supportEmail
  );

  emailLink.href =
    `mailto:${SITE.supportEmail}`;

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
  year.textContent =
    new Date().getFullYear();
}

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealSections =
  document.querySelectorAll(".reveal");

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion.matches
) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05
    }
  );

  revealSections.forEach(section => {
    observer.observe(section);
  });

} else {
  revealSections.forEach(section => {
    section.classList.add("in");
  });
}

/* =====================================================
   ERROR HANDLING
===================================================== */

window.addEventListener("error", event => {
  console.error(
    "[RC STUDIOS] Website error:",
    event.message
  );
});

window.addEventListener(
  "unhandledrejection",
  event => {
    console.error(
      "[RC STUDIOS] Unhandled promise:",
      event.reason
    );
  }
);

/* =====================================================
   FINAL STATUS
===================================================== */

console.log(
  "RC STUDIOS website initialized successfully."
);

console.log(
  "Website:",
  SITE_BASE
);

console.log(
  "App icon:",
  SITE.iconImage
);

console.log(
  "Screenshots configured:",
  screenshots.length
);

console.log(
  "Screenshot gallery:",
  gallery ? "FOUND" : "NOT FOUND"
);

console.log(
  "Release:",
  latest?.version || "NONE"
);

console.log(
  "APK size:",
  latest?.size || "TBA"
);

console.log(
  "APK download:",
  latest?.url || APK_DOWNLOAD_URL
);
