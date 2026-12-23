/*
 * Shared layout loader for the Kamila portfolio.
 * Loads navbar/footer partials first, then the existing JavaScript files in order.
 * Keep this as a module script: top-level await ensures the layout is present
 * before the page's normal DOMContentLoaded handlers run.
 */
const layoutRoot = document;
const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
const activePage = currentFile === "project-detail.html" ? "projects" :
  currentFile.replace(/\.html?$/, "") || "index";

async function loadPartial(hostId, filePath) {
  const host = layoutRoot.getElementById(hostId);
  if (!host) return;

  const response = await fetch(filePath, { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Tidak dapat memuat ${filePath} (${response.status}).`);
  }

  host.outerHTML = await response.text();
}

function setActiveNavigation() {
  layoutRoot.querySelectorAll("[data-nav-item]").forEach((item) => {
    const isActive = item.getAttribute("data-nav-item") === activePage;
    item.classList.toggle("active", isActive);

    const link = item.querySelector("[data-nav-link]");
    if (!link) return;

    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function setFooterYear() {
  const year = layoutRoot.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = layoutRoot.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Gagal memuat script: ${src}`));
    layoutRoot.body.appendChild(script);
  });
}

try {
  await Promise.all([
    loadPartial("site-navbar", "partials/navbar.html"),
    loadPartial("site-footer", "partials/footer.html")
  ]);

  setActiveNavigation();
  setFooterYear();

  const scripts = [
    "js/jquery.min.js",
    "js/jquery-migrate-3.0.1.min.js",
    "js/popper.min.js",
    "js/bootstrap.min.js",
    "js/jquery.easing.1.3.js",
    "js/jquery.waypoints.min.js",
    "js/jquery.stellar.min.js",
    "js/owl.carousel.min.js",
    "js/jquery.magnific-popup.min.js",
    "js/aos.js",
    "js/jquery.animateNumber.min.js",
    "js/scrollax.min.js",
    "js/main.js",
    "js/translations.js"
  ];

  if (currentFile === "projects.html" || currentFile === "project-detail.html") {
    scripts.push("js/project-details.js");
  }

  for (const src of scripts) {
    await loadScript(src);
  }

  document.documentElement.classList.add("shared-layout-ready");
} catch (error) {
  console.error("[Portfolio layout]", error);

  const navbarHost = layoutRoot.getElementById("site-navbar");
  const footerHost = layoutRoot.getElementById("site-footer");

  [navbarHost, footerHost].filter(Boolean).forEach((host) => {
    host.innerHTML = `<div class="container py-3"><p class="text-danger mb-0">${error.message}</p></div>`;
  });
}
