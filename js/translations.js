/*
 * Bilingual content for the Kamila portfolio.
 * Default language: Indonesian. Selected language is remembered in localStorage.
 */
(function () {
  "use strict";

  const translations = {
    "en": {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.menu": "Menu",
      "footer.connect_title": "Let's connect",
      "footer.connect_text": "Have a project, collaboration, or opportunity in mind? Get in touch.",
      "footer.contact_button": "Contact me",
      "footer.explore_title": "Explore",
      "footer.focus_title": "Professional focus",
      "footer.focus_content": "Content Creation",
      "footer.focus_social": "Social Media Management",
      "footer.focus_video": "Video Editing",
      "footer.copyright": " Siti Kamila. All rights reserved.",
      "page.home.title": "Home | Personal Portfolio",
      "page.home.description": "Personal portfolio focused on content creation, social media management, and video editing.",
      "home.hello": "Hello!",
      "home.name": "I'm <span>Kamila</span>",
      "home.specialization": "Content Creator · Social Media Manager · Video Editor",
      "home.about_button": "About Me",
      "home.work_button": "View My Projects",
      "home.focus.big": "Focus",
      "home.focus.title": "What I Do",
      "home.focus.description": "A quick overview of the three areas at the center of my portfolio.",
      "home.card.content.title": "Content Creation",
      "home.card.content.text": "Developing content ideas and turning them into engaging visual and written content.",
      "home.card.social.title": "Social Media Management",
      "home.card.social.text": "Planning, managing, publishing, and reviewing content across social media accounts.",
      "home.card.video.title": "Video Editing",
      "home.card.video.text": "Editing video content with attention to pacing, story, visuals, and sound.",
      "home.explore_skills": "Explore My Skills",
      "page.about.title": "About | Personal Portfolio",
      "page.about.description": "Personal biography, educational background, and relevant experience.",
      "about.header.title": "About Me",
      "about.header.subtitle": "Profile & Background",
      "about.bio.big": "About",
      "about.bio.title": "Biography",
      "about.bio.text": "I am a Digital Business student at Politeknik Negeri Jember. My academic interests sit at the intersection of business, technology, and creative communication. I enjoy exploring how ideas can be shaped into clear, engaging experiences for digital audiences.",
      "about.info.name.label": "Name:",
      "about.info.name.value": "Siti Kamila",
      "about.info.program.label": "Program:",
      "about.info.program.value": "Digital Business",
      "about.info.institution.label": "Institution:",
      "about.info.institution.value": "Politeknik Negeri Jember",
      "about.info.email.label": "Email:",
      "about.info.email.value": "milazaey@gmail.com",
      "about.resume.big": "Background",
      "about.resume.title": "Education & Experience",
      "about.resume.description": "A brief overview of my educational background and relevant experience.",
      "about.education.title": "Education",
      "about.education.description": "My formal education, from senior high school to my current studies.",
      "about.education.college.period": "[Start year] – Present",
      "about.education.college.program": "Digital Business",
      "about.education.college.institution": "Politeknik Negeri Jember",
      "about.education.college.description": "Currently pursuing a degree in Digital Business.",
      "about.education.highschool.period": "[Start year] – [Graduation year]",
      "about.education.highschool.level": "Senior High School",
      "about.education.highschool.institution": "[High school name]",
      "about.education.highschool.description": "Completed upper secondary education.",
      "about.experience.title": "Experience",
      "about.experience.description": "An overview of my independent creative work and committee involvement.",
      "about.experience.affiliate.period": "[Start Month Year] – Present",
      "about.experience.affiliate.title": "Affiliate Content Creator",
      "about.experience.affiliate.organization": "Independent",
      "about.experience.affiliate.description": "Creating product-focused promotional content for digital platforms, from developing ideas and filming to video editing and caption writing.",
      "about.experience.committee.period": "September 2026",
      "about.experience.committee.name": "World Rivers Day – Sarka Space",
      "about.experience.committee.role": "Media Division Member",
      "about.experience.committee.description": "Contributed as a Media Division member for the World Rivers Day committee event organized by Sarka Space.",
      "about.experience.practical.period": "[Month Year] – Present",
      "about.experience.practical.title": "Social Media & Content Assistant",
      "about.experience.practical.organization": "[Cafe & Playground Name]",
      "about.experience.practical.description": "[Describe the social media and content production responsibilities actually carried out.]",
      "about.resume.projects": "View Projects",
      "page.skills.title": "Skills | Personal Portfolio",
      "page.skills.description": "Creative skills, digital tools, platforms, and professional training.",
      "skills.header.title": "Skills",
      "skills.header.subtitle": "Expertise, Tools & Training",
      "skills.expertise.big": "Skills",
      "skills.expertise.title": "Areas of Expertise",
      "skills.expertise.description": "My skills are organized around content development, social media operations, and video production.",
      "skills.content.title": "Content Creation",
      "skills.content.list": "Content ideation<br>Content planning<br>Creative concepts<br>Copywriting and captions<br>Visual storytelling<br>Content adaptation",
      "skills.social.title": "Social Media Management",
      "skills.social.list": "Account management<br>Content calendars<br>Scheduling and publishing<br>Audience engagement<br>SEO / SMO fundamentals<br>Performance monitoring",
      "skills.video.title": "Video Editing",
      "skills.video.list": "Video cutting and assembly<br>Short-form video editing<br>Transitions and pacing<br>Audio editing<br>Color correction<br>Visual storytelling",
      "skills.tools.title": "Tools & Platforms",
      "skills.tools.description": "A selection of software, social platforms, and research tools that support my content workflow.",
      "skills.tools.video": "<strong>Video & Design:</strong> [Add your editing and design tools]",
      "skills.tools.social": "<strong>Social Platforms:</strong> [Add the platforms you manage]",
      "skills.tools.analytics": "<strong>Analytics & Planning:</strong> [Add your analytics and scheduling tools]",
      "skills.tools.big": "Tools",
      "skills.tools.software.eyebrow": "SOFTWARE",
      "skills.tools.software.heading": "Video Editing",
      "skills.tools.status.current": "Currently used",
      "skills.tools.davinci.description": "Primary software for video editing and post-production.",
      "skills.tools.platforms.eyebrow": "PUBLISHING CHANNELS",
      "skills.tools.platforms.heading": "Social Media Platforms",
      "skills.tools.platforms.description": "Platforms for content publishing, audience interaction, and distribution.",
      "skills.tools.planning.eyebrow": "WORKFLOW",
      "skills.tools.planning.heading": "Planning & Trend Research",
      "skills.tools.notion.description": "Content planning, task organization, and idea management.",
      "skills.tools.trends.description": "Exploring search interest and emerging topics for content ideas.",
      "skills.tools.socialAnalytics.eyebrow": "SOCIAL PERFORMANCE",
      "skills.tools.socialAnalytics.heading": "Social Media Analytics",
      "skills.tools.status.learning": "To explore",
      "skills.tools.socialAnalytics.description": "Platform-native tools worth learning to review content and audience performance.",
      "skills.tools.meta.description": "Scheduling and insights across Facebook and Instagram.",
      "skills.tools.tiktokStudio.description": "Creator tools and analytics for TikTok content.",
      "skills.tools.youtubeStudio.description": "Channel, video, audience, and watch-time analytics.",
      "skills.tools.webAnalytics.eyebrow": "WEB & SEO",
      "skills.tools.webAnalytics.heading": "Website & Search Analytics",
      "skills.tools.webAnalytics.description": "Useful for measuring website traffic and organic search performance, rather than social post metrics.",
      "skills.tools.ga4.description": "Website and app traffic, user behavior, and key events.",
      "skills.tools.searchConsole.description": "Google Search impressions, clicks, and queries that lead to a website.",
      "skills.tools.footnote": "Items marked “To explore” are learning recommendations, not a claim of current proficiency.",
      "skills.certifications.big": "Certificate",
      "skills.certifications.title": "Certifications & Training",
      "skills.certifications.description": "Selected training and certificates that support my creative and digital workflow.",
      "skills.certifications.provider": "Blackmagic Design · Certificate of Completion",
      "skills.certifications.certificate_description": "Completed beginner-level training in DaVinci Resolve, building foundational knowledge of the editing workspace and post-production workflow.",
      "skills.certifications.editing.title": "DaVinci Resolve Editing Training",
      "skills.certifications.editing.provider": "Blackmagic Design · Training",
      "skills.certifications.editing.description": "Training focused on video editing workflows in DaVinci Resolve, including timeline editing, trimming, transitions, and project delivery.",
      "skills.certifications.colorist.title": "DaVinci Resolve Colorist Training",
      "skills.certifications.colorist.provider": "Blackmagic Design · Training",
      "skills.certifications.colorist.description": "Training focused on color correction and grading in DaVinci Resolve, including color adjustments, shot matching, and refining the visual look.",
      "page.projects.title": "Projects | Personal Portfolio",
      "page.projects.description": "Selected content creation, social media management, video editing, and affiliate content work.",
      "projects.header.title": "Projects",
      "projects.header.subtitle": "Selected Works",
      "projects.section.big": "Projects",
      "projects.section.title": "Selected Works",
      "projects.section.description": "A selection of content, social media account work, and affiliate-related projects.",
      "projects.content.title": "Content Creation",
      "projects.content.tagline": "Ideas · Visuals · Captions",
      "projects.content.description": "Show selected posts, campaign assets, captions, and the creative process behind the content.",
      "projects.social.title": "Social Media Management",
      "projects.social.tagline": "Accounts · Planning · Insights",
      "projects.social.description": "Show accounts you manage, your role, content calendars, account approach, and available performance insights.",
      "projects.affiliate.title": "Affiliate Content",
      "projects.affiliate.tagline": "Product Content · Promotion",
      "projects.affiliate.description": "Show product-focused videos or posts, the content format, promotional approach, and results when available.",
      "projects.case.title": "How to read each case study",
      "projects.case.description": "For each account or project, explain the objective, platform, your role, the content you created, the workflow or strategy, and measurable results when you have reliable data.",
      "projects.case.note": "<small>Note: The images above are sample images from the Clark template. Replace them with your own work before publishing.</small>"
    },
    "id": {
      "nav.home": "Beranda",
      "nav.about": "Tentang",
      "nav.skills": "Keahlian",
      "nav.projects": "Proyek",
      "nav.menu": "Menu",
      "footer.connect_title": "Mari Terhubung",
      "footer.connect_text": "Punya proyek, rencana kolaborasi, atau peluang menarik? Hubungi saya.",
      "footer.contact_button": "Hubungi Saya",
      "footer.explore_title": "Jelajahi",
      "footer.focus_title": "Fokus Profesional",
      "footer.focus_content": "Pembuatan Konten",
      "footer.focus_social": "Manajemen Media Sosial",
      "footer.focus_video": "Penyuntingan Video",
      "footer.copyright": " Siti Kamila. Hak cipta dilindungi.",
      "page.home.title": "Beranda | Portofolio Personal",
      "page.home.description": "Portofolio personal yang berfokus pada pembuatan konten, manajemen media sosial, dan penyuntingan video.",
      "home.hello": "Halo!",
      "home.name": "Saya <span>Kamila</span>",
      "home.specialization": "Kreator Konten · Manajer Media Sosial · Editor Video",
      "home.about_button": "Tentang Saya",
      "home.work_button": "Lihat Proyek Saya",
      "home.focus.big": "Fokus",
      "home.focus.title": "Bidang yang Saya Kerjakan",
      "home.focus.description": "Gambaran singkat tiga bidang utama yang menjadi fokus portofolio saya.",
      "home.card.content.title": "Pembuatan Konten",
      "home.card.content.text": "Mengembangkan ide konten dan mengolahnya menjadi materi visual maupun tulisan yang menarik.",
      "home.card.social.title": "Manajemen Media Sosial",
      "home.card.social.text": "Merencanakan, mengelola, menerbitkan, dan mengevaluasi konten di berbagai akun media sosial.",
      "home.card.video.title": "Penyuntingan Video",
      "home.card.video.text": "Menyunting konten video dengan memperhatikan tempo, alur cerita, visual, dan audio.",
      "home.explore_skills": "Jelajahi Keahlian Saya",
      "page.about.title": "Tentang | Portofolio Personal",
      "page.about.description": "Biografi personal, latar belakang pendidikan, dan pengalaman yang relevan.",
      "about.header.title": "Tentang Saya",
      "about.header.subtitle": "Profil & Latar Belakang",
      "about.bio.big": "Tentang",
      "about.bio.title": "Biografi",
      "about.bio.text": "Saya adalah mahasiswa Bisnis Digital di Politeknik Negeri Jember. Minat akademik saya berada di persimpangan antara bisnis, teknologi, dan komunikasi kreatif. Saya senang mengeksplorasi bagaimana sebuah ide dapat dikembangkan menjadi pengalaman digital yang jelas dan menarik bagi audiens.",
      "about.info.name.label": "Nama:",
      "about.info.name.value": "Siti Kamila",
      "about.info.program.label": "Program Studi:",
      "about.info.program.value": "Bisnis Digital",
      "about.info.institution.label": "Institusi:",
      "about.info.institution.value": "Politeknik Negeri Jember",
      "about.info.email.label": "Email:",
      "about.info.email.value": "milazaey@gmail.com",
      "about.resume.big": "Riwayat",
      "about.resume.title": "Pendidikan & Pengalaman",
      "about.resume.description": "Ringkasan latar belakang pendidikan dan pengalaman yang relevan.",
      "about.education.title": "Riwayat Pendidikan",
      "about.education.description": "Latar belakang pendidikan, mulai dari SMA hingga studi yang sedang saya tempuh.",
      "about.education.college.period": "[2024] – Sekarang",
      "about.education.college.program": "Bisnis Digital",
      "about.education.college.institution": "Politeknik Negeri Jember",
      "about.education.college.description": "Sedang menempuh pendidikan pada Program Studi Bisnis Digital.",
      "about.education.highschool.period": "[2021] – [2024]",
      "about.education.highschool.level": "Sekolah Menengah Atas",
      "about.education.highschool.institution": "SMA Negeri 1 Prajekan",
      "about.education.highschool.description": "Menyelesaikan pendidikan tingkat menengah atas.",
      "about.experience.title": "Pengalaman",
      "about.experience.description": "Ringkasan aktivitas kreatif independen dan keterlibatan saya dalam kepanitiaan.",
      "about.experience.affiliate.period": "2024 – Sekarang",
      "about.experience.affiliate.title": "Affiliate Content Creator",
      "about.experience.affiliate.organization": "Independen",
      "about.experience.affiliate.description": "Membuat konten promosi produk untuk platform digital, mulai dari pengembangan ide, pengambilan gambar, penyuntingan video, hingga penyusunan caption.",
      "about.experience.committee.period": "September 2026",
      "about.experience.committee.name": "World Rivers Day – Sarka Space",
      "about.experience.committee.role": "Anggota Divisi Media",
      "about.experience.committee.description": "Terlibat sebagai anggota Divisi Media dalam kepanitiaan World Rivers Day yang diselenggarakan oleh Sarka Space.",
      "about.experience.practical.period": "[Bulan Tahun] – Sekarang",
      "about.experience.practical.title": "Social Media & Content Assistant",
      "about.experience.practical.organization": "[Nama Kafe & Playground]",
      "about.experience.practical.description": "[Tuliskan tanggung jawab pengelolaan media sosial dan produksi konten yang benar-benar dilakukan.]",
      "about.resume.projects": "Lihat Proyek",
      "page.skills.title": "Keahlian | Portofolio Personal",
      "page.skills.description": "Keahlian kreatif, perangkat digital, platform, dan pelatihan profesional.",
      "skills.header.title": "Keahlian",
      "skills.header.subtitle": "Keahlian, Perangkat & Pelatihan",
      "skills.expertise.big": "Keahlian",
      "skills.expertise.title": "Bidang Keahlian",
      "skills.expertise.description": "Keahlian saya mencakup pengembangan konten, operasional media sosial, dan produksi video.",
      "skills.content.title": "Pembuatan Konten",
      "skills.content.list": "Pengembangan ide konten<br>Perencanaan konten<br>Konsep kreatif<br>Penulisan naskah dan caption<br>Penceritaan visual<br>Adaptasi konten",
      "skills.social.title": "Manajemen Media Sosial",
      "skills.social.list": "Pengelolaan akun<br>Kalender konten<br>Penjadwalan dan publikasi<br>Interaksi dengan audiens<br>Dasar SEO / SMO<br>Pemantauan performa",
      "skills.video.title": "Penyuntingan Video",
      "skills.video.list": "Pemotongan dan penyusunan video<br>Penyuntingan video pendek<br>Transisi dan pengaturan tempo<br>Penyuntingan audio<br>Koreksi warna<br>Penceritaan visual",
      "skills.tools.title": "Perangkat & Platform",
      "skills.tools.description": "Pilihan perangkat lunak, platform media sosial, dan alat riset yang mendukung alur kerja konten saya.",
      "skills.tools.video": "<strong>Video & Desain:</strong> [Tambahkan perangkat penyuntingan dan desain]",
      "skills.tools.social": "<strong>Platform Media Sosial:</strong> [Tambahkan platform yang dikelola]",
      "skills.tools.analytics": "<strong>Analitik & Perencanaan:</strong> [Tambahkan alat analitik dan penjadwalan]",
      "skills.tools.big": "Perangkat",
      "skills.tools.software.eyebrow": "PERANGKAT LUNAK",
      "skills.tools.software.heading": "Penyuntingan Video",
      "skills.tools.status.current": "Saat ini digunakan",
      "skills.tools.davinci.description": "Perangkat lunak utama untuk penyuntingan video dan proses pascaproduksi.",
      "skills.tools.platforms.eyebrow": "KANAL PUBLIKASI",
      "skills.tools.platforms.heading": "Platform Media Sosial",
      "skills.tools.platforms.description": "Platform untuk publikasi konten, interaksi dengan audiens, dan distribusi.",
      "skills.tools.planning.eyebrow": "ALUR KERJA",
      "skills.tools.planning.heading": "Perencanaan & Riset Tren",
      "skills.tools.notion.description": "Perencanaan konten, pengorganisasian tugas, dan pengelolaan ide.",
      "skills.tools.trends.description": "Menelusuri minat pencarian dan topik yang berkembang sebagai referensi ide konten.",
      "skills.tools.socialAnalytics.eyebrow": "PERFORMA MEDIA SOSIAL",
      "skills.tools.socialAnalytics.heading": "Analitik Media Sosial",
      "skills.tools.status.learning": "Untuk dipelajari",
      "skills.tools.socialAnalytics.description": "Tools bawaan platform yang layak dipelajari untuk mengevaluasi performa konten dan audiens.",
      "skills.tools.meta.description": "Penjadwalan konten dan insight Facebook serta Instagram.",
      "skills.tools.tiktokStudio.description": "Fitur kreator dan analitik untuk konten TikTok.",
      "skills.tools.youtubeStudio.description": "Analitik kanal, video, audiens, dan durasi tonton.",
      "skills.tools.webAnalytics.eyebrow": "WEB & SEO",
      "skills.tools.webAnalytics.heading": "Analitik Website & Pencarian",
      "skills.tools.webAnalytics.description": "Berguna untuk mengukur lalu lintas website dan performa pencarian organik, bukan metrik unggahan media sosial.",
      "skills.tools.ga4.description": "Lalu lintas website dan aplikasi, perilaku pengguna, serta peristiwa penting.",
      "skills.tools.searchConsole.description": "Impresi, klik, dan kueri Google Penelusuran yang mengarahkan pengguna ke website.",
      "skills.tools.footnote": "Item bertanda “Untuk dipelajari” merupakan rekomendasi pembelajaran, bukan klaim penguasaan saat ini.",
      "skills.certifications.big": "Sertifikat",
      "skills.certifications.title": "Sertifikasi & Pelatihan",
      "skills.certifications.description": "Pilihan pelatihan dan sertifikat yang mendukung alur kerja kreatif dan digital saya.",
      "skills.certifications.provider": "Blackmagic Design · Sertifikat Penyelesaian",
      "skills.certifications.certificate_description": "Menyelesaikan pelatihan tingkat pemula DaVinci Resolve dan membangun pemahaman dasar mengenai area kerja penyuntingan serta alur pascaproduksi.",
      "skills.certifications.editing.title": "Pelatihan Penyuntingan DaVinci Resolve",
      "skills.certifications.editing.provider": "Blackmagic Design · Pelatihan",
      "skills.certifications.editing.description": "Pelatihan yang berfokus pada alur kerja penyuntingan video di DaVinci Resolve, termasuk pengolahan timeline, trimming, transisi, dan penyelesaian proyek.",
      "skills.certifications.colorist.title": "Pelatihan Colorist DaVinci Resolve",
      "skills.certifications.colorist.provider": "Blackmagic Design · Pelatihan",
      "skills.certifications.colorist.description": "Pelatihan yang berfokus pada koreksi dan color grading di DaVinci Resolve, termasuk penyesuaian warna, pencocokan shot, dan penyempurnaan tampilan visual.",
      "page.projects.title": "Proyek | Portofolio Personal",
      "page.projects.description": "Pilihan karya pembuatan konten, manajemen media sosial, penyuntingan video, dan konten afiliasi.",
      "projects.header.title": "Proyek",
      "projects.header.subtitle": "Karya Terpilih",
      "projects.section.big": "Proyek",
      "projects.section.title": "Karya Terpilih",
      "projects.section.description": "Pilihan karya konten, pengelolaan akun media sosial, dan proyek terkait afiliasi.",
      "projects.content.title": "Pembuatan Konten",
      "projects.content.tagline": "Ide · Visual · Caption",
      "projects.content.description": "Tampilkan unggahan pilihan, aset kampanye, caption, serta proses kreatif di balik pembuatan konten.",
      "projects.social.title": "Manajemen Media Sosial",
      "projects.social.tagline": "Akun · Perencanaan · Analisis",
      "projects.social.description": "Tampilkan akun yang dikelola, peran Anda, kalender konten, pendekatan pengelolaan akun, dan data performa yang tersedia.",
      "projects.affiliate.title": "Konten Afiliasi",
      "projects.affiliate.tagline": "Konten Produk · Promosi",
      "projects.affiliate.description": "Tampilkan video atau unggahan berfokus produk, format konten, pendekatan promosi, dan hasil jika tersedia.",
      "projects.case.title": "Cara Membaca Setiap Studi Kasus",
      "projects.case.description": "Untuk setiap akun atau proyek, jelaskan tujuan, platform, peran Anda, konten yang dibuat, alur kerja atau strategi, serta hasil terukur jika memiliki data yang dapat diandalkan.",
      "projects.case.note": "<small>Catatan: Gambar di atas merupakan gambar contoh dari template Clark. Ganti dengan karya Anda sendiri sebelum dipublikasikan.</small>"
    }
  };
  const STORAGE_KEY = "kamilaPortfolioLanguage_v2";
  const supportedLanguages = ["en", "id"];

  function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLanguage = params.get("lang");
    if (supportedLanguages.includes(urlLanguage)) return urlLanguage;

    try {
      const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
      if (supportedLanguages.includes(savedLanguage)) return savedLanguage;
    } catch (error) {
      // Storage can be unavailable in restricted browser contexts.
    }
    return "id";
  }

  function updateInternalLinks(language) {
    document.querySelectorAll('a[href]').forEach(function (link) {
      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|https?:|javascript:)/i.test(rawHref)) return;
      try {
        const url = new URL(rawHref, window.location.href);
        if (url.origin !== window.location.origin) return;
        if (!/\.html$/i.test(url.pathname)) return;
        url.searchParams.set("lang", language);
        link.setAttribute("href", url.pathname.split("/").pop() + url.search + url.hash);
      } catch (error) {
        // Leave unusual or malformed links unchanged.
      }
    });
  }

  function applyLanguage(language) {
    if (!supportedLanguages.includes(language)) language = "id";
    const dictionary = translations[language];

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.innerHTML = dictionary[key];
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (element) {
      const spec = element.getAttribute("data-i18n-attr");
      const separator = spec.indexOf(":");
      if (separator < 1) return;
      const attribute = spec.slice(0, separator);
      const key = spec.slice(separator + 1);
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.setAttribute(attribute, dictionary[key]);
      }
    });

    document.querySelectorAll("[data-lang-switch]").forEach(function (button) {
      const active = button.getAttribute("data-lang-switch") === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const titleElement = document.querySelector("title");
    if (titleElement) document.title = titleElement.textContent;

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // The language still works for this page even when storage is unavailable.
    }

    updateInternalLinks(language);
    document.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { language: language } }));
  }

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-lang-switch]");
    if (!button) return;
    event.preventDefault();
    const language = button.getAttribute("data-lang-switch");
    applyLanguage(language);

    // Keep the selected language visible in the URL for easy sharing.
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    } catch (error) {
      // URL state is optional; localStorage still preserves the choice.
    }
  });

  applyLanguage(getInitialLanguage());
})();