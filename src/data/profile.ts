/*
  Foto pribadi Rizka (dipakai di hero).
  Letakkan file foto di: public/assets/rizka.png (atau sesuaikan path di bawah).
  Jika file belum ada, komponen otomatis menampilkan avatar inisial "RFD".
*/
export const PROFILE_PHOTO = '/assets/rizka.png';

/*
  File CV — Google Drive.
  Bisa juga diganti ke file lokal setelah diletakkan di public/assets/cv-rizka.pdf:
  export const CV_URL = '/assets/cv-rizka.pdf';
*/
export const CV_URL = 'https://drive.google.com/uc?export=download&id=1OG7MDH8ITQeaGOFw8oQJgiSxnH3tar8O';

/*
  Form kontak — pakai Web3Forms (gratis, TANPA aktivasi klik email).
  Cara dapat access key:
    1. Buka  https://web3forms.com
    2. Masukkan email  rizkafaridadamayantii@gmail.com  → "Create Access Key"
    3. Access key (format uuid: xxxxxxxx-xxxx-...) langsung muncul + dikirim ke email
    4. Tempel key-nya di bawah ini, simpan, selesai.
  Selama masih "GANTI_DENGAN_ACCESS_KEY", form otomatis pakai fallback buka aplikasi email.
*/
export const WEB3FORMS_KEY = 'a47a3919-03c9-4ca7-86cc-8428221b4759';
export const CONTACT_ENDPOINT = 'https://api.web3forms.com/submit';

export const PERSONAL_INFO = {
  name: 'Rizka Farida Damayanti',
  shortName: 'Rizka',
  initials: 'RFD',
  role: 'Full Stack Developer',
  education: 'D3 Manajemen Informatika',
  campus: 'Politeknik Negeri Malang',
  campusLocation: 'Kediri, Jawa Timur, Indonesia',
  status: 'Terbuka untuk Magang / Kerja',
  currentJob: 'Full Stack Developer Intern',
  currentCompany: 'PT Kedata Indonesia Digital',
  currentSince: 'Agu 2026',
  responseTime: '< 24 jam',
  greeting: 'Halo, saya Rizka',
  bio: 'Mahasiswa D3 Manajemen Informatika Politeknik Negeri Malang yang tertarik membangun perangkat lunak yang rapi, enak dipakai, dan benar-benar berguna. Saat ini sedang mengembangkan kemampuan sebagai full-stack developer dengan memadukan backend yang tertata, antarmuka yang interaktif, serta eksplorasi di bidang AI dan IoT.',
  email: 'rizkafaridadamayantii@gmail.com',
  github: 'https://github.com/rizkafaridadamayanti',
  githubHandle: 'rizkafaridadamayanti',
  linkedin: 'https://www.linkedin.com/in/rizka-farida-1b9109379',
  linkedinName: 'Rizka Farida',
  instagram: 'https://www.instagram.com/rizkafrdd/',
  instagramHandle: '@rizkafrdd',
  kineticTitles: [
    'Full Stack Developer',
    'UI/UX Enthusiast',
    'AI Enthusiast',
    'IoT & Embedded Explorer'
  ],
  statsRow: [
    { value: '5', label: 'Proyek di GitHub', desc: 'Web, AI, & otomasi — publik', icon: 'Briefcase' },
    { value: '6+', label: 'Teknologi Dikuasai', desc: 'Laravel, Vue, Next.js, dan lainnya', icon: 'Layers' },
    { value: '3.88', label: 'IPK Terjaga', desc: 'D3 MI Politeknik Negeri Malang (2024–sekarang)', icon: 'Award' },
    { value: '1', label: 'Magang Aktif', desc: 'PT Kedata Indonesia Digital', icon: 'Building2' }
  ],
  trustBadges: [
    { title: 'Kode Rapi', desc: 'Terstruktur, konsisten, dan mudah dirawat.', icon: 'Code2' },
    { title: 'Cepat Belajar', desc: 'Gesit beradaptasi dengan teknologi & framework baru.', icon: 'Zap' },
    { title: 'Bisa Diandalkan', desc: 'Amanah, tepat waktu, dan berdedikasi.', icon: 'ShieldCheck' },
    { title: 'Selalu Responsif', desc: 'Komunikasi jelas, terbuka, dan tanggap.', icon: 'MessageSquare' }
  ]
};

