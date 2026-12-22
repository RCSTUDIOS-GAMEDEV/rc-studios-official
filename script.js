
/* =====================================================
   RC STUDIOS | REDLINE1 OFFICIAL WEBSITE
   CONFIGURATION
===================================================== */

// Actual GitHub Release APK URL
const APK_DOWNLOAD_URL =
  "https://github.com/RCSTUDIOS-GAMEDEV/rc-studios-official/releases/download/v1.0.0/REDLINE1_v1.0.0.apk";

const SITE = {
  heroImage: "REDLINE1_Hero.png",

  // App icon in the repository root
  iconImage: "Redline1_appicon.png",

  // Screenshot filenames must match the uploaded files exactly.
  screenshots: [
    {
      src: "REDLINE1_Screenshot_01.png",
      alt: "REDLINE1 gameplay screenshot 1"
    },
    {
      src: "REDLINE1_Screenshot_02.png",
      alt: "REDLINE1 gameplay screenshot 2"
    },
    {
      src: "REDLINE1_Screenshot_03.png",
      alt: "REDLINE1 gameplay screenshot 3"
    },
    {
      src: "REDLINE1_Screenshot_04.png",
      alt: "REDLINE1 gameplay screenshot 4"
    },
    {
      src: "REDLINE1_Screenshot_05.png",
      alt: "REDLINE1 gameplay screenshot 5"
    },
    {
      src: "REDLINE1_Screenshot_06.png",
      alt: "REDLINE1 gameplay screenshot 6"
    },
    {
      src: "REDLINE1_Screenshot_07.png",
      alt: "REDLINE1 gameplay screenshot 7"
    }
  ],

  supportEmail: "rcstudiosupport@gmail.com"
};

// Newest release first
const RELEASES = [
  {
    version: "1.0.0",
    date: "December 22, 2026",
    size: "TBA",
    description:
      "The first official release of REDLINE1 by RC STUDIOS.",

    changes: [
      "Initial official release",
      "Mobile racing experience",
      "PLAY • RACE • EXPLORE"
    ],

    url: ""
  }
];

/* =====================================================
   CORE HELPERS
===================================================== */

document.documentElement.classList.add("js");

const $ = selector => document.querySelector(selector);

const el = (tag, text = "", className = "") => {
  const node = document.createElement(tag);

  if (text) node.textContent = text;
  if (className) node.className = className;

  return node;
};

const safeURL = value => {
  if (!value) return "";

  try {
    const url = new URL(value, document.baseURI);

    if (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) {
      return url.href;
    }
  } catch (_) {}

  return "";
};

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

const scrollToElement = target => {
  if (!target) return;

  target.scrollIntoView({
    behavior: reducedMotion.matches ? "auto" : "smooth",
    block: "start"
  });
};

/* =====================================================
   NAVIGATION
===================================================== */

const nav = $(".nav");
const menu = $(".menu");
const links = $("#links");

const setMenu = open => {
  if (!nav || !menu) return;

  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
};

if (nav && menu) {
  menu.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  links?.addEventListener("click", event => {
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });

  document.addEventListener("click", event => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  window.matchMedia("(min-width: 900px)")
    .addEventListener("change", () => setMenu(false));
}

/* =====================================================
   HEADER + BACK TO TOP
===================================================== */

const topButton = $("#top");

const onScroll = () => {
  if (nav) {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  }

  if (topButton) {
    topButton.hidden = window.scrollY < 600;
  }
};

window.addEventListener("scroll", onScroll, {
  passive: true
});

onScroll();

if (topButton) {
  topButton.addEventListener("click", () => {
    scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth"
    });
  });
}

/* =====================================================
   IMAGE LOADER
===================================================== */

const preloadImage = (src, callback) => {
  const url = safeURL(src);

  if (!url) return;

  const img = new Image();

  img.onload = () => {
    if (callback) callback(img);
  };

  img.onerror = () => {
    console.warn("RC STUDIOS: Image unavailable:", src);
  };

  img.src = url;
};

/* =====================================================
   HERO IMAGE
===================================================== */

const heroArt = $("#heroArt");

if (heroArt && SITE.heroImage) {
  preloadImage(SITE.heroImage, () => {
    heroArt.style.backgroundImage =
      `url("${SITE.heroImage}")`;

    heroArt.classList.add("has-image");
    heroArt.textContent = "";
  });
}

/* =====================================================
   APP ICON
===================================================== */

const appIcon = $("#appIcon");

