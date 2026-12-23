/*
 * Kamila Portfolio | Project catalogue and reusable project detail renderer.
 * Edit project descriptions, documentation image paths, and public URLs here.
 * Logo paths follow the folder structure supplied for this update.
 */
(function () {
    "use strict";

    const projects = {
        cemmilz: {
            id: "cemmilz",
            period: "2025 · Proyek Perkuliahan",
            logo: "images/projects/logocemmilz.png",
            logoAlternates: ["images/projects/cemmilz/logocemmilz.png"],
            photos: [],
            links: [
                { label: "Laporan Proyek Cemmilz (PDF)", labelEn: "Cemmilz Project Report (PDF)", url: "https://drive.google.com/drive/folders/1MdCgkgrboooccZ59_t3FLMwcmE2-n1FS?usp=sharing2" },
                { label: "Instagram Cemmilz", labelEn: "Cemmilz on Instagram", url: "https://www.instagram.com/cemmilz.official/" },
                { label: "TikTok Cemmilz", labelEn: "Cemmilz on TikTok", url: "https://www.tiktok.com/@cemmilz.offifial?is_from_webapp=1&sender_device=pc" },
                { label: "Facebook Cemmilz", labelEn: "Cemmilz on Facebook", url: "https://www.facebook.com/share/1D5TnNuuCi/" },
                { label: "YouTube Cemmilz", labelEn: "Cemmilz on YouTube", url: "https://www.youtube.com/@cemmilz.official" }
            ],
            // Paste the LinkedIn post URL for this project here.
            documentationUrl: "https://lnkd.in/p/gsXjkWtx",
            en: {
                title: "Cemmilz Digital Marketing Project",
                category: "Digital Marketing & Social Media",
                short: "A collaborative digital marketing project covering social media channels, content planning, trend research, and performance monitoring.",
                overview: "A brand development and digital marketing project for Cemmilz, a mie lidi snack brand, with a focus on brand identity, content strategy, and social media management.",
                description: "As a team, we developed Cemmilz's brand identity through its logo, slogan, and packaging, then defined school and university students as the primary audience. The content plan used themes drawn from everyday situations, such as sharing snacks with friends and having a snack while working on assignments. Google Trends supported keyword and hashtag research, while Metricool was used to schedule posts and monitor activity across Instagram, TikTok, Facebook, and YouTube.",
                contribution: "This was a team project. The scope presented here reflects the team's collective work; the specific individual responsibilities can be added to the portfolio description once finalized.",
                activities: [
                    "Building and developing Cemmilz's presence on Instagram, TikTok, Facebook, and YouTube.",
                    "Preparing a content planner to organize topics, formats, and publishing schedules.",
                    "Using Google Trends to explore search interests and support content ideation.",
                    "Using Metricool to review social media activity and performance."
                ],
                outcome: "The links below showcase Cemmilz's brand development and digital marketing work.",
                galleryNote: "Add social media screenshots, content planner pages, campaign materials, Metricool reports, and Google Trends research images."
            },
            idID: {
                title: "Proyek Pemasaran Digital Cemmilz",
                category: "Pemasaran Digital & Media Sosial",
                short: "Proyek pemasaran digital kolaboratif yang mencakup kanal media sosial, perencanaan konten, riset tren, dan pemantauan performa.",
                overview: "Proyek pengembangan brand dan pemasaran digital untuk produk camilan mie lidi Cemmilz, dengan fokus pada identitas merek, strategi konten, dan pengelolaan media sosial.",
                description: "Dalam proyek tim ini, kami membangun identitas brand melalui perancangan logo, slogan, dan kemasan, lalu menentukan pelajar dan mahasiswa sebagai target audiens utama. Content planner disusun dengan tema yang dekat dengan keseharian audiens, seperti momen ngemil bersama teman dan menemani waktu mengerjakan tugas. Google Trends dimanfaatkan untuk riset keyword dan hashtag, sedangkan Metricool digunakan untuk menjadwalkan publikasi serta memantau aktivitas akun Instagram, TikTok, Facebook, dan YouTube.",
                contribution: "Proyek ini dikerjakan secara berkelompok. Cakupan yang ditampilkan merupakan hasil kerja tim; uraian tanggung jawab individu dapat ditambahkan setelah pembagian kontribusi pribadi difinalisasi.",
                activities: [
                    "Membangun dan mengembangkan kehadiran Cemmilz di Instagram, TikTok, Facebook, dan YouTube.",
                    "Menyusun content planner untuk mengatur topik, format, dan jadwal publikasi.",
                    "Menggunakan Google Trends untuk menelusuri minat pencarian dan mendukung pencarian ide konten.",
                    "Menggunakan Metricool untuk meninjau aktivitas dan performa media sosial."
                ],
                outcome: "Laporan dan kanal berikut memuat hasil pengembangan brand serta pemasaran digital Cemmilz.",
                galleryNote: "Tambahkan screenshot media sosial, halaman content planner, materi kampanye, laporan Metricool, dan riset Google Trends."
            }
        },
        toktok: {
            id: "toktok",
            period: "Sep – Nov 2026 · Proyek Perkuliahan",
            logo: "images/projects/logotoktok.png",
            logoAlternates: ["images/projects/toktok/logotoktok.png"],
            photos: [],
            links: [
                { label: "Laporan Proyek TokTok Bumbu Dapur (PDF)", labelEn: "TokTok Bumbu Dapur Project Report (PDF)", url: "https://drive.google.com/drive/folders/17WrTSzwqbjzbjTIufkiQOMas2tE7p-zK?usp=sharing" },
                { label: "TikTok Shop TokTok Bumbu Dapur", labelEn: "TokTok Bumbu Dapur on TikTok Shop", url: "https://www.tiktok.com/@toktok.bumbudapur?_r=1&_t=ZS-9AoQFEukVEa" },
                { label: "Shopee TokTok Bumbu Dapur", labelEn: "TokTok Bumbu Dapur on Shopee", url: "https://shopee.co.id/shop/1932778792?uls_trackid=57edu3i000eh&utm_content=4Gk2iVmRcDLP1ZuWoRoyCTfdFbzX" }
            ],
            // Paste the LinkedIn post URL for this project here.
            documentationUrl: "https://lnkd.in/p/gJB85a_W",
            en: {
                title: "TokTok Bumbu Dapur",
                category: "E-commerce Development & Product Promotion",
                short: "A team project to develop TokTok Bumbu Dapur's e-commerce presence on TikTok Shop and Shopee, supported by product assets and promotional content.",
                overview: "A digital marketing and e-commerce development project for TokTok Bumbu Dapur, an Indonesian food business, focused on expanding its online product information and sales channels.",
                description: "TokTok offers rebon shrimp terasi powder and three ready-to-use seasoning varieties: red, yellow, and white. The team developed digital channels to help prospective customers discover the products and access online purchasing options. The work included an e-commerce website as an information and product-catalog hub, storefront development on Shopee and TikTok Shop, product presentation assets, and five AI-assisted promotional videos featuring the seasonings, rebon shrimp terasi, and package unboxing.",
                contribution: "This was a collaborative team project. The description below covers the team's project scope; individual responsibilities should be specified separately according to the work personally handled.",
                activities: [
                    "Developing the TokTok Bumbu Dapur storefront presence on TikTok Shop and Shopee.",
                    "Preparing and arranging e-commerce assets to support product and store presentation.",
                    "Supporting product presentation, including visual identity and product-label materials.",
                    "Producing promotional video content to introduce the products across digital channels."
                ],
                outcome: "The links below showcase TokTok Bumbu Dapur's e-commerce development and promotional work.",
                galleryNote: "Add marketplace screenshots, product images, label designs, store assets, workshop documentation, and promotional video stills."
            },
            idID: {
                title: "TokTok Bumbu Dapur",
                category: "Pengembangan E-commerce & Promosi Produk",
                short: "Proyek tim untuk mengembangkan kehadiran e-commerce TokTok Bumbu Dapur di TikTok Shop dan Shopee, didukung aset produk dan konten promosi.",
                overview: "Proyek pengembangan pemasaran dan penjualan digital untuk UMKM TokTok Bumbu Dapur melalui website e-commerce, marketplace, dan materi promosi produk.",
                description: "TokTok merupakan UMKM yang menawarkan terasi powder udang rebon serta tiga varian bumbu dasar, yaitu merah, kuning, dan putih. Dalam proyek tim ini, kami mengembangkan kanal digital agar calon pelanggan lebih mudah mengenal produk dan mengakses pembelian secara online. Pekerjaan mencakup pengembangan website e-commerce sebagai pusat informasi dan katalog, pengembangan toko di Shopee dan TikTok Shop, penyiapan aset visual serta informasi produk, dan produksi lima video promosi berbasis AI yang mengangkat produk bumbu dasar, terasi udang rebon, hingga unboxing paket TOKTOK.",
                contribution: "Proyek ini dikerjakan secara kolaboratif bersama tim. Uraian berikut menjelaskan cakupan proyek tim; tanggung jawab individu sebaiknya dirinci terpisah sesuai pekerjaan yang benar-benar lu tangani.",
                activities: [
                    "Mengembangkan kehadiran toko TokTok Bumbu Dapur di TikTok Shop dan Shopee.",
                    "Menyiapkan dan menata aset e-commerce untuk mendukung tampilan produk dan toko.",
                    "Mendukung penyajian produk, termasuk identitas visual dan materi label produk.",
                    "Membuat konten video promosi untuk memperkenalkan produk melalui kanal digital."
                ],
                outcome: "Dokumen dan kanal berikut menampilkan hasil pengembangan e-commerce dan promosi TokTok Bumbu Dapur.",
                galleryNote: "Tambahkan screenshot marketplace, foto produk, desain label, aset toko, dokumentasi workshop, dan cuplikan video promosi."
            }
        },
        promosiprodi: {
            id: "promosiprodi",
            period: "Proyek Perkuliahan",
            logo: "images/projects/logoprodi.png",
            logoAlternates: ["images/projects/promosiprodi/logoprodi.png"],
            photos: [],
            links: [
                { label: "Video Promosi Program Studi (YouTube)", labelEn: "Study Program Promotional Video (YouTube)", url: "https://youtube.com/shorts/P5_2ZqWMxNA?si=netMD4DFQfPatTmj" }
            ],
            // Paste the LinkedIn post URL for this project here.
            documentationUrl: "",
            en: {
                title: "Study Program Promotional Video",
                category: "Video Production & Content Creation",
                short: "A team-produced promotional video, developed from the initial concept and production process through editing and copywriting.",
                overview: "A collaborative video-production project to introduce the study program through promotional audiovisual content prepared for digital publication.",
                description: "The team developed the initial idea and promotional direction, planned and carried out the video shoot, and edited the footage into the final video. Supporting copywriting and captions were also prepared for publication, bringing the creative, production, and post-production stages together in one content project.",
                contribution: "The video was produced as a team project. The team's workflow covered ideation, video shooting, editing, and supporting copy. Individual responsibilities can be specified separately based on each member's actual role.",
                activities: [
                    "Developing the initial idea and promotional content direction.",
                    "Planning and carrying out video shooting for the promotional material.",
                    "Editing and assembling the footage into the final promotional video.",
                    "Preparing supporting copywriting and captions for publication."
                ],
                outcome: "The video below is the final promotional content produced for the Digital Business study program.",
                galleryNote: "Add behind-the-scenes photos, production documentation, selected video frames, and screenshots of the published YouTube video."
            },
            idID: {
                title: "Video Promosi Program Studi",
                category: "Produksi Video & Pembuatan Konten",
                short: "Video promosi yang diproduksi bersama tim, mulai dari pengembangan ide dan proses produksi hingga editing dan copywriting.",
                overview: "Proyek produksi video kolaboratif untuk memperkenalkan program studi melalui konten audiovisual yang disiapkan untuk publikasi digital.",
                description: "Proses kerja tim dimulai dari pengembangan ide dan penentuan arah konten promosi, kemudian dilanjutkan dengan perencanaan serta pengambilan gambar. Footage yang terkumpul disunting menjadi video akhir, sementara copywriting dan caption disiapkan sebagai materi pendukung publikasi. Dengan demikian, proyek ini mencakup rangkaian proses kreatif, produksi, hingga pascaproduksi konten.",
                contribution: "Video ini diproduksi sebagai proyek tim. Alur kerja tim mencakup pengembangan ide, pengambilan video, editing, dan penyusunan copy pendukung. Tanggung jawab individu dapat dirinci sesuai peran nyata setiap anggota.",
                activities: [
                    "Mengembangkan ide awal dan arah konten promosi.",
                    "Merencanakan dan melaksanakan pengambilan video untuk materi promosi.",
                    "Menyunting dan merangkai footage menjadi video promosi akhir.",
                    "Menyusun copywriting dan caption pendukung untuk publikasi."
                ],
                outcome: "Video berikut merupakan hasil akhir produksi konten promosi Program Studi Bisnis Digital.",
                galleryNote: "Tambahkan foto di balik layar, dokumentasi produksi, cuplikan frame video, dan screenshot video YouTube yang telah dipublikasikan."
            }
        }
    };

    const labels = {
        en: {
            view: "Click to explore this project",
            detail: "View project details",
            back: "Back to all projects",
            overview: "Project Overview",
            results: "Project Results",
            documentationTitle: "Project Documentation",
            documentationText: "Project activities and updates are documented in the LinkedIn post.",
            documentationLink: "View documentation on LinkedIn",
            documentationPending: "LinkedIn post link has not been added yet.",
            noLinks: "Project report, social media, marketplace, or video links will appear here when added.",
            invalid: "This project could not be found.",
            return: "Back to Projects"
        },
        id: {
            view: "Klik untuk melihat detail proyek",
            detail: "Lihat detail proyek",
            back: "Kembali ke semua proyek",
            overview: "Ringkasan Proyek",
            results: "Hasil Proyek",
            documentationTitle: "Dokumentasi Proyek",
            documentationText: "Dokumentasi proses dan hasil proyek dapat dilihat melalui postingan LinkedIn.",
            documentationLink: "Lihat dokumentasi di LinkedIn",
            documentationPending: "Tautan postingan LinkedIn belum ditambahkan.",
            noLinks: "Tautan laporan, media sosial, marketplace, atau video proyek akan ditampilkan di sini setelah ditambahkan.",
            invalid: "Proyek tidak ditemukan.",
            return: "Kembali ke Proyek"
        }
    };

    function currentLanguage() {
        return document.documentElement.lang === "en" ? "en" : "id";
    }

    function escapeHtml(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
        });
    }

    function projectUrl(id, language) {
        return "project-detail.html?project=" + encodeURIComponent(id) + "&lang=" + encodeURIComponent(language);
    }

    function validPublicUrl(value) {
        return /^https?:\/\//i.test(String(value || "").trim());
    }

    // Try the flat folder paths supplied for this portfolio first, then the nested-folder paths.
    function logoCandidates(project) {
        const candidates = [project.logo].concat(project.logoAlternates || []);
        return Array.from(new Set(candidates.filter(function (path) {
            return typeof path === "string" && path.trim().length > 0;
        })));
    }

    function logoImageMarkup(project, title, className) {
        const candidates = logoCandidates(project);
        const firstPath = candidates[0] || "";
        return `<img class="${className}" src="${escapeHtml(firstPath)}" data-logo-candidates="${escapeHtml(JSON.stringify(candidates))}" alt="${escapeHtml(title)} logo" loading="lazy" decoding="async" />`;
    }

    function attachLogoFallbacks(root, selector) {
        if (!root) return;
        root.querySelectorAll(selector).forEach(function (image) {
            let candidates = [];
            try {
                candidates = JSON.parse(image.getAttribute("data-logo-candidates") || "[]");
            } catch (error) {
                candidates = [];
            }

            const current = image.getAttribute("src");
            let nextIndex = Math.max(1, candidates.indexOf(current) + 1);

            function tryNextPath() {
                if (nextIndex < candidates.length) {
                    image.src = candidates[nextIndex++];
                    return;
                }
                image.style.display = "none";
                if (image.parentElement) image.parentElement.classList.add("is-placeholder");
            }

            image.addEventListener("error", tryNextPath);
            // Covers a cached failed image whose error event happened before the listener attached.
            if (image.complete && image.naturalWidth === 0) tryNextPath();
        });
    }

    function renderCards(language) {
        const grid = document.getElementById("projects-grid");
        if (!grid) return;
        const label = labels[language];

        grid.innerHTML = Object.keys(projects).map(function (id) {
            const project = projects[id];
            const content = project[language === "en" ? "en" : "idID"];
            return `
        <a class="project-entry-card" href="${projectUrl(id, language)}" aria-label="${escapeHtml(label.view)}: ${escapeHtml(content.title)}">
          <div class="project-entry-card__top">
            <span class="project-entry-card__logo-wrap">
              ${logoImageMarkup(project, content.title, "project-entry-card__logo")}
              <span class="project-entry-card__logo-fallback" aria-hidden="true">${escapeHtml(content.title.slice(0, 1))}</span>
            </span>
            <span class="project-entry-card__category">${escapeHtml(content.category)}</span>
          </div>
          <div class="project-entry-card__body">
            <span class="project-entry-card__period">${escapeHtml(project.period)}</span>
            <h3>${escapeHtml(content.title)}</h3>
            <p>${escapeHtml(content.short)}</p>
            <span class="project-entry-card__cta">${escapeHtml(label.detail)} <span aria-hidden="true">↗</span></span>
          </div>
          <span class="project-entry-card__hover-hint">${escapeHtml(label.view)} <span aria-hidden="true">↗</span></span>
        </a>`;
        }).join("");

        attachLogoFallbacks(grid, ".project-entry-card__logo");
    }

    function renderLinks(project, language, label) {
        const entries = (project.links || []).filter(function (item) { return validPublicUrl(item.url); });
        if (!entries.length) {
            return `<div class="project-links-empty">${escapeHtml(label.noLinks)}</div>`;
        }
        return `<div class="project-evidence-links">${entries.map(function (item) {
            const text = language === "en" ? (item.labelEn || item.label) : item.label;
            return `<a class="project-evidence-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)} <span aria-hidden="true">↗</span></a>`;
        }).join("")}</div>`;
    }

    function renderDocumentation(project, language, label) {
        const url = String(project.documentationUrl || "").trim();
        const isAvailable = validPublicUrl(url);
        const cardContent = `
          <span class="project-documentation-kicker">LinkedIn</span>
          <span class="project-documentation-copy">
            <strong>${escapeHtml(label.documentationTitle)}</strong>
            <span>${escapeHtml(label.documentationText)}</span>
          </span>
          <span class="project-documentation-action">${escapeHtml(isAvailable ? label.documentationLink : label.documentationPending)}${isAvailable ? ' <span aria-hidden="true">↗</span>' : ''}</span>`;

        if (isAvailable) {
            return `<a class="project-documentation-card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${cardContent}</a>`;
        }

        return `<div class="project-documentation-card is-pending" aria-disabled="true">${cardContent}</div>`;
    }

    function renderDetail(language) {
        const root = document.getElementById("project-detail-content");
        if (!root) return;
        const params = new URLSearchParams(window.location.search);
        const id = params.get("project");
        const project = projects[id];
        const label = labels[language];
        const backLink = document.getElementById("project-back-link");
        const backLabel = document.getElementById("project-back-label");
        if (backLink) backLink.href = "projects.html?lang=" + language;
        if (backLabel) backLabel.textContent = label.back;

        if (!project) {
            document.getElementById("project-page-heading").textContent = label.invalid;
            root.innerHTML = `<div class="project-detail-empty"><p>${escapeHtml(label.invalid)}</p><a class="btn btn-primary" href="projects.html?lang=${language}">${escapeHtml(label.return)}</a></div>`;
            return;
        }

        const content = project[language === "en" ? "en" : "idID"];
        document.title = content.title + " | Siti Kamila Portfolio";
        document.getElementById("project-page-heading").textContent = content.title;
        document.getElementById("project-page-category").textContent = content.category;
        document.getElementById("project-period").textContent = project.period || "";

        const logoBlock = `<div class="project-detail-brand">
      <span class="project-detail-brand__logo">${logoImageMarkup(project, content.title, "project-detail-brand__image")}</span>
      <div><span class="project-detail-kicker">${escapeHtml(content.category)}</span><h2>${escapeHtml(content.title)}</h2><p>${escapeHtml(project.period || "")}</p></div>
    </div>`;

        root.innerHTML = `
      ${logoBlock}
      <div class="project-detail-grid">
        <section class="portfolio-card project-detail-card">
          <h2>${escapeHtml(label.overview)}</h2>
          <p class="project-overview-lead">${escapeHtml(content.overview)}</p>
          <p class="project-overview-description">${escapeHtml(content.description || "")}</p>
        </section>
        <section class="portfolio-card project-detail-card project-results-card">
          <h2>${escapeHtml(label.results)}</h2>
          <p>${escapeHtml(content.outcome)}</p>
          <div class="project-results-links">${renderLinks(project, language, label)}</div>
          ${renderDocumentation(project, language, label)}
        </section>
      </div>`;

        attachLogoFallbacks(root, ".project-detail-brand__image");
    }

    function render(language) { renderCards(language); renderDetail(language); }
    document.addEventListener("portfolio:languagechange", function (event) {
        render(event.detail && event.detail.language ? event.detail.language : currentLanguage());
    });
    render(currentLanguage());
})();
