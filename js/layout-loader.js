/*
 * Shared layout loader for the Kamila portfolio.
 * Supports navbar.html/footer.html in the project root OR inside /partials/.
 * Also loads the correct detail renderer for project and training pages.
 */
const layoutRoot = document;
const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
const activePage = currentFile === "project-detail.html"
  ? "projects"
  : currentFile === "training-detail.html"
    ? "skills"
    : (currentFile.replace(/\.html?$/, "") || "index");

function projectUrl(relativePath) {
  return new URL(relativePath, new URL("../", import.meta.url)).href;
}

async function loadPartial(hostId, candidates) {
  const host = layoutRoot.getElementById(hostId);
  if (!host) return;

  const attempts = [];
  for (const relativePath of candidates) {
    const url = projectUrl(relativePath);
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) {
        host.outerHTML = await response.text();
        return;
      }
      attempts.push(`${relativePath} (${response.status})`);
    } catch (error) {
      attempts.push(`${relativePath} (gagal diakses)`);
    }
  }

  throw new Error(
    `Partial untuk ${hostId} tidak ditemukan. Sudah dicoba: ${attempts.join(", ")}. ` +
    "Pastikan navbar.html/footer.html berada di folder utama proyek atau di folder partials."
  );
}

function setActiveNavigation() {
  layoutRoot.querySelectorAll("[data-nav-item]").forEach((item) => {
    const isActive = item.getAttribute("data-nav-item") === activePage;
    item.classList.toggle("active", isActive);

    const link = item.querySelector("[data-nav-link]");
    if (!link) return;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function setFooterYear() {
  const year = layoutRoot.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function loadScript(relativePath) {
  return new Promise((resolve, reject) => {
    const script = layoutRoot.createElement("script");
    script.src = projectUrl(relativePath);
    script.async = false;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Gagal memuat script: ${relativePath}`));
    layoutRoot.body.appendChild(script);
  });
}

try {
  await Promise.all([
    loadPartial("site-navbar", ["partials/navbar.html", "navbar.html"]),
    loadPartial("site-footer", ["partials/footer.html", "footer.html"])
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
  if (currentFile === "training-detail.html") {
    scripts.push("js/training-details.js?v=20261231-01");
  }

  for (const src of scripts) await loadScript(src);
  document.documentElement.classList.add("shared-layout-ready");
} catch (error) {
  console.error("[Portfolio layout]", error);
  const navbarHost = layoutRoot.getElementById("site-navbar");
  const footerHost = layoutRoot.getElementById("site-footer");
  const message = String(error && error.message ? error.message : "Terjadi kesalahan saat memuat layout.");
  [navbarHost, footerHost].filter(Boolean).forEach((host) => {
    host.innerHTML = `<div class="container py-3"><p class="text-danger mb-0">${message}</p></div>`;
  });
}
