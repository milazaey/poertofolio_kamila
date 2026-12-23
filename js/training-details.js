/*
 * Reusable training and certificate detail page.
 * To attach a supporting document, set certificateUrl for the relevant training.
 * Local file example (store the PDF in the project-root documents/ folder):
 * certificateUrl: "documents/davinci-beginner-certificate.pdf"
 * Google Drive example (share permission: Anyone with the link - Viewer):
 * certificateUrl: "https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
 */
(function () {
    "use strict";

    const trainings = {
        "davinci-beginner": {
            year: "2026",
            provider: "Blackmagic Design",
            certificateType: {
                en: "Certificate of Completion",
                id: "Sertifikat Penyelesaian"
            },
            certificateUrl: "",
            en: {
                title: "DaVinci Resolve Beginner Training",
                category: "Beginner Training",
                overview: "A completed beginner-level training in DaVinci Resolve that established foundational familiarity with the editing workspace and the overall post-production workflow.",
                description: "The training provided an introduction to the DaVinci Resolve environment and the basic stages of a post-production workflow. It serves as a foundation for developing more advanced video-editing skills.",
                topicsTitle: "Training Overview",
                topics: [
                    "Getting familiar with the DaVinci Resolve workspace.",
                    "Understanding the basic stages of post-production.",
                    "Building a foundation for a structured video-editing workflow."
                ],
                evidenceTitle: "Certificate Evidence",
                evidenceText: "The certificate document can be attached here so visitors can review the supporting proof of completion.",
                missingDocument: "No certificate file has been linked yet. Add the document path in training-details.js when it is ready.",
                certificateButton: "View Certificate"
            },
            id: {
                title: "Pelatihan Dasar DaVinci Resolve",
                category: "Pelatihan Tingkat Pemula",
                overview: "Pelatihan tingkat pemula DaVinci Resolve yang telah diselesaikan untuk membangun pemahaman dasar mengenai area kerja penyuntingan dan alur kerja pascaproduksi.",
                description: "Pelatihan ini memberikan pengenalan terhadap lingkungan kerja DaVinci Resolve serta tahapan dasar dalam proses pascaproduksi. Materinya menjadi fondasi untuk mengembangkan kemampuan penyuntingan video ke tingkat berikutnya.",
                topicsTitle: "Gambaran Materi",
                topics: [
                    "Mengenali area kerja DaVinci Resolve.",
                    "Memahami tahapan dasar dalam proses pascaproduksi.",
                    "Membangun pemahaman awal terhadap alur kerja penyuntingan video."
                ],
                evidenceTitle: "Bukti Sertifikat",
                evidenceText: "Dokumen sertifikat dapat dilampirkan di bagian ini agar pengunjung dapat melihat bukti penyelesaian pelatihan.",
                missingDocument: "Dokumen sertifikat belum ditautkan. Tambahkan lokasi file pada training-details.js setelah dokumennya siap.",
                certificateButton: "Lihat Sertifikat"
            }
        },
        "davinci-editing": {
            year: "2026",
            provider: "Blackmagic Design",
            certificateType: {
                en: "Training",
                id: "Pelatihan"
            },
            certificateUrl: "",
            en: {
                title: "DaVinci Resolve Editing Training",
                category: "Video Editing Training",
                overview: "Training focused on the practical editing workflow in DaVinci Resolve, from arranging footage on the timeline to preparing a finished project for delivery.",
                description: "The training covers the core steps used to assemble and refine video edits, with attention to timeline organization, trimming, transitions, and the final project-delivery process.",
                topicsTitle: "Training Coverage",
                topics: [
                    "Working with clips and arranging them on the timeline.",
                    "Trimming and refining clip sequences.",
                    "Applying transitions and maintaining editing flow.",
                    "Preparing and delivering the finished project."
                ],
                evidenceTitle: "Supporting Document",
                evidenceText: "A course certificate or other supporting training document can be attached here when available.",
                missingDocument: "No supporting document has been linked yet. Add the file path in training-details.js when ready.",
                certificateButton: "View Training Document"
            },
            id: {
                title: "Pelatihan Penyuntingan DaVinci Resolve",
                category: "Pelatihan Penyuntingan Video",
                overview: "Pelatihan yang berfokus pada alur kerja penyuntingan video menggunakan DaVinci Resolve, mulai dari menyusun footage pada timeline hingga menyiapkan proyek akhir.",
                description: "Materi pelatihan mencakup tahapan utama dalam menyusun dan menyempurnakan hasil penyuntingan video, dengan perhatian pada pengaturan timeline, trimming, transisi, serta proses penyelesaian dan penyerahan proyek.",
                topicsTitle: "Cakupan Materi",
                topics: [
                    "Mengelola klip dan menyusunnya pada timeline.",
                    "Melakukan trimming dan merapikan urutan klip.",
                    "Menggunakan transisi dan menjaga alur penyuntingan.",
                    "Menyiapkan dan mengekspor hasil akhir proyek."
                ],
                evidenceTitle: "Dokumen Pendukung",
                evidenceText: "Sertifikat kursus atau dokumen pendukung pelatihan dapat ditambahkan di bagian ini ketika sudah tersedia.",
                missingDocument: "Belum ada dokumen pendukung yang ditautkan. Tambahkan lokasi file pada training-details.js setelah siap.",
                certificateButton: "Lihat Dokumen Pelatihan"
            }
        },
        "davinci-colorist": {
            year: "2026",
            provider: "Blackmagic Design",
            certificateType: {
                en: "Training",
                id: "Pelatihan"
            },
            certificateUrl: "",
            en: {
                title: "DaVinci Resolve Colorist Training",
                category: "Color Correction & Grading Training",
                overview: "Training focused on color correction and grading in DaVinci Resolve, with an emphasis on refining the visual appearance and consistency of video footage.",
                description: "The training explores color adjustments, shot matching, and the process of refining the overall visual look so that footage feels more consistent and intentional.",
                topicsTitle: "Training Coverage",
                topics: [
                    "Understanding the color-correction and grading workflow.",
                    "Adjusting image color and tonal appearance.",
                    "Matching shots for greater visual consistency.",
                    "Refining the overall look of the footage."
                ],
                evidenceTitle: "Supporting Document",
                evidenceText: "A course certificate or other supporting training document can be attached here when available.",
                missingDocument: "No supporting document has been linked yet. Add the file path in training-details.js when ready.",
                certificateButton: "View Training Document"
            },
            id: {
                title: "Pelatihan Colorist DaVinci Resolve",
                category: "Pelatihan Koreksi & Grading Warna",
                overview: "Pelatihan yang berfokus pada koreksi warna dan color grading menggunakan DaVinci Resolve, dengan penekanan pada penyempurnaan tampilan visual dan konsistensi footage.",
                description: "Materi pelatihan membahas penyesuaian warna, pencocokan tampilan antar-shot, serta proses menyempurnakan tampilan visual secara keseluruhan agar footage terlihat lebih konsisten dan terarah.",
                topicsTitle: "Cakupan Materi",
                topics: [
                    "Memahami alur kerja koreksi warna dan color grading.",
                    "Menyesuaikan warna dan tonal gambar.",
                    "Mencocokkan tampilan antar-shot agar lebih konsisten.",
                    "Menyempurnakan tampilan visual akhir footage."
                ],
                evidenceTitle: "Dokumen Pendukung",
                evidenceText: "Sertifikat kursus atau dokumen pendukung pelatihan dapat ditambahkan di bagian ini ketika sudah tersedia.",
                missingDocument: "Belum ada dokumen pendukung yang ditautkan. Tambahkan lokasi file pada training-details.js setelah siap.",
                certificateButton: "Lihat Dokumen Pelatihan"
            }
        }
    };

    const labels = {
        en: {
            pageTitle: "Training Details | Siti Kamila Portfolio",
            heroTitle: "Training Details",
            heroSubtitle: "Certifications & Training",
            back: "Back to Certifications & Training",
            overview: "Training Overview",
            missing: "This training could not be found.",
            return: "Back to Skills"
        },
        id: {
            pageTitle: "Detail Pelatihan | Portofolio Siti Kamila",
            heroTitle: "Detail Pelatihan",
            heroSubtitle: "Sertifikasi & Pelatihan",
            back: "Kembali ke Sertifikasi & Pelatihan",
            overview: "Ringkasan Pelatihan",
            missing: "Detail pelatihan tidak ditemukan.",
            return: "Kembali ke Keahlian"
        }
    };

    function escapeHtml(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
            return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
        });
    }

    function isSafeDocumentUrl(value) {
        const url = String(value || "").trim();
        if (/^https?:\/\//i.test(url)) return true;
        return /^(?!\/)(?!.*\.\.)[\w./-]+\.(pdf|png|jpe?g|webp)$/i.test(url);
    }

    function render(language) {
        const lang = language === "en" ? "en" : "id";
        const label = labels[lang];
        const params = new URLSearchParams(window.location.search);
        const id = params.get("training");
        const training = trainings[id];
        const root = document.getElementById("training-detail-content");
        const heading = document.getElementById("training-page-heading");
        const subtitle = document.getElementById("training-page-subtitle");
        const backLabel = document.getElementById("training-back-label");
        const backLink = document.getElementById("training-back-link");
        const period = document.getElementById("training-period");

        document.title = label.pageTitle;
        if (heading) heading.textContent = training ? training[lang].title : label.missing;
        if (subtitle) subtitle.textContent = label.heroSubtitle;
        if (backLabel) backLabel.textContent = label.back;
        if (backLink) backLink.href = "skills.html?lang=" + lang + "#certifications-section";

        if (!root) return;
        if (!training) {
            if (period) period.textContent = "";
            root.innerHTML = `<div class="training-detail-empty"><p>${escapeHtml(label.missing)}</p><a class="training-back-link" href="skills.html?lang=${lang}#certifications-section">${escapeHtml(label.return)}</a></div>`;
            return;
        }

        const content = training[lang];
        const certificateType = training.certificateType[lang];
        const hasDocument = isSafeDocumentUrl(training.certificateUrl);
        if (period) period.textContent = training.year;

        const certificateMarkup = hasDocument
            ? `<a class="training-certificate-link" href="${escapeHtml(training.certificateUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(content.certificateButton)} <span aria-hidden="true">↗</span></a>`
            : `<div class="training-certificate-empty">${escapeHtml(content.missingDocument)}</div>`;

        root.innerHTML = `
          <div class="training-detail-brand">
            <span class="training-detail-brand__mark">
              <img src="https://cdn.simpleicons.org/davinciresolve" alt="Logo DaVinci Resolve"
                width="42" height="42" loading="lazy" decoding="async">
            </span>
            <div>
              <span class="training-detail-kicker">${escapeHtml(content.category)}</span>
              <h2>${escapeHtml(content.title)}</h2>
              <p>${escapeHtml(training.provider)} · ${escapeHtml(certificateType)}</p>
            </div>
          </div>
          <div class="training-detail-grid">
            <article class="training-detail-card">
              <h2>${escapeHtml(label.overview)}</h2>
              <p class="training-detail-lead">${escapeHtml(content.overview)}</p>
              <p class="training-detail-description">${escapeHtml(content.description)}</p>
              <h3>${escapeHtml(content.topicsTitle)}</h3>
              <ul class="training-topic-list">${content.topics.map(function (topic) { return `<li>${escapeHtml(topic)}</li>`; }).join("")}</ul>
            </article>
            <aside class="training-detail-card training-evidence-card">
              <h2>${escapeHtml(content.evidenceTitle)}</h2>
              <p>${escapeHtml(content.evidenceText)}</p>
              ${certificateMarkup}
            </aside>
          </div>`;
    }

    render(document.documentElement.lang);
    document.addEventListener("portfolio:languagechange", function (event) {
        render(event.detail && event.detail.language ? event.detail.language : document.documentElement.lang);
    });
})();