/* Pengalaman & aktivitas */
export const EXPERIENCE = [
  {
    role: 'Full-Stack Developer Intern',
    org: 'PT Kedata Indonesia Digital',
    location: 'Sleman, DI Yogyakarta · On-site',
    period: 'Agu 2026 — sekarang',
    now: true,
    points: [
      'Berkontribusi di Engineering Team untuk beberapa produk digital: frontend, backend, UI/UX prototyping, dan integrasi aplikasi.',
      'Teman Belajar (AI Learning Platform): prototipe UI/UX fitur pembelajaran, frontend + backend API, integrasi layanan, testing, debugging, dan refactoring.',
      'SafeChat (Personal Data Protection): browser extension & web dashboard, autentikasi, user settings, custom data masking, testing, dan integrasi.',
      'Kedataform (AI Form Generator): prototipe UI/UX via AI Studio, form editor & user flow, pengembangan frontend, refinement komponen UI.',
      'Voice to Text: pengembangan prototipe awal serta integrasi frontend dan backend.',
    ],
  },
  {
    role: 'Full-Stack Developer Intern (PKL)',
    org: 'PT Kedata Indonesia Digital',
    location: 'Sleman, DI Yogyakarta · On-site',
    period: 'Jun 2026 — Agu 2026',
    now: false,
    points: [
      'FinStart (Financial Management System): frontend & backend, API transaksi keuangan, akuntansi, payroll, pajak, CRM, dan reporting.',
      'Database migration, konfigurasi aplikasi, environment Docker, debugging, testing, dan code refactoring.',
      'WhatsApp Bot POC ASA: peningkatan UI & fitur, CRUD, manajemen grup, filter & pencarian, functional testing, dan dokumentasi bug.',
      'Tinogona (Booking Platform): integrasi frontend dan implementasi komponen antarmuka.',
    ],
  },
  {
    role: 'Research Assistant',
    org: 'Politeknik Negeri Malang · Pekerja Lepas',
    location: 'Kota Kediri, Jawa Timur',
    period: 'Sep 2026 — Okt 2026',
    now: false,
    points: [
      'Anggota tim peneliti pada proyek "Clustering Optimization Using Deep Learning for Enumerator Survey Point Sampling in Early Detection of Food Price Fluctuations".',
      'Berpartisipasi dalam aktivitas riset untuk mengoptimalkan metode clustering penentuan titik sampling enumerator guna mendukung deteksi dini fluktuasi harga pangan.',
    ],
  },
  {
    role: 'Research Surveyor',
    org: 'Politeknik Negeri Malang · Pekerja Lepas',
    location: 'Kota Kediri, Jawa Timur',
    period: 'Agt 2025 — Sep 2025',
    now: false,
    points: [
      'Melakukan survei strategis harga komoditas pangan di pasar tradisional Kota Kediri untuk proyek "Clustering Optimization Using Deep Learning for Enumerator Survey Point Sampling in Early Detection of Food Price Fluctuations".',
    ],
  },
];

/* Yang sedang saya dalami */
export const LEARNING = [
  'TypeScript & pola arsitektur frontend',
  'Automated testing (Vitest, PHPUnit)',
  'Docker & CI/CD pipeline',
  'Perancangan REST API yang rapi',
];

/* Perjalanan sebuah proyek — dipakai di ruangan "Rak Cerita" */
export const JOURNEY_STEPS = [
  { n: '01', title: 'Pahami masalah', desc: 'Gali kebutuhan nyata sebelum menulis kode.', icon: 'Search' },
  { n: '02', title: 'Rancang', desc: 'Skema database, alur data, dan wireframe UI.', icon: 'PenTool' },
  { n: '03', title: 'Bangun', desc: 'Backend tertata + frontend reaktif, per iterasi kecil.', icon: 'Hammer' },
  { n: '04', title: 'Uji & rilis', desc: 'Coba di kondisi nyata, perbaiki, lalu luncurkan.', icon: 'Rocket' },
];

/* Yang bisa saya bantu */
export const SERVICES = [
  { title: 'Aplikasi web full-stack', desc: 'Laravel / Vue, dari database sampai UI.', icon: 'LayoutGrid' },
  { title: 'REST API & integrasi', desc: 'Autentikasi, pembayaran, layanan pihak ketiga.', icon: 'PlugZap' },
  { title: 'Dashboard & visualisasi data', desc: 'Chart interaktif, laporan, panel admin.', icon: 'BarChart3' },
  { title: 'Prototipe IoT', desc: 'ESP32 + MicroPython + telemetri MQTT.', icon: 'Cpu' },
];
