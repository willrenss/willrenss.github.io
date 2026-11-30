import type { L10n } from '../i18n';

export const asset = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`;

export type Category = 'web' | 'mobile' | 'fullstack';

export type Logo =
  | { kind: 'wide'; src: string } // wide wordmark on a white tile (Trakindo)
  | { kind: 'tile'; src: string } // square app icon filling the tile
  | { kind: 'mark'; src: string; bg: string } // small mark centered on a coloured tile
  | { kind: 'letter'; letter: string };

// device/path override the project's defaults, so one project can mix web and phone screens.
export type Slide = { label: L10n; src?: string; device?: 'browser' | 'phone'; path?: string };

export type Project = {
  slug: string;
  name: string;
  year: number;
  platform: L10n; // shown in the eyebrow: FEATURED · WEB · 2025
  categories: Category[];
  logo: Logo;
  tagline: L10n; // one line on the wheel preview card
  description: L10n;
  stack: string[];
  highlights: L10n[];
  device: 'browser' | 'phone' | 'none';
  windowPath?: string;
  slides: Slide[];
  footnote?: L10n;
  liveUrl?: string;
  links?: { label: L10n; url: string }[]; // several external links (e.g. a web app and a mobile demo)
  team?: string[]; // everyone who built the project, shown under the tech stack
  appStoreUrl?: string; // official App Store listing (shows the Download on the App Store badge)
  featured: boolean;
  demo?: boolean; // shown with a "Demo only" label (not a production service)
};

const trakindo: Logo = { kind: 'wide', src: asset('projects/logo-trakindo.png') };

// Listed newest first (by year). The wheel opens on Digital Insight.
const allProjects: Project[] = [
  {
    slug: 'digital-insight',
    name: 'Digital Insight',
    year: 2025,
    platform: { en: 'WEB', id: 'WEB' },
    categories: ['web'],
    logo: trakindo,
    tagline: {
      en: 'Internal insight platform for market & sales teams.',
      id: 'Platform insight internal untuk tim market & sales.',
    },
    description: {
      en: 'An internal insight platform for market and sales teams: industry insights publications, marketing & sales reporting newsletters, company and project directories, with role-based access.',
      id: 'Platform insight internal untuk tim market dan sales: publikasi industry insights, newsletter marketing & sales reporting, direktori perusahaan dan proyek, dengan akses berbasis peran.',
    },
    stack: ['React', 'Vite', '.NET 8', 'SQL Server', 'Azure AD'],
    highlights: [
      { en: 'Custom rich-text editor built on TipTap for publications and newsletters', id: 'Editor rich-text khusus berbasis TipTap untuk publikasi dan newsletter' },
      { en: 'Role-based access with Azure AD single sign-on', id: 'Akses berbasis peran dengan single sign-on Azure AD' },
      { en: 'Company & project directories with advanced search and Excel export', id: 'Direktori perusahaan & proyek dengan pencarian lanjutan dan ekspor Excel' },
    ],
    device: 'browser',
    windowPath: 'digital-insight / dashboard',
    slides: [
      { label: { en: 'Dashboard', id: 'Dasbor' }, src: asset('projects/di-1.png') },
      { label: { en: 'Project Directory', id: 'Direktori Proyek' }, src: asset('projects/di-2.png') },
      { label: { en: 'Updates', id: 'Pembaruan' }, src: asset('projects/di-3.png') },
      { label: { en: 'Reports', id: 'Laporan' }, src: asset('projects/di-4.png') },
    ],
    footnote: { en: 'Screens are recreated with dummy data. Source is private.', id: 'Tampilan dibuat ulang dengan data dummy. Kode sumber privat.' },
    featured: true,
  },
  {
    slug: 'cost-base-unit',
    name: 'Cost Base Unit',
    year: 2025,
    platform: { en: 'WEB', id: 'WEB' },
    categories: ['web'],
    logo: trakindo,
    tagline: {
      en: 'Cost calculation with a request and release workflow.',
      id: 'Kalkulasi biaya dengan alur request dan release.',
    },
    description: {
      en: 'A cost base unit calculation platform: master data for prices, duties, hedging and insurance, a request and release workflow, with PDF and Excel export.',
      id: 'Platform kalkulasi cost base unit: master data harga, bea, hedging, dan asuransi, alur request dan release, dengan ekspor PDF dan Excel.',
    },
    stack: ['React', 'Redux', '.NET 8', 'AWS Lambda', 'SQL Server'],
    highlights: [
      { en: 'Dynamic calculation engine: price, duties, insurance, hedging and handling rolled into one cost base', id: 'Mesin kalkulasi dinamis: harga, bea, asuransi, hedging, dan handling digabung jadi satu cost base' },
      { en: 'Request-to-release approval workflow with status tracking', id: 'Alur persetujuan request-to-release dengan pelacakan status' },
      { en: 'PDF and Excel export of every calculation', id: 'Ekspor PDF dan Excel untuk setiap kalkulasi' },
    ],
    device: 'browser',
    windowPath: 'cbu / dashboard',
    slides: [
      { label: { en: 'Dashboard', id: 'Dasbor' }, src: asset('projects/cbu-1.png') },
      { label: { en: 'Calculation', id: 'Kalkulasi' }, src: asset('projects/cbu-2.png') },
    ],
    footnote: { en: 'Screens are recreated with dummy data. Source is private.', id: 'Tampilan dibuat ulang dengan data dummy. Kode sumber privat.' },
    featured: true,
  },
  {
    slug: 'ormawa',
    name: 'Ormawa',
    year: 2024,
    platform: { en: 'WEB', id: 'WEB' },
    categories: ['web'],
    logo: { kind: 'mark', src: asset('projects/logo-ormawa.png'), bg: 'var(--color-bg-icon-tile)' },
    tagline: { en: 'Directory of student organisations at Atma Jaya, built with Vue 3 and Laravel.', id: 'Direktori organisasi mahasiswa Atma Jaya, dibangun dengan Vue 3 dan Laravel.' },
    description: {
      en: 'The Daftar Ormawa page of the Atma Jaya Student Life site: a directory of student organisations (ormawa) at university and faculty level, each with its logo and name, grouped by university and faculty so new students can see where to get involved. Built with Vue 3 and a Laravel back end.',
      id: 'Halaman Daftar Ormawa pada situs Student Life Atma Jaya: direktori organisasi kemahasiswaan (ormawa) tingkat universitas dan fakultas, lengkap dengan logo dan namanya, dikelompokkan per universitas dan fakultas agar mahasiswa baru tahu ke mana bisa bergabung. Dibangun dengan Vue 3 dan back end Laravel.',
    },
    stack: ['Vue 3', 'Laravel'],
    highlights: [
      { en: 'Organisations grouped by university and by faculty, each with logo and name', id: 'Organisasi dikelompokkan per universitas dan per fakultas, masing-masing dengan logo dan nama' },
      { en: 'Landing page with navigation to activity registration and the list of pillars', id: 'Landing page dengan navigasi ke pendaftaran kegiatan dan daftar pilar' },
    ],
    device: 'browser',
    windowPath: 'studentlife.atmajaya.ac.id / daftar-ormawa',
    slides: [
      { label: { en: 'Landing', id: 'Landing' }, src: asset('projects/ormawa-1.png'), path: 'studentlife.atmajaya.ac.id / daftar-ormawa' },
      { label: { en: 'University', id: 'Universitas' }, src: asset('projects/ormawa-2.png'), path: 'studentlife.atmajaya.ac.id / daftar-ormawa' },
      { label: { en: 'Faculties', id: 'Fakultas' }, src: asset('projects/ormawa-3.png'), path: 'studentlife.atmajaya.ac.id / daftar-ormawa' },
    ],
    footnote: { en: 'Screenshots of the public landing page.', id: 'Screenshot landing page publik.' },
    liveUrl: 'https://studentlife.atmajaya.ac.id/daftar-ormawa',
    featured: false,
  },
  {
    slug: 'seminar-kampus',
    name: 'Seminar Kampus',
    year: 2023,
    platform: { en: 'WEB', id: 'WEB' },
    categories: ['web'],
    logo: { kind: 'tile', src: asset('projects/logo-seminar.svg') },
    tagline: { en: 'Registration site for campus seminars and workshops.', id: 'Situs pendaftaran seminar dan workshop kampus.' },
    description: {
      en: 'An event registration website for campus seminars: visitors search and browse upcoming webinars and workshops, read the details and register, while admins manage events and participants.',
      id: 'Website pendaftaran seminar kampus: pengunjung mencari dan melihat webinar serta workshop, membaca detailnya, lalu mendaftar, sementara admin mengelola acara dan peserta.',
    },
    stack: ['ASP.NET', 'Bootstrap', 'SQL Server'],
    highlights: [
      { en: 'Landing page with event search and a grid of upcoming events', id: 'Landing page dengan pencarian acara dan daftar acara mendatang' },
      { en: 'Event detail, registration form and confirmation page', id: 'Detail acara, form pendaftaran, dan halaman konfirmasi' },
      { en: 'Admin pages to add and edit events and review participants', id: 'Halaman admin untuk menambah dan mengubah acara serta melihat peserta' },
    ],
    device: 'browser',
    windowPath: 'seminar-kampus / home',
    slides: [
      { label: { en: 'Landing Page', id: 'Landing Page' }, src: asset('projects/seminar-1.jpg'), path: 'seminar-kampus / home' },
      { label: { en: 'Event Detail', id: 'Detail Acara' }, src: asset('projects/seminar-2.jpg'), path: 'seminar-kampus / event' },
      { label: { en: 'Register', id: 'Daftar' }, src: asset('projects/seminar-3.jpg'), path: 'seminar-kampus / register' },
      { label: { en: 'Admin · Events', id: 'Admin · Acara' }, src: asset('projects/seminar-4.jpg'), path: 'seminar-kampus / admin / events' },
      { label: { en: 'Admin · Participants', id: 'Admin · Peserta' }, src: asset('projects/seminar-5.jpg'), path: 'seminar-kampus / admin / participants' },
      { label: { en: 'Admin · Event Form', id: 'Admin · Form Acara' }, src: asset('projects/seminar-6.jpg'), path: 'seminar-kampus / admin / form' },
    ],
    footnote: { en: 'Screens from the Figma design.', id: 'Tampilan dari desain Figma.' },
    featured: false,
  },
  {
    slug: 'cherry-ticket',
    demo: true,
    name: 'Cherry Ticket',
    year: 2022,
    platform: { en: 'FULLSTACK', id: 'FULLSTACK' },
    categories: ['fullstack'],
    logo: { kind: 'mark', src: asset('projects/logo-cherry.png'), bg: '#ffffff' },
    tagline: { en: 'Event ticketing: a web app for organisers, a mobile app for buyers.', id: 'Tiket acara: web untuk penyelenggara, aplikasi mobile untuk pembeli.' },
    description: {
      en: 'An event ticketing platform. Organisers create events on the web, with registration forms, participant data, transactions, certificates and Q&A; buyers browse news, genres and events in the mobile app, pick tickets and pay, backed by a Laravel API.',
      id: 'Platform tiket acara. Penyelenggara membuat acara di web, lengkap dengan form pendaftaran, data peserta, transaksi, sertifikat, dan tanya jawab; pembeli menjelajahi berita, genre, dan acara di aplikasi mobile, memilih tiket, lalu membayar, didukung API Laravel.',
    },
    stack: ['Vue.js', 'Vuetify', 'Tailwind', 'Laravel', 'Flutter'],
    highlights: [
      { en: 'Organiser dashboard: event profile, registration form builder, participants, transactions and certificates', id: 'Dasbor penyelenggara: profil acara, pembuat form pendaftaran, peserta, transaksi, dan sertifikat' },
      { en: 'Mobile app to discover events by genre, choose tickets and track payment status', id: 'Aplikasi mobile untuk mencari acara per genre, memilih tiket, dan memantau status pembayaran' },
      { en: 'Admin tools for event categories, genres, cities, news and withdrawals', id: 'Fitur admin untuk kategori acara, genre, kota, berita, dan penarikan dana' },
    ],
    device: 'browser',
    windowPath: 'cherry-ticket / home',
    slides: [
      { label: { en: 'Web · Home', id: 'Web · Beranda' }, src: asset('projects/cherry-web-1.jpg'), path: 'cherry-ticket / home' },
      { label: { en: 'Web · Product', id: 'Web · Produk' }, src: asset('projects/cherry-web-2.jpg'), path: 'cherry-ticket / product' },
      { label: { en: 'Web · Login', id: 'Web · Masuk' }, src: asset('projects/cherry-web-3.jpg'), path: 'cherry-ticket / login' },
      { label: { en: 'Web · Sign Up', id: 'Web · Daftar' }, src: asset('projects/cherry-web-4.jpg'), path: 'cherry-ticket / register' },
      { label: { en: 'Mobile · Get Started', id: 'Mobile · Mulai' }, src: asset('projects/cherry-mobile-1.jpg'), device: 'phone', path: 'cherry-ticket-mobile / get-started' },
      { label: { en: 'Mobile · Home', id: 'Mobile · Beranda' }, src: asset('projects/cherry-mobile-2.jpg'), device: 'phone', path: 'cherry-ticket-mobile / home' },
      { label: { en: 'Mobile · Ticket', id: 'Mobile · Tiket' }, src: asset('projects/cherry-mobile-3.jpg'), device: 'phone', path: 'cherry-ticket-mobile / ticket' },
      { label: { en: 'Mobile · Transaction', id: 'Mobile · Transaksi' }, src: asset('projects/cherry-mobile-4.jpg'), device: 'phone', path: 'cherry-ticket-mobile / transaction' },
    ],
    footnote: {
      en: 'Web screens from the live site. The mobile demo is recreated from the Flutter UI and runs on dummy data (sign in with the pre-filled demo account); it is not the official app.',
      id: 'Tampilan web dari situs live. Demo mobile dibuat ulang dari UI Flutter dan berjalan dengan data dummy (masuk dengan akun demo yang sudah terisi); bukan aplikasi resmi.',
    },
    links: [
      { label: { en: 'Open web app ↗', id: 'Buka aplikasi web ↗' }, url: 'https://cherry-ticket-web.vercel.app' },
      { label: { en: 'Try mobile demo ↗', id: 'Coba demo mobile ↗' }, url: 'https://cherry-ticket-mobile-demo.vercel.app' },
    ],
    featured: false,
  },
  {
    slug: 'siatma-mobile',
    name: 'Siatma Mobile',
    year: 2021,
    platform: { en: 'MOBILE', id: 'MOBILE' },
    categories: ['mobile'],
    logo: { kind: 'mark', src: asset('projects/logo-siatma.png'), bg: '#ffffff' },
    tagline: { en: 'Student portal app for schedules, grades and attendance.', id: 'Aplikasi portal mahasiswa untuk jadwal, nilai, dan presensi.' },
    description: {
      en: 'A cross-platform student portal for Universitas Atma Jaya Yogyakarta, built at the campus IT office: class and exam schedules, study results (KHS and DHS), attendance per meeting, course evaluations, payments and campus news, backed by internal ASP.NET Core APIs.',
      id: 'Aplikasi portal mahasiswa lintas platform untuk Universitas Atma Jaya Yogyakarta, dibuat di kantor IT kampus: jadwal kuliah dan ujian, hasil studi (KHS dan DHS), presensi per pertemuan, evaluasi mata kuliah, pembayaran, dan berita kampus, didukung API internal ASP.NET Core.',
    },
    stack: ['Flutter', 'Dart', 'Provider', 'ASP.NET Core', 'SQL Server'],
    highlights: [
      { en: 'Dashboard with news, today’s classes and quick access to grades, attendance, evaluations and payments', id: 'Dasbor dengan berita, kuliah hari ini, dan akses cepat ke nilai, presensi, evaluasi, dan pembayaran' },
      { en: 'Class and exam schedules, KHS and DHS study results with course search', id: 'Jadwal kuliah dan ujian, hasil studi KHS dan DHS dengan pencarian mata kuliah' },
      { en: 'Attendance for all 16 meetings of each course, plus course evaluation forms', id: 'Presensi 16 pertemuan tiap mata kuliah, serta form evaluasi mata kuliah' },
    ],
    device: 'phone',
    windowPath: 'siatma-mobile / dashboard',
    slides: [
      { label: { en: 'Dashboard', id: 'Dasbor' }, src: asset('projects/siatma-1.jpg') },
      { label: { en: 'Schedule', id: 'Jadwal' }, src: asset('projects/siatma-2.jpg') },
      { label: { en: 'Grades', id: 'Nilai' }, src: asset('projects/siatma-3.jpg') },
      { label: { en: 'Attendance', id: 'Presensi' }, src: asset('projects/siatma-4.jpg') },
    ],
    footnote: {
      en: 'Screens recreated from the app’s Flutter UI. The live demo is interactive with dummy data (log in with 190000000 / demo); it is not the official campus app.',
      id: 'Tampilan dibuat ulang dari UI Flutter aplikasinya. Demo live-nya interaktif dengan data dummy (masuk dengan 190000000 / demo); bukan aplikasi resmi kampus.',
    },
    liveUrl: 'https://siatma-mobile-demo.vercel.app',
    featured: false,
  },
  {
    slug: 'dolan-travel',
    name: 'Dolan Travel',
    year: 2021,
    platform: { en: 'WEB · COMPETITION WINNER', id: 'WEB · JUARA LOMBA' },
    categories: ['web'],
    logo: { kind: 'tile', src: asset('projects/logo-dolan.svg') },
    tagline: { en: 'Competition-winning travel planner website.', id: 'Website perencana perjalanan, juara lomba.' },
    description: {
      en: 'A travel planning website built for a competition, where it won. Visitors pick a destination, date and budget to book a trip, browse recommended destinations, see the services on offer (travel plans, accommodation and travel protection) and read testimonials.',
      id: 'Website perencana perjalanan yang dibuat untuk lomba dan berhasil menang. Pengunjung memilih destinasi, tanggal, dan budget untuk memesan perjalanan, melihat rekomendasi destinasi, layanan yang ditawarkan (rencana perjalanan, akomodasi, dan proteksi perjalanan), serta membaca testimoni.',
    },
    stack: ['Vue 2', 'Vuex', 'Vue Router', 'Tailwind CSS', 'AOS', 'Globe.gl'],
    highlights: [
      { en: 'Won the competition it was built for', id: 'Menang di lomba yang diikuti' },
      { en: 'Booking bar with destination, date and budget, plus a destination carousel', id: 'Form booking dengan destinasi, tanggal, dan budget, serta carousel destinasi' },
      { en: 'Built with a team of three; I was the main contributor', id: 'Dibuat bersama tim bertiga; saya kontributor utama' },
    ],
    device: 'browser',
    windowPath: 'dolan-travel / home',
    slides: [
      { label: { en: 'Home', id: 'Beranda' }, src: asset('projects/dolan-1.jpg'), path: 'dolan-travel / home' },
      { label: { en: 'Highlights', id: 'Sorotan' }, src: asset('projects/dolan-2.jpg'), path: 'dolan-travel / home' },
      { label: { en: 'Destinations', id: 'Destinasi' }, src: asset('projects/dolan-3.jpg'), path: 'dolan-travel / home' },
      { label: { en: 'Services', id: 'Layanan' }, src: asset('projects/dolan-4.jpg'), path: 'dolan-travel / home' },
      { label: { en: 'Testimonials', id: 'Testimoni' }, src: asset('projects/dolan-5.jpg'), path: 'dolan-travel / home' },
      { label: { en: 'About', id: 'Tentang' }, src: asset('projects/dolan-6.jpg'), path: 'dolan-travel / about' },
    ],
    footnote: { en: 'Screens from the live site.', id: 'Tampilan dari situs live.' },
    liveUrl: 'https://fedtravel.vercel.app',
    featured: false,
  },
  {
    slug: 'akb-korean-bbq',
    demo: true,
    name: 'AKB Korean BBQ',
    year: 2021,
    platform: { en: 'FULLSTACK · COURSE PROJECT', id: 'FULLSTACK · TUGAS KULIAH' },
    categories: ['web', 'fullstack'],
    logo: { kind: 'tile', src: asset('projects/logo-akb.png') },
    tagline: { en: 'Restaurant management system for a Korean BBQ.', id: 'Sistem manajemen restoran Korean BBQ.' },
    description: {
      en: 'A restaurant management system for a Korean BBQ restaurant, built for a software engineering course (P3L): staff sign in by role to manage the menu, tables, reservations, orders, payments, ingredient stock and employees, and owners get income, expense, sales and stock reports.',
      id: 'Sistem manajemen restoran untuk restoran Korean BBQ, dibuat untuk mata kuliah P3L: staf masuk sesuai jabatan untuk mengelola menu, meja, reservasi, pesanan, pembayaran, stok bahan, dan karyawan, sementara owner mendapat laporan pendapatan, pengeluaran, penjualan, dan stok.',
    },
    stack: ['Vue 2', 'Vuetify', 'Laravel 7', 'Passport', 'MySQL'],
    highlights: [
      { en: 'Role-based access for five roles: owner, operational manager, chef, waiter and cashier', id: 'Akses berbasis jabatan untuk lima peran: owner, operational manager, chef, waiter, dan cashier' },
      { en: 'Orders, tables, reservations and payments, with ingredient stock in, out and waste', id: 'Pesanan, meja, reservasi, dan pembayaran, dengan stok bahan masuk, keluar, dan sisa' },
      { en: 'Income, expense, sales and stock reports exported to PDF', id: 'Laporan pendapatan, pengeluaran, penjualan, dan stok yang bisa diekspor ke PDF' },
    ],
    device: 'browser',
    windowPath: 'akb-korean-bbq / login',
    slides: [{ label: { en: 'Login', id: 'Masuk' }, src: asset('projects/akb-1.jpg') }],
    footnote: {
      en: 'Live demo with sample data on Vercel; changes reset automatically.',
      id: 'Demo live dengan data contoh di Vercel; perubahan ter-reset otomatis.',
    },
    liveUrl: 'https://akb-korean-bbq.vercel.app',
    featured: false,
  },
  {
    slug: 'hotel-alpha',
    demo: true,
    name: 'Hotel Alpha',
    year: 2019,
    platform: { en: 'DESKTOP APP · WEB DEMO', id: 'APLIKASI DESKTOP · DEMO WEB' },
    categories: ['web'],
    logo: { kind: 'tile', src: asset('projects/logo-hotel.svg') },
    tagline: { en: 'Hotel management desktop app in Java Swing, running live in the browser.', id: 'Aplikasi manajemen hotel desktop dengan Java Swing, jalan langsung di browser.' },
    description: {
      en: 'A hotel management desktop application written in Java for an object-oriented programming course (PBO). Guests register, check in to a room and check out; staff see which rooms are free; admins manage employees, see all rooms and read the report of finished stays. It follows a layered design with model, DAO, control and UI packages, custom exceptions for validation, and an Access database. The original Swing app now runs in the browser through CheerpJ.',
      id: 'Aplikasi manajemen hotel desktop dalam Java untuk mata kuliah Pemrograman Berorientasi Objek (PBO). Tamu mendaftar, check-in ke kamar, dan check-out; staff melihat kamar mana yang kosong; admin mengelola pegawai, melihat semua kamar, dan membaca laporan menginap yang sudah selesai. Strukturnya berlapis dengan paket model, DAO, control, dan UI, exception khusus untuk validasi, serta database Access. Aplikasi Swing aslinya kini berjalan di browser lewat CheerpJ.',
    },
    stack: ['Java', 'Swing', 'MS Access', 'UCanAccess', 'CheerpJ'],
    highlights: [
      { en: 'Three roles (admin, staff, guest) with their own menus, plus self-registration', id: 'Tiga peran (admin, staff, tamu) dengan menu masing-masing, plus pendaftaran akun sendiri' },
      { en: 'Layered OOP design: model, DAO, control and UI packages with custom validation exceptions', id: 'Desain OOP berlapis: paket model, DAO, control, dan UI dengan exception validasi khusus' },
      { en: 'Runs unchanged in the browser with a sample database of fictional people', id: 'Berjalan tanpa mengubah logika di browser dengan database contoh berisi orang fiktif' },
    ],
    device: 'browser',
    windowPath: 'hotel-alpha / login',
    slides: [
      { label: { en: 'Login', id: 'Masuk' }, src: asset('projects/hotel-1.png'), path: 'hotel-alpha / login' },
      { label: { en: 'Admin menu', id: 'Menu admin' }, src: asset('projects/hotel-2.png'), path: 'hotel-alpha / admin' },
      { label: { en: 'Rooms', id: 'Kamar' }, src: asset('projects/hotel-3.png'), path: 'hotel-alpha / show-kamar' },
      { label: { en: 'Report', id: 'Laporan' }, src: asset('projects/hotel-4.png'), path: 'hotel-alpha / laporan' },
      { label: { en: 'Guest menu', id: 'Menu tamu' }, src: asset('projects/hotel-5.png'), path: 'hotel-alpha / tamu' },
    ],
    footnote: {
      en: 'Live demo runs the original Java app in your browser with demo accounts shown on the page; data stays on your device.',
      id: 'Demo live menjalankan aplikasi Java asli di browser kamu dengan akun demo tertera di halamannya; data tetap di perangkatmu.',
    },
    liveUrl: 'https://hotel-alpha-pbo.vercel.app',
    featured: false,
  },
  {
    slug: 'la-grande-pos',
    name: 'La Grande POS',
    year: 2019,
    platform: { en: 'CONSOLE APP · WEB DEMO', id: 'APLIKASI KONSOL · DEMO WEB' },
    categories: ['web'],
    logo: { kind: 'tile', src: asset('projects/logo-lagrande.svg') },
    tagline: { en: 'Restaurant cashier in C with multilinked lists and a colour console UI, running live in the browser.', id: 'Kasir restoran dalam C dengan multilist dan antarmuka konsol berwarna, jalan langsung di browser.' },
    description: {
      en: 'A cashier program in C for the fictional La Grande restaurant, built by a team of four for a data structures course (Struktur Data dan Algoritma). Waiters add bills per table, update or combine them, split one bill into several and take payment, and the owner sees the best and worst selling menu and the profit. Bills and orders live in multilinked lists, the menu is kept in linked lists, and everything is saved to text files. It runs as a keyboard-driven console UI with coloured, animated borders, and the original C code now runs in the browser, compiled to WebAssembly.',
      id: 'Program kasir dalam bahasa C untuk restoran fiktif La Grande, dibuat bertim empat untuk mata kuliah Struktur Data dan Algoritma. Pelayan menambah nota per meja, mengubah atau menggabungkannya, memisah satu nota menjadi beberapa lalu menerima pembayaran, dan pemilik melihat menu terlaku, menu tidak laku, serta keuntungan. Nota dan pesanan disimpan dalam multilist, menu dalam linked list, dan semuanya ditulis ke berkas teks. Antarmukanya konsol berbasis keyboard dengan border berwarna dan beranimasi, dan kode C aslinya kini berjalan di browser lewat WebAssembly.',
    },
    stack: ['C', 'Linked list', 'Multilist', 'File handling', 'WebAssembly'],
    highlights: [
      { en: 'Multilinked lists: a list of bills, each holding its own list of ordered items', id: 'Multilist: daftar nota, masing-masing menyimpan daftar pesanannya sendiri' },
      { en: 'Add, update, combine and split bills; payment is refused when the cash is short', id: 'Tambah, ubah, gabung, dan pisah nota; pembayaran ditolak jika uang kurang' },
      { en: 'Profit report with best and worst selling menu; menu and bills saved to text files', id: 'Laporan keuntungan dengan menu terlaku dan tidak laku; menu dan nota disimpan ke berkas teks' },
    ],
    device: 'browser',
    windowPath: 'la-grande-pos / menu',
    slides: [
      { label: { en: 'Main menu', id: 'Menu utama' }, src: asset('projects/lagrande-1.png'), path: 'la-grande-pos / menu' },
      { label: { en: 'Menu list', id: 'Daftar menu' }, src: asset('projects/lagrande-2.png'), path: 'la-grande-pos / admin' },
      { label: { en: 'Add bill', id: 'Tambah nota' }, src: asset('projects/lagrande-3.png'), path: 'la-grande-pos / add-bill' },
      { label: { en: 'Paid bills', id: 'Nota terbayar' }, src: asset('projects/lagrande-4.png'), path: 'la-grande-pos / show-pay-bill' },
      { label: { en: 'Report', id: 'Laporan' }, src: asset('projects/lagrande-5.png'), path: 'la-grande-pos / laporan' },
    ],
    footnote: {
      en: 'Live demo runs the original C code in your browser with the sample data from the project; changes stay on your device.',
      id: 'Demo live menjalankan kode C asli di browser kamu dengan data contoh dari proyeknya; perubahan tetap di perangkatmu.',
    },
    liveUrl: 'https://la-grande-kasir.vercel.app',
    featured: false,
  },
  {
    slug: 'atma-jaya-super-mall',
    name: 'Atma Jaya Super Mall',
    year: 2019,
    platform: { en: 'CONSOLE APP · WEB DEMO', id: 'APLIKASI KONSOL · DEMO WEB' },
    categories: ['web'],
    logo: { kind: 'tile', src: asset('projects/logo-kios.svg') },
    tagline: { en: 'Mall stall rental manager written in C, running live in the browser.', id: 'Aplikasi pengelola sewa kios mal dalam bahasa C, jalan langsung di browser.' },
    description: {
      en: 'A console program in C for managing stalls in a shopping mall: create stalls (regular or exclusive), register up to five tenants per stall with rental dates, and see occupancy, rental length, total income and the busiest tenants. Built as a first-year final project (Dasar Pemrograman) in a team of three. The original C code now runs in the browser, compiled to WebAssembly.',
      id: 'Program konsol bahasa C untuk mengelola kios di mal: membuat kios (biasa atau eksklusif), mendaftarkan hingga lima penyewa per kios beserta tanggal sewa, lalu melihat keterisian, lama sewa, total pendapatan, dan penyewa terbanyak. Dibuat sebagai tugas besar Dasar Pemrograman semester 2 dalam tim bertiga. Kode C aslinya kini berjalan di browser lewat WebAssembly.',
    },
    stack: ['C', 'Dev-C++', 'WebAssembly', 'Emscripten'],
    highlights: [
      { en: 'Keyboard-driven menus with animated borders, built from console cursor and colour calls', id: 'Menu berbasis keyboard dengan border beranimasi, dibangun dari kursor dan warna konsol' },
      { en: 'Stalls and tenants saved to a binary file; rental length and price computed from dates', id: 'Data kios dan penyewa disimpan ke file biner; lama sewa dan harga dihitung dari tanggal' },
      { en: 'Runs unchanged in the browser: Windows console calls were re-implemented for a web terminal', id: 'Berjalan tanpa mengubah logika di browser: pemanggilan konsol Windows diimplementasikan ulang untuk terminal web' },
    ],
    device: 'browser',
    windowPath: 'atmajaya-super-mall / menu',
    slides: [
      { label: { en: 'Main menu', id: 'Menu utama' }, src: asset('projects/kios-1.png'), path: 'atmajaya-super-mall / menu' },
      { label: { en: 'Stall menu', id: 'Menu kios' }, src: asset('projects/kios-2.png'), path: 'atmajaya-super-mall / kios' },
      { label: { en: 'Tenants', id: 'Penyewa' }, src: asset('projects/kios-3.png'), path: 'atmajaya-super-mall / penyewa' },
      { label: { en: 'Display menu', id: 'Menu tampil' }, src: asset('projects/kios-4.png'), path: 'atmajaya-super-mall / tampil' },
      { label: { en: 'Stall details', id: 'Detail kios' }, src: asset('projects/kios-5.png'), path: 'atmajaya-super-mall / detail-kios' },
    ],
    footnote: {
      en: 'Live demo runs the original C code in your browser; data stays on your device.',
      id: 'Demo live menjalankan kode C asli di browser kamu; data tetap di perangkatmu.',
    },
    liveUrl: 'https://atmajaya-super-mall.vercel.app',
    featured: false,
  },
  {
    slug: 'ckb-logistics',
    name: 'CKB Logistics',
    year: 2026,
    platform: { en: 'MOBILE', id: 'MOBILE' },
    categories: ['mobile', 'fullstack'],
    logo: { kind: 'mark', src: asset('projects/logo-ckb.png'), bg: '#29382e' },
    tagline: { en: 'Driver app for delivery updates and trip plan scans.', id: 'Aplikasi driver untuk update pengiriman dan scan trip plan.' },
    description: {
      en: 'A mobile e-tracking app for logistics drivers: scan a trip plan QR code, create jobs, and update each delivery leg step by step from release to departure to arrival, backed by a service that syncs with the back-office systems.',
      id: 'Aplikasi e-tracking mobile untuk driver logistik: scan QR trip plan, buat job, dan update setiap leg pengiriman langkah demi langkah dari release, keberangkatan, hingga kedatangan, didukung layanan yang tersinkron dengan sistem back-office.',
    },
    stack: ['Flutter', 'Dart', 'Node.js', 'Express', 'SQL Server'],
    highlights: [
      { en: 'Step-by-step delivery updates with swipe actions and item-count checks on arrival', id: 'Update pengiriman bertahap dengan aksi swipe dan cek jumlah barang saat tiba' },
      { en: 'QR scan of trip plans and job creation from the field', id: 'Scan QR trip plan dan pembuatan job langsung dari lapangan' },
      { en: 'Node.js service syncing trip legs from Ramco ERP, with evidence upload and WMS lookups', id: 'Layanan Node.js yang menyinkronkan trip leg dari Ramco ERP, dengan unggah bukti dan lookup WMS' },
    ],
    device: 'phone',
    windowPath: 'ckb-logistics / shipment-update',
    slides: [
      { label: { en: 'Shipment Update', id: 'Update Pengiriman' }, src: asset('projects/ckb-1.png') },
      { label: { en: 'Jobs', id: 'Job' }, src: asset('projects/ckb-2.png') },
      { label: { en: 'Scan QR', id: 'Scan QR' }, src: asset('projects/ckb-3.png') },
      { label: { en: 'Arrival', id: 'Kedatangan' }, src: asset('projects/ckb-4.png') },
    ],
    footnote: { en: 'Design screens with sample data. Source is private.', id: 'Tampilan desain dengan data contoh. Kode sumber privat.' },
    featured: true,
  },
  {
    slug: 'kost-simulator',
    name: 'Kost Simulator',
    year: 2026,
    platform: { en: 'IOS & MACOS', id: 'IOS & MACOS' },
    categories: ['mobile'],
    logo: { kind: 'tile', src: asset('projects/logo-kost.png') },
    tagline: { en: 'Cozy room decorator with live weather and a focus timer.', id: 'Dekorasi kamar kost dengan cuaca langsung dan focus timer.' },
    description: {
      en: 'A cozy little kost room that is all yours: decorate it your way, watch the weather and time of day change outside the window, and study alongside a focus timer.',
      id: 'Kamar kost mungil yang sepenuhnya milikmu: dekorasi sesukamu, lihat cuaca dan waktu berganti di luar jendela, dan belajar ditemani focus timer.',
    },
    stack: ['Swift', 'SwiftUI', 'SceneKit', 'AVFoundation'],
    highlights: [
      { en: 'Furniture catalog and free-form room layout, saved on the device', id: 'Katalog furnitur dan tata letak kamar bebas, tersimpan di perangkat' },
      { en: 'Live weather and day-night cycle rendered in the 3D room', id: 'Cuaca langsung dan siklus siang-malam di dalam kamar 3D' },
      { en: 'Focus timer with notifications and ambient music', id: 'Focus timer dengan notifikasi dan musik ambient' },
    ],
    device: 'browser',
    windowPath: 'kost-simulator / welcome',
    slides: [
      { label: { en: 'Welcome', id: 'Sambutan' }, src: asset('projects/kost-1.jpg') },
      { label: { en: 'Room', id: 'Kamar' }, src: asset('projects/kost-2.jpg') },
      { label: { en: 'Layout', id: 'Tata letak' }, src: asset('projects/kost-3.jpg') },
      { label: { en: 'Furniture', id: 'Furnitur' }, src: asset('projects/kost-4.jpg') },
    ],
    footnote: { en: 'Screenshots from the App Store listing.', id: 'Screenshot dari halaman App Store.' },
    appStoreUrl: 'https://apps.apple.com/us/app/kost-simulator/id6826880909',
    featured: true,
  },
  {
    slug: 'lectio',
    name: 'Lectio',
    year: 2026,
    platform: { en: 'IOS', id: 'IOS' },
    categories: ['mobile'],
    logo: { kind: 'tile', src: asset('projects/logo-lectio.png') },
    tagline: { en: 'Reading companion with a character relationship map.', id: 'Teman membaca dengan peta relasi karakter.' },
    description: {
      en: 'A reading companion for tracking books, characters and how they relate: browse your saved books, map characters and their relationships on a canvas, and keep detailed notes for each one.',
      id: 'Teman membaca untuk mencatat buku, karakter, dan relasinya: jelajahi buku tersimpan, petakan karakter dan hubungannya di kanvas, dan simpan catatan detail untuk setiap karakter.',
    },
    stack: ['Swift', 'SwiftUI', 'SQLite.swift', 'PhotosUI'],
    highlights: [
      { en: 'Draggable character map with relationship lines', id: 'Peta karakter yang bisa digeser dengan garis relasi' },
      { en: 'Character details with description, traits and interacted characters', id: 'Detail karakter dengan deskripsi, sifat, dan karakter yang berinteraksi' },
      { en: 'Local SQLite storage for books and characters', id: 'Penyimpanan SQLite lokal untuk buku dan karakter' },
    ],
    device: 'phone',
    windowPath: 'lectio / saved-books',
    slides: [
      { label: { en: 'Saved Books', id: 'Buku Tersimpan' }, src: asset('projects/lectio-1.png') },
      { label: { en: 'Character Map', id: 'Peta Karakter' }, src: asset('projects/lectio-2.png') },
      { label: { en: 'Character Details', id: 'Detail Karakter' }, src: asset('projects/lectio-3.png') },
      { label: { en: 'Traits & Notes', id: 'Sifat & Catatan' }, src: asset('projects/lectio-4.png') },
    ],
    team: ['Jatayu Muhammad Wicaksono', 'Muhammad Rayhan Nanda', 'Daud Dimas Prasetyo', 'Risanto Mulyo', 'Marthiza Fikriya Mulyadi', 'William Lourensius'],
    footnote: { en: 'Captured from the iOS simulator with sample data.', id: 'Diambil dari simulator iOS dengan data contoh.' },
    featured: true,
  },
  {
    slug: 'nowi',
    name: 'Nowi',
    year: 2026,
    platform: { en: 'IOS', id: 'IOS' },
    categories: ['mobile', 'fullstack'],
    logo: { kind: 'tile', src: asset('projects/logo-nowi.png') },
    tagline: { en: 'Event-gated proximity discovery with GPS check-in.', id: 'Discovery berbasis acara dengan check-in GPS.' },
    description: {
      en: 'Event-gated proximity social discovery: find events on a map, check in once you are at the venue, and see who else is there, with no public profiles and no rejection.',
      id: 'Social discovery berbasis kedekatan yang dibatasi acara: temukan acara di peta, check-in saat sudah di lokasi, dan lihat siapa saja yang ada di sana, tanpa profil publik dan tanpa penolakan.',
    },
    stack: ['Swift', 'SwiftUI', 'Vapor', 'PostgreSQL', 'Redis'],
    highlights: [
      { en: 'Event discovery with map search, trending lists and bookmarks', id: 'Discovery acara dengan pencarian peta, daftar trending, dan bookmark' },
      { en: 'Check-in gated by GPS: radar only turns on within 500 m of the venue', id: 'Check-in dibatasi GPS: radar hanya aktif dalam radius 500 m dari lokasi' },
      { en: 'BLE radar and UWB ranging once two people match', id: 'Radar BLE dan UWB ranging setelah dua orang cocok' },
    ],
    device: 'phone',
    windowPath: 'nowi / map',
    slides: [
      { label: { en: 'Map', id: 'Peta' }, src: asset('projects/nowi-1.png') },
      { label: { en: 'Search', id: 'Cari' }, src: asset('projects/nowi-2.png') },
      { label: { en: 'Event Detail', id: 'Detail Acara' }, src: asset('projects/nowi-3.png') },
      { label: { en: 'Check-in', id: 'Check-in' }, src: asset('projects/nowi-4.png') },
    ],
    footnote: { en: 'Screens from the app design. Posters and avatars are sample content.', id: 'Tampilan dari desain aplikasi. Poster dan avatar adalah konten contoh.' },
    featured: true,
  },
  {
    slug: 'seaseek',
    name: 'SeaSeek',
    year: 2026,
    platform: { en: 'IOS', id: 'IOS' },
    categories: ['mobile'],
    logo: { kind: 'tile', src: asset('projects/logo-seaseek.png') },
    tagline: { en: 'Offline fish recognition for 122 species.', id: 'Pengenalan ikan offline untuk 122 spesies.' },
    description: {
      en: 'An offline app that recognises fish and aquarium animals from the camera and shows kid-friendly facts. Players explore zones on an island map, collect animal cards and fill a scrapbook.',
      id: 'Aplikasi offline yang mengenali ikan dan hewan akuarium dari kamera dan menampilkan fakta ramah anak. Pemain menjelajahi zona di peta pulau, mengoleksi kartu hewan, dan mengisi scrapbook.',
    },
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'Core ML', 'Vision', 'PyTorch'],
    highlights: [
      { en: 'On-device Core ML recognition, trained on a custom dataset of 122 species', id: 'Pengenalan Core ML di perangkat, dilatih dengan dataset khusus 122 spesies' },
      { en: 'Gamified journeys: island map, zones, quests and a collection of cards', id: 'Perjalanan bergaya game: peta pulau, zona, misi, dan koleksi kartu' },
      { en: 'Accessibility work: VoiceOver and Large Text support', id: 'Aksesibilitas: dukungan VoiceOver dan Large Text' },
    ],
    device: 'phone',
    windowPath: 'seaseek / home',
    slides: [
      { label: { en: 'Home', id: 'Beranda' }, src: asset('projects/seaseek-1.png') },
      { label: { en: 'Island Map', id: 'Peta Pulau' }, src: asset('projects/seaseek-2.png') },
      { label: { en: 'Collection', id: 'Koleksi' }, src: asset('projects/seaseek-3.png') },
      { label: { en: 'Catch', id: 'Tangkapan' }, src: asset('projects/seaseek-4.png') },
    ],
    footnote: { en: 'App Store screenshots. Built with a team (product manager and UI designer).', id: 'Screenshot App Store. Dibangun bersama tim (product manager dan UI designer).' },
    appStoreUrl: 'https://apps.apple.com/us/app/seaseek/id6833073240',
    featured: true,
  },
];

// Sort is stable, so projects from the same year keep their order above.
export const projects = [...allProjects].sort((a, b) => b.year - a.year);

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
