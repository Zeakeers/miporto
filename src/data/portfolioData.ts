export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web & Apps' | 'Bot & AI';
  year: string;
  image: string;
  secondaryImage?: {
    src: string;
    label: string;
  };
  primaryLabel?: string;
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  sourceFolder: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  layout: 'portrait' | 'landscape';
  image: string;
  credentialNote: string;
}

export const PROJECTS: ProjectItem[] = [
  // ===== WEB & APPS (6 Projects -> exact 3x2 grid) =====
  {
    id: 'taman-zakat-web',
    title: 'Taman Zakat Indonesia',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/taman-zakat-web.png',
    summary:
      'Platform donasi & zakat digital berarsitektur decoupled (Next.js 16 + Laravel 13 API) dengan peta interaktif SVG Indonesia.',
    description:
      'Portal utama penggalangan dana dan zakat digital Taman Zakat Indonesia dengan arsitektur decoupled (headless). Frontend dibangun menggunakan Next.js 16, React 19, TypeScript, Tailwind CSS v4, dan Framer Motion, terhubung ke backend RESTful API Laravel 13 & MySQL.',
    techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Laravel 13'],
    highlights: [
      'Peta interaktif SVG sebaran program Indonesia dengan animasi hover Framer Motion',
      'Hero slider kolaborasi mitra & kategori program (Kesehatan, Ekonomi, Dakwah, Sosial, Pendidikan)',
      'Arsitektur decoupled API dengan fallback error handling yang stabil',
    ],
    sourceFolder: 'Zamedia / Taman-Zakat-Indonesia',
  },
  {
    id: 'taman-zakat-admin',
    title: 'Admin CMS Taman Zakat',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/taman-zakat-admin.png',
    summary:
      'Dashboard Content Management System (CMS) untuk mengelola Hero Slider, Program, Berita, Artikel, Statistik & Formulir.',
    description:
      'Panel Admin CMS terintegrasi untuk website Taman Zakat Indonesia. Admin dapat mengelola Hero Slider responsif, katalog program, halaman Tentang Kami, statistik peta, CTA, testimoni, berita/artikel dengan slug SEO otomatis, serta manajemen formulir masuk.',
    techStack: ['Laravel 13', 'Next.js', 'Tailwind CSS', 'MySQL', 'REST API'],
    highlights: [
      'Manajemen konten halaman utama (Hero Slider, Program, Statistik & Map, Testimoni)',
      'CRUD Berita & Artikel dengan auto-slug SEO dan fitur Editor Choice',
      'Panel kelola formulir & review data dengan sidebar navigasi terstruktur',
    ],
    sourceFolder: 'POrto / zamedia / taza-demo',
  },
  {
    id: 'donasi-indonesia-bintang',
    title: 'Donasi Indonesia Bintang',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/donasi-indonesia-bintang.png',
    summary:
      'Portal crowdfunding Laravel 12 yang terintegrasi dengan WordPress REST API, notifikasi donasi real-time, dan Meta Pixel.',
    description:
      'Platform donasi digital berbasis Laravel 12 yang terintegrasi langsung dengan database dan REST API WordPress. Dilengkapi notifikasi donasi melayang (real-time toast 12 jam terakhir), serta custom WordPress MU-Plugins untuk pelacakan konversi Meta Pixel & Google Analytics 4.',
    techStack: ['Laravel 12', 'Blade', 'Tailwind CSS', 'WordPress REST API', 'MySQL', 'Meta Pixel & GA4'],
    highlights: [
      'Integrasi WordPress REST API & direct DB query untuk sinkronisasi donasi',
      'Real-time donation toast notification dengan masking donatur anonim',
      'Custom MU-Plugins untuk conversion funnel Meta Pixel & GA4',
    ],
    sourceFolder: 'Zamedia / donasiIB',
  },
  {
    id: 'zamedia-web',
    title: 'Zamedia Digital Agency',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/zamedia-web.png',
    summary:
      'Website agensi digital marketing & software house di bawah ISRA Group menggunakan Vue 3, Vue Router & Tailwind CSS v4.',
    description:
      'Website profil perusahaan Zamedia Digital Agency Marketing (Digital Partner for Impactful Fundraising & Growth). Dibangun menggunakan Vue 3 Composition API, Vue Router 5, Tailwind CSS v4, FontAwesome, dan AOS untuk transisi scroll yang halus.',
    techStack: ['Vue 3', 'Vue Router', 'Tailwind CSS v4', 'Vite', 'AOS'],
    highlights: [
      'Single Page Application (SPA) cepat berbasis Vue 3 + Vite',
      'Menampilkan layanan Web Dev, ERP Modular, CRM, dan Digital Campaign',
      'Animasi scroll responsif dengan AOS & tombol konsultasi terintegrasi',
    ],
    sourceFolder: 'Zamedia / zamedia',
  },
  {
    id: 'copas-shortlink',
    title: 'Copas.id — Social ShortLink',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/copas-shortlink.png',
    summary:
      'Platform pemendek tautan Sub-to-Unlock lengkap dengan QR Generator, Link Analyzer & verifikasi aksi media sosial.',
    description:
      'Layanan URL shortener full-stack di mana pengunjung menyelesaikan aksi media sosial (YouTube, WhatsApp, Telegram, TikTok, Instagram) sebelum membuka tautan tujuan. Frontend menggunakan Next.js + TypeScript + Tailwind CSS, backend Express + MongoDB + JWT, dan Docker Compose.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Docker'],
    highlights: [
      'Sub-to-Unlock multi-platform (YouTube, WhatsApp, Telegram, TikTok, IG)',
      'Dilengkapi fitur QR Generator, Link Analyzer, dan tracking progres berbasis cookies',
      'Sistem autentikasi akun creator, dashboard performa link, & monetisasi iklan',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / ShortLink',
  },
  {
    id: 'diy-streamdeck',
    title: 'DIY Stream Deck Web',
    category: 'Web & Apps',
    year: '2026',
    image: '/projects/diy-streamdeck.png',
    summary:
      'Kontroler Stream Deck berbasis web untuk mengendalikan OBS Studio, Soundboard, BGM Looper & Audio Mix dari smartphone.',
    description:
      'Aplikasi Stream Deck modern berbasis web yang mengubah smartphone/tablet menjadi kontroler shortcut OBS Studio, Soundboard, BGM Looper, dan Audio Mix secara real-time melalui LAN maupun Cloud. Menggunakan Node.js, Express 5, Socket.IO, OBS WebSocket, Tailwind CSS, dan Docker.',
    techStack: ['Node.js', 'Express 5', 'Socket.IO', 'OBS WebSocket', 'Tailwind CSS', 'Docker'],
    highlights: [
      'Kontrol OBS Studio real-time (STREAM, REC, MIC, Scenes, Custom Sources)',
      'Tab terpisah untuk Scenes, Soundboard, BGM Looper, Audio Mix & Setting',
      'UI Dark/Light mode minimalis & siap dijalankan via Docker Compose',
    ],
    sourceFolder: 'POrto / streamdeck',
  },
  {
    id: 'klinik-giri-husada',
    title: 'Klinik Giri Husada',
    category: 'Web & Apps',
    year: '2024',
    image: '/projects/klinik-giri-usada.png',
    summary:
      'Sistem informasi klinik berbasis Laravel & MySQL untuk manajemen layanan, pengumuman, data pasien, dan cetak PDF.',
    description:
      'Aplikasi web operasional Klinik Giri Husada berbasis Laravel, Blade, dan MySQL. Menyajikan halaman informasi klinik, jenis layanan, pengumuman dinamis, autentikasi pasien/staff, pengelolaan rekam medis, serta fitur cetak laporan data pasien & pengguna.',
    techStack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Bootstrap'],
    highlights: [
      'Portal informasi klinik lengkap (Beranda, Pengumuman, Tentang Kami, Jenis Layanan, Kontak)',
      'Dashboard manajemen pasien, rekam medis, dan autentikasi multi-level',
      'Fitur cetak laporan data pasien & pengguna siap print/PDF',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / klinik giri usada',
  },
  {
    id: 'cemilku-ecommerce',
    title: 'Cemilku — E-Commerce Camilan',
    category: 'Web & Apps',
    year: '2025',
    image: '/projects/cemilku.png',
    summary:
      'Aplikasi e-commerce penjualan camilan berbasis PHP & MySQL dengan katalog produk, keranjang, checkout & admin panel.',
    description:
      'Website e-commerce Cemilku yang dibangun dengan PHP (PDO), MySQL, HTML, CSS, dan JavaScript. Mencakup autentikasi user (login, register, reset password), katalog & pencarian produk, keranjang belanja, checkout, riwayat pesanan, serta admin dashboard untuk manajemen produk & order.',
    techStack: ['PHP', 'MySQL (PDO)', 'HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Modul user lengkap: Home slider, Katalog Menu, Search, Cart, Checkout & Orders',
      'Profil pelanggan dengan manajemen alamat pengiriman & reset password',
      'Admin dashboard untuk mengelola produk, pesanan, pesan masuk, dan akun',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / Cemilku',
  },
  {
    id: 'jamuren-web',
    title: 'Jamur.en — Web Monitoring IoT',
    category: 'Web & Apps',
    year: '2024',
    image: '/projects/jamuren-web.png',
    summary:
      'Platform web Jamur Elektronik Navigation untuk panduan budidaya & monitoring kumbung jamur terintegrasi sensor IoT.',
    description:
      'Aplikasi web Jamur.en (Jamur Elektronik Navigation) berbasis PHP, MySQL, HTML/CSS, dan JavaScript yang memudahkan pembudidaya jamur tiram memantau kondisi kumbung secara real-time, melihat panduan budidaya, serta mengakses dashboard monitoring hasil klasifikasi.',
    techStack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Arduino IoT'],
    highlights: [
      'Landing page informatif tentang budidaya jamur & panduan penggunaan aplikasi',
      'Sistem login akun petani jamur menuju dashboard monitoring sensor',
      'Terintegrasi dengan database MySQL & modul Computer Vision OpenCV/KNN',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / Jamur.En',
  },
  {
    id: 'portal-magang-msj',
    title: 'Portal Magang MSJ',
    category: 'Web & Apps',
    year: '2025',
    image: '/projects/portal-magang-msj.png',
    summary:
      'Aplikasi web manajemen magang berbasis Laravel & MySQL dengan autentikasi multi-role (Admin & Guest/Peserta).',
    description:
      'Sistem Portal Magang MSJ yang dikembangkan menggunakan framework Laravel, Blade, dan MySQL dengan fitur autentikasi peran terpisah (Admin dan Guest/Peserta) untuk pengelolaan aktivitas dan data pemagangan secara terpusat.',
    techStack: ['Laravel', 'PHP', 'Blade', 'MySQL', 'Tailwind / Bootstrap'],
    highlights: [
      'Autentikasi berbasis role (Admin & Guest) lengkap dengan Remember Me',
      'Arsitektur MVC Laravel dengan migrasi database terstruktur',
      'Antarmuka bersih & responsif untuk pengelolaan data peserta magang',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / TEstkodingMSJ',
  },
  {
    id: 'bookshelf-app',
    title: 'Bookshelf App',
    category: 'Web & Apps',
    year: '2025',
    image: '/projects/bookshelf-app.png',
    summary:
      'Aplikasi web manajemen rak buku interaktif berbasis Vanilla JavaScript & LocalStorage (Dicoding Front-End Submission).',
    description:
      'Aplikasi web pencatatan dan pengelolaan daftar buku yang memisahkan rak "Belum Selesai Dibaca" dan "Selesai Dibaca". Mendukung tambah buku, pencarian real-time berdasarkan judul, edit data buku, serta penyimpanan persisten menggunakan Web Storage API (LocalStorage).',
    techStack: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'LocalStorage API'],
    highlights: [
      'CRUD manajemen buku lengkap (Tambah, Edit, Pindah Rak, Hapus)',
      'Pencarian buku dinamis berdasarkan judul secara instan',
      'Persistensi data otomatis di browser menggunakan LocalStorage',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / bookshelf-app-starter-project',
  },
  {
    id: 'virtual-office',
    title: 'Virtual Office — Graha Office',
    category: 'Web & Apps',
    year: '2025',
    image: '/projects/virtual-office-home.png',
    primaryLabel: 'Landing Page',
    secondaryImage: {
      src: '/projects/virtual-office-checkout.png',
      label: 'Checkout & Invoice',
    },
    summary:
      'Website layanan Virtual Office & pemesanan ruang kerja (workspace booking) lengkap dengan manajemen profil dan invoice.',
    description:
      'Website Virtual Office (Graha Office) yang dikembangkan untuk mendukung layanan pemesanan ruang kerja dan legalitas usaha. Dilengkapi pencarian lokasi & tipe kantor, sistem booking ruang meeting, pemilihan metode pembayaran (Transfer Bank, Kartu Kredit/Debit, QRIS, PayPal), serta manajemen profil dan invoice.',
    techStack: ['Laravel', 'Tailwind CSS', 'Clean Architecture', 'PHP', 'MySQL'],
    highlights: [
      'Pemesanan workspace, ruang meeting, dan layanan virtual office secara online',
      'Alur checkout multi-pembayaran (Transfer Bank, Visa/Mastercard, QRIS, PayPal)',
      'Manajemen profil pengguna, detail informasi pemesanan & invoice berbasis Clean Architecture',
    ],
    sourceFolder: 'Project 04 — Virtual Office (Graha Office)',
  },

  // ===== BOT & AI (6 Projects -> exact 3x2 grid, real terminal output previews) =====
  {
    id: 'bot-yt-clipper',
    title: 'YouTube Auto-Clipper & AI Bot',
    category: 'Bot & AI',
    year: '2026',
    image: '/projects/bot-yt-clipper.png',
    summary:
      'Bot Python otomatis untuk deteksi segmen viral YouTube, crop vertikal 9:16 HD & render subtitle karaoke Faster-Whisper AI.',
    description:
      'Pipeline CLI otomatis berbasis Python yang mengunduh video YouTube (dengan fitur Resume & Checkpoint), mendeteksi momen paling viral berdasarkan energi audio, mengubah rasio ke vertikal 9:16 HD via OpenCV + FFmpeg, dan merender subtitle karaoke highlight per kata menggunakan faster-whisper large-v3.',
    techStack: ['Python', 'Faster-Whisper AI', 'OpenCV', 'yt-dlp', 'FFmpeg'],
    highlights: [
      'Cara run: python bot.py "<youtube_url>" crop 60 3 (atau perintah global clipyt)',
      'Deteksi highlight otomatis + Clip Blacklist History agar tidak memotong ulang segmen yang sama',
      'Transkripsi word-level Bahasa Indonesia menggunakan faster-whisper large-v3 & render .ASS karaoke',
    ],
    sourceFolder: 'POrto / bot-ytdwonload',
  },
  {
    id: 'bot-live-downloader',
    title: 'YouTube 1080p & Live Downloader',
    category: 'Bot & AI',
    year: '2026',
    image: '/projects/bot-live-downloader.png',
    summary:
      'Bot CLI Node.js untuk mengunduh video/live stream YouTube hingga 1080p dengan akselerasi aria2c 16x & auto-remux MP4.',
    description:
      'Alat CLI global berbasis Node.js untuk mendownload video maupun live stream YouTube dari awal (--live-from-start) hingga resolusi 1080p. Dilengkapi auto-installer FFmpeg portabel, dialog GUI File Explorer pemilihan folder, download multi-koneksi aria2c (-x 16), serta remux otomatis ke MP4.',
    techStack: ['Node.js', 'yt-dlp', 'aria2c', 'FFmpeg', 'PowerShell GUI'],
    highlights: [
      'Cara run: download-link "<youtube_url>" langsung dari CMD/PowerShell mana saja',
      'Otomatis membuka File Explorer untuk memilih folder tujuan & nama file hasil',
      'Download cepat multi-thread aria2c (16 koneksi) + penggabungan video & audio lossless',
    ],
    sourceFolder: 'POrto / bot-livedownloader',
  },
  {
    id: 'bot-credvault',
    title: 'CredVault Telegram Dual-Bot',
    category: 'Bot & AI',
    year: '2026',
    image: '/projects/bot-credvault.png',
    summary:
      'Sistem Dual-Bot Telegram (Admin & User) berbasis Aiogram 3 + SQLite asinkron dengan IMAP Worker penarik OTP real-time.',
    description:
      'Ekosistem Dual-Bot Telegram untuk manajemen kredensial dan pengiriman kode OTP secara aman. Memisahkan Admin Bot (RBAC, manajemen user & vault) dan User Bot yang berjalan paralel via asyncio, dilengkapi background IMAP Worker yang membaca email master dan meneruskan OTP secara otomatis.',
    techStack: ['Python', 'Aiogram 3', 'SQLite', 'aiosqlite', 'IMAP Worker'],
    highlights: [
      'Cara run: python main.py (menjalankan Admin Bot, User Bot & IMAP Worker paralel)',
      'Pemisahan peran Admin Bot (/add_vault) dan User Bot (/request_otp) berbasis database SQLite',
      'IMAP Email Worker mengekstrak kode OTP 6 digit real-time tanpa cek inbox manual',
    ],
    sourceFolder: 'POrto / bot tele / credvault-bot',
  },
  {
    id: 'bot-discord-ai',
    title: 'Discord Voice AI Bot (Kartika)',
    category: 'Bot & AI',
    year: '2025',
    image: '/projects/bot-discord-ai.png',
    summary:
      'Voice Bot Discord berbasis AI yang menggabungkan Speech-to-Text, Google Gemini API, dan Coqui TTS di Voice Channel.',
    description:
      'Bot suara interaktif untuk Discord yang dapat bergabung ke Voice Channel (!join), merekam suara pengguna (!rekam), mengonversi suara menjadi teks (Google SpeechRecognition id-ID), memproses jawaban menggunakan Google Gemini API dengan persona khusus, lalu memutar balik balasan suara melalui Coqui TTS & FFmpeg.',
    techStack: ['Python', 'discord.py[voice]', 'Gemini AI', 'SpeechRecognition', 'Coqui TTS'],
    highlights: [
      'Cara run: python bot.py lalu gunakan perintah !join, !rekam <detik>, dan !leave di Discord',
      'Pipeline lengkap Voice AI: Audio Capture -> STT (id-ID) -> Gemini API -> Coqui TTS -> Voice Playback',
      'Dukungan streaming audio langsung ke Discord Voice Channel menggunakan PyNaCl & FFmpegPCMAudio',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / BotDCKartika',
  },
  {
    id: 'bot-auto-translate',
    title: 'Auto Translate Screen Bot',
    category: 'Bot & AI',
    year: '2025',
    image: '/projects/bot-auto-translate.png',
    summary:
      'Bot desktop Python pemantau area layar & clipboard untuk terjemahan instan lintas bahasa dengan popup overlay otomatis.',
    description:
      'Aplikasi utilitas desktop berbasis Python & Tkinter untuk menerjemahkan teks dari layar komputer secara cepat tanpa memerlukan instalasi Tesseract OCR. Mendukung pemilihan area layar (area_selector.py), monitoring clipboard real-time via pyperclip, terjemahan otomatis Google Translate, popup overlay, dan logging aktivitas.',
    techStack: ['Python', 'Tkinter', 'OpenCV', 'PyAutoGUI', 'pyperclip', 'googletrans'],
    highlights: [
      'Cara run: run.bat atau python auto_translate.py',
      'Capture Area selector interaktif + monitoring clipboard otomatis tanpa OCR berat',
      'Popup hasil terjemahan otomatis dengan konfigurasi bahasa persisten di settings.json',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / Auto translate',
  },
  {
    id: 'bot-jamuren-ai',
    title: 'Jamur.en — Computer Vision & KNN',
    category: 'Bot & AI',
    year: '2024',
    image: '/projects/bot-jamuren-ai.png',
    summary:
      'Sistem klasifikasi kesiapan panen jamur tiram berbasis Python OpenCV (GLCM + RGB + Canny), KNN, MySQL & Arduino IoT.',
    description:
      'Sistem cerdas pengolahan citra (PCV) yang mengekstraksi fitur tekstur GLCM (Contrast, Correlation, Energy, Homogeneity), rata-rata warna RGB, dan persentase tepi Canny menggunakan OpenCV & scikit-image, lalu mengklasifikasikan kesiapan panen jamur dengan K-Nearest Neighbors (KNN) terintegrasi ke database MySQL & sensor Arduino.',
    techStack: ['Python', 'OpenCV', 'scikit-learn (KNN)', 'scikit-image', 'Arduino IoT', 'MySQL'],
    highlights: [
      'Cara run: python PrediksiFIXKNN.py untuk training, ekstraksi fitur citra & prediksi kategori',
      'Ekstraksi 8 fitur citra otomatis (GLCM Texture, RGB Color, Canny Edge) + ekspor Excel',
      'Terhubung ke database MySQL & data sensor suhu/kelembapan Arduino via upload_data.php',
    ],
    sourceFolder: 'Perkuliahan / Portofolio / APLIKASI Jamur.en',
  },
];

// All 6 certificates from D:\Data Penting\Perkuliahan\.PENTING\Serti
// Ordered intentionally for the 4-column x 2-row zero-gap layout:
// Col 1: Portrait | Col 2: 2 Landscape | Col 3: Portrait | Col 4: 2 Landscape
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'bnsp-asisten-web-2026',
    title: 'BNSP Asisten Pengembang Web',
    issuer: 'LSP BPVP Surakarta • BNSP',
    year: '2026',
    layout: 'portrait',
    image: '/certificates/bnsp-asisten-web-2026.png',
    credentialNote: 'No. 2513.J62.3.2.1957.00160.2.0725 • Software Development',
  },
  {
    id: 'magang-isra-2026',
    title: 'Magang Web Developer — ISRA Group',
    issuer: 'ISRA Holding Company',
    year: '2026',
    layout: 'landscape',
    image: '/certificates/magang-isra-2026.png',
    credentialNote: 'No. 078/INT-ISRA/V/2026 • Program Pemagangan Web Developer',
  },
  {
    id: 'magang-empower-2026',
    title: 'Magang Hub — Empower Mindful Leadership',
    issuer: 'Kemnaker RI • SIAPkerja',
    year: '2026',
    layout: 'landscape',
    image: '/certificates/magang-empower-2026.png',
    credentialNote: 'No. MN.035.033514.02.2025 • Web Developer / IT Support (Predikat Baik)',
  },
  {
    id: 'bnsp-pengembang-web-2025',
    title: 'BNSP Pengembang Web',
    issuer: 'LSP Politeknik Negeri Jember • BNSP',
    year: '2025',
    layout: 'portrait',
    image: '/certificates/bnsp-pengembang-web-2025.png',
    credentialNote: 'No. 62012 2513 6 13205 2025 • Web Developer',
  },
  {
    id: 'toefl-pbt-2025',
    title: 'TOEFL PBT Achievement (Score 537)',
    issuer: 'Mr. Language Education Center',
    year: '2025',
    layout: 'landscape',
    image: '/certificates/toefl-pbt-2025.jpeg',
    credentialNote: 'Reg. 7302/18/10/2025 • Listening 44, Structure 52, Reading 65',
  },
  {
    id: 'msib-game-design-2024',
    title: 'MSIB Batch 6: Game Design (2D)',
    issuer: 'Infinite Learning x RMIT University',
    year: '2024',
    layout: 'landscape',
    image: '/certificates/msib-game-design-2024.png',
    credentialNote: 'No. 3749/IL-SIB/VI/2024 • Kampus Merdeka Independent Study',
  },
  // Page 2: 6 Landscape Certificates (5 Dicoding + 1 Kampus Merdeka MSIB) -> exact 3x2 grid
  {
    id: 'dicoding-react-2025',
    title: 'Belajar Membuat Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    year: '2025',
    layout: 'landscape',
    image: '/certificates/dicoding-react-2025.png',
    credentialNote: 'ID: EYX4G99L6ZDL • Berlaku hingga 28 Januari 2028',
  },
  {
    id: 'dicoding-frontend-2025',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    year: '2025',
    layout: 'landscape',
    image: '/certificates/dicoding-frontend-2025.png',
    credentialNote: 'ID: RVZKW6D3OZD5 • Berlaku hingga 26 Januari 2028',
  },
  {
    id: 'dicoding-javascript-2024',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    layout: 'landscape',
    image: '/certificates/dicoding-javascript-2024.png',
    credentialNote: 'ID: QLZ9VMRM7X5D • Berlaku hingga 14 Desember 2027',
  },
  {
    id: 'dicoding-web-2024',
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    layout: 'landscape',
    image: '/certificates/dicoding-web-2024.png',
    credentialNote: 'ID: 1RXY28M8QXVM • Berlaku hingga 13 Desember 2027',
  },
  {
    id: 'dicoding-google-cloud-2024',
    title: 'Belajar Dasar Google Cloud',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    layout: 'landscape',
    image: '/certificates/dicoding-google-cloud-2024.png',
    credentialNote: 'ID: GRX5O1R23P0M • Berlaku hingga 23 Agustus 2027',
  },
  {
    id: 'kampus-merdeka-msib6-2024',
    title: 'Sertifikat Kepesertaan MSIB Angkatan 6',
    issuer: 'Kampus Merdeka • Kemendikbudristek',
    year: '2024',
    layout: 'landscape',
    image: '/certificates/kampus-merdeka-msib6-2024.png',
    credentialNote: 'ID Kegiatan: 8144382 • Studi Independen Bersertifikat di Infinite Learning',
  },
];