if (appIcon && SITE.iconImage) {
  preloadImage(SITE.iconImage, img => {
    img.alt = "REDLINE1 app icon";
    img.loading = "lazy";

    appIcon.replaceChildren(img);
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

const screenshots = SITE.screenshots.filter(
  shot => shot && typeof shot.src === "string"
);

let currentIndex = 0;
let galleryOpener = null;

const showScreenshot = index => {
  if (!screenshots.length || !bigImage) return;

  currentIndex =
    (index + screenshots.length) % screenshots.length;

  const screenshot = screenshots[currentIndex];

  bigImage.src = screenshot.src;

  bigImage.alt =
    screenshot.alt ||
    `REDLINE1 screenshot ${currentIndex + 1}`;

  if (caption) {
    caption.textContent =
      `${bigImage.alt} (${currentIndex + 1} of ${screenshots.length})`;
  }
};

if (gallery) {
  if (screenshots.length) {
    screenshots.forEach((shot, index) => {
      const button = el("button", "", "shot");
      button.type = "button";

      button.setAttribute(
        "aria-label",
        `View screenshot ${index + 1}`
      );

      const img = el("img");

      img.src = shot.src;
      img.alt = shot.alt || `REDLINE1 screenshot ${index + 1}`;
      img.loading = "lazy";

      img.onerror = () => {
        button.classList.add("failed");
        button.disabled = true;
        button.setAttribute("aria-label", "Screenshot unavailable");
      };

      button.append(img);

      button.addEventListener("click", () => {
        if (!viewer || !bigImage) return;

        galleryOpener = button;
        showScreenshot(index);

        if (typeof viewer.showModal === "function") {
          viewer.showModal();
        }
      });

      gallery.append(button);
    });
  } else {
    gallery.append(
      el("p", "Screenshots coming soon.")
    );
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
    if (event.target === viewer) {
      viewer.close();
    }
  });

  viewer.addEventListener("close", () => {
    galleryOpener?.focus();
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
   RELEASE NOTES
===================================================== */

const latestContainer = $("#latest");
const versionsContainer = $("#versions");

const createReleaseNotes = release => {
  const box = el("div", "", "release-notes");

  box.append(
    el("p", release.date || "Date TBA", "date"),
    el("p", release.description || "Release details coming soon.")
  );

  if (Array.isArray(release.changes) && release.changes.length) {
    const list = el("ul");

    release.changes.forEach(change => {
      list.append(el("li", change));
    });

    box.append(list);
  }

  return box;
};

const releases = Array.isArray(RELEASES)
  ? RELEASES
  : [];

const latest = releases[0];

if (latest) {
  if (latestContainer) {
    latestContainer.replaceChildren(
      el("h3", `Version ${latest.version}`),
      createReleaseNotes(latest)
    );
  }

  ["version", "date", "size"].forEach(key => {
    const field = $(`[data-field="${key}"]`);

    if (field) {
      field.textContent = latest[key] || "TBA";
    }
  });
} else {
  latestContainer?.append(
    el("p", "Release information coming soon.")
  );
}

if (versionsContainer) {
  versionsContainer.replaceChildren();

  releases.forEach((release, index) => {
    const item = el("details", "", "version-item");

    item.open = index === 0;

    item.append(
      el("summary", `Version ${release.version}`),
      createReleaseNotes(release)
    );

    const downloadURL = safeURL(
      index === 0
        ? APK_DOWNLOAD_URL
        : release.url
    );

    if (downloadURL) {
      const link = el(
        "a",
        `Download version ${release.version}`
      );

      link.href = downloadURL;
      link.rel = "noopener noreferrer";

      item.append(link);
    } else {
      item.append(
        el("p", "Download coming soon.", "date")
      );
    }

    versionsContainer.append(item);
  });
}

/* =====================================================
   APK DOWNLOAD
===================================================== */

const apkButton = $("#apk");
const status = $("#status");

const downloadURL = safeURL(APK_DOWNLOAD_URL);

if (apkButton) {
  if (downloadURL) {
    apkButton.href = downloadURL;
    apkButton.removeAttribute("aria-disabled");
  } else {
    apkButton.removeAttribute("href");
    apkButton.setAttribute("aria-disabled", "true");

    apkButton.addEventListener("click", event => {
      event.preventDefault();

      if (status) {
        status.textContent =
          "REDLINE1 is coming soon. Please check back later.";
      }
    });
  }
}

/* =====================================================
   SUPPORT EMAIL
===================================================== */

const contact = $("#contact");

if (
  contact &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE.supportEmail)
) {
  const link = el(
    "a",
    `Contact / Support: ${SITE.supportEmail}`
  );

  link.href = `mailto:${SITE.supportEmail}`;

  contact.replaceChildren(link);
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
  !reducedMotion.matches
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
      rootMargin: "0px 0px -40px 0px",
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
   FINAL STATUS
===================================================== */

console.log(
  "RC STUDIOS | REDLINE1 Official Website initialized."
);

console.log(
  "Screenshots configured:",
  screenshots.length
);

console.log(
  "APK download configured:",
  Boolean(downloadURL)
);
