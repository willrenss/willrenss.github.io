import type { L10n } from '../i18n';
import { asset } from './projects';

const same = (s: string): L10n => ({ en: s, id: s });

export const contact = {
  email: 'wlourensius@gmail.com',
  phone: '+62 813 4680 0553',
  phoneHref: 'tel:+6281346800553',
  whatsappHref: 'https://wa.me/6281346800553',
  github: 'https://github.com/willrenss',
  githubLabel: 'github.com/willrenss',
  linkedin: 'https://www.linkedin.com/in/willrens',
  linkedinLabel: 'linkedin.com/in/willrens',
};

export type Experience = { period: L10n; role: L10n; company: L10n; tags?: L10n[]; bullets: L10n[] };

export const experience: Experience[] = [
  {
    period: { en: 'Feb 2025 – Present', id: 'Feb 2025 – Sekarang' },
    role: same('Software Developer'),
    company: { en: 'PT Bina Talenta, outsourced to PT Mitra Solusi Telematika', id: 'PT Bina Talenta, outsource ke PT Mitra Solusi Telematika' },
    tags: [
      { en: 'Project · Trakindo', id: 'Proyek · Trakindo' },
      { en: 'Project · CKB Logistics', id: 'Proyek · CKB Logistics' },
    ],
    bullets: [
      { en: 'Handled and delivered projects for Trakindo and CKB Logistics as an outsourced developer', id: 'Menangani dan menyelesaikan proyek untuk Trakindo dan CKB Logistics sebagai developer outsource' },
      { en: 'Recently also working with Flutter for mobile and Node.js for backend development', id: 'Belakangan juga menggunakan Flutter untuk mobile dan Node.js untuk pengembangan backend' },
      { en: 'Developed and maintained real-time communication features and content management systems for production applications', id: 'Mengembangkan dan memelihara fitur komunikasi real-time dan sistem manajemen konten untuk aplikasi produksi' },
      { en: 'Designed and implemented real-time chat UI using React with WebSocket integration (SignalR), supporting edit, reply, media upload, preview, and download capabilities', id: 'Merancang dan mengimplementasikan UI chat real-time dengan React dan integrasi WebSocket (SignalR), mendukung edit, balas, unggah media, pratinjau, dan unduh' },
      { en: 'Built custom CMS featuring dynamic form tabs and interactive diagrams with React and Vite from design specifications', id: 'Membangun CMS khusus dengan tab form dinamis dan diagram interaktif menggunakan React dan Vite dari spesifikasi desain' },
      { en: 'Implemented Role-Based Access Control (RBAC) system with permission masks for multi-tier user management', id: 'Mengimplementasikan sistem Role-Based Access Control (RBAC) dengan permission mask untuk manajemen pengguna berjenjang' },
      { en: 'Maintained and extended custom SCSS modules following BEM methodology for consistent component styling', id: 'Memelihara dan memperluas modul SCSS kustom dengan metodologi BEM agar gaya komponen konsisten' },
      { en: 'Optimized data fetching with caching strategies to reduce API calls and improve application performance', id: 'Mengoptimalkan pengambilan data dengan strategi caching untuk mengurangi panggilan API dan meningkatkan performa aplikasi' },
    ],
  },
  {
    period: same('Apr 2023 – Apr 2024'),
    role: same('Web Developer'),
    company: same('Solid Team'),
    bullets: [
      { en: 'Designed and built full-stack alumni engagement platform with activity tracking and social features', id: 'Merancang dan membangun platform keterlibatan alumni full-stack dengan pelacakan aktivitas dan fitur sosial' },
      { en: 'Collaborated on UX/UI design ideation and prototyping, ensuring user-centered feature development', id: 'Berkolaborasi dalam ide dan prototipe desain UX/UI untuk memastikan pengembangan fitur berpusat pada pengguna' },
      { en: 'Developed responsive frontend using Vue 3 and TypeScript with component-based architecture', id: 'Mengembangkan frontend responsif dengan Vue 3 dan TypeScript berarsitektur berbasis komponen' },
      { en: 'Architected and implemented backend APIs using Laravel with database schema design and migrations', id: 'Merancang arsitektur dan mengimplementasikan API backend dengan Laravel, termasuk desain skema database dan migrasi' },
    ],
  },
  {
    period: same('Jul 2021 – Jan 2022'),
    role: same('Mobile Developer'),
    company: same('Kantor Sistem dan Informasi, UAJY'),
    bullets: [
      { en: 'Developed internal-use APIs using ASP.NET Core for institutional management systems', id: 'Mengembangkan API untuk keperluan internal dengan ASP.NET Core untuk sistem manajemen institusi' },
      { en: 'Built cross-platform student portal application using Flutter, providing access to schedules, grades, and attendance records', id: 'Membangun aplikasi portal mahasiswa lintas platform dengan Flutter untuk jadwal, nilai, dan data kehadiran' },
    ],
  },
];

export type Education = { period: L10n; title: L10n; institution: L10n; description: L10n };

export const education: Education[] = [
  {
    period: { en: 'Feb 2026 – Dec 2026', id: 'Feb 2026 – Des 2026' },
    title: { en: 'Learner · Swift & iOS Development', id: 'Learner · Swift & iOS Development' },
    institution: { en: 'Apple Developer Academy @Binus South Tangerang', id: 'Apple Developer Academy @Binus Tangerang Selatan' },
    description: {
      en: 'Cohort 9. Intensive program in Apple ecosystem development and iOS app creation, taken as a learner alongside my role at PT Mitra Solusi Telematika',
      id: 'Cohort 9. Program intensif pengembangan ekosistem Apple dan pembuatan aplikasi iOS, diikuti sebagai learner sambil tetap bekerja di PT Mitra Solusi Telematika',
    },
  },
  {
    period: { en: 'Aug 2018 – Jan 2023', id: 'Agu 2018 – Jan 2023' },
    title: { en: 'Bachelor of Computer Science (S.Kom.)', id: 'S.Kom. Informatika' },
    institution: same('Universitas Atma Jaya Yogyakarta'),
    description: { en: 'Major in Informatics. GPA 3.83 (Cum Laude), top graduate of the second graduation period (2022/2023).', id: 'IPK 3.83 (Cum Laude), lulusan terbaik periode wisuda kedua (2022/2023).' },
  },
  {
    period: { en: 'Jun 2015 – May 2018', id: 'Jun 2015 – Mei 2018' },
    title: { en: 'Senior High School', id: 'SMA' },
    institution: same('Frater Don Bosco Banjarmasin'),
    description: { en: 'Vice President of OSIS (2016/2017) · Most Favorite Student Award (2018)', id: 'Wakil Ketua OSIS (2016/2017) · Penghargaan Siswa Terfavorit (2018)' },
  },
];

export type Activity = { period: L10n; title: L10n; organization: L10n; bullets: L10n[] };

export const activities: Activity[] = [
  {
    period: { en: 'May 2020 – Dec 2022', id: 'Mei 2020 – Des 2022' },
    title: same('Student Staff'),
    organization: { en: 'Faculty of Industrial Technology', id: 'Fakultas Teknologi Industri' },
    bullets: [
      { en: 'Facilitated public lectures and educational events, and verified and managed student activity documentation', id: 'Memfasilitasi kuliah umum dan acara edukasi, serta memverifikasi dan mengelola dokumentasi kegiatan mahasiswa' },
      { en: 'Designed promotional materials and video content for faculty events and initiatives', id: 'Merancang materi promosi dan konten video untuk acara dan program fakultas' },
    ],
  },
  {
    period: { en: 'Sep 2018 – Aug 2020', id: 'Sep 2018 – Agu 2020' },
    title: { en: 'Event Division', id: 'Divisi Acara' },
    organization: same('HIMAFORKA'),
    bullets: [
      { en: 'Organized technical competitions and workshops for student development', id: 'Menyelenggarakan kompetisi teknis dan workshop untuk pengembangan mahasiswa' },
      { en: 'Served as emcee and event coordinator, and documented events through photography and videography', id: 'Menjadi MC dan koordinator acara, serta mendokumentasikan acara lewat foto dan video' },
    ],
  },
  {
    period: same('Sep 2018 – Sep 2019'),
    title: { en: 'Student Ambassador', id: 'Duta Mahasiswa' },
    organization: { en: 'Office of Cooperation & Promotion', id: 'Kantor Kerja Sama & Promosi' },
    bullets: [
      { en: 'Created interactive content showcasing university programs and student experiences', id: 'Membuat konten interaktif yang menampilkan program studi dan pengalaman mahasiswa' },
      { en: 'Participated in university roadshows and recruitment events at high schools throughout Indonesia', id: 'Mengikuti roadshow universitas dan acara rekrutmen di SMA di seluruh Indonesia' },
    ],
  },
  {
    period: { en: 'Oct 2020 – Oct 2022', id: 'Okt 2020 – Okt 2022' },
    title: { en: 'CIMB Niaga Scholarship Awardee (Kejar Mimpi)', id: 'Penerima Beasiswa CIMB Niaga (Kejar Mimpi)' },
    organization: same('CIMB Niaga'),
    bullets: [
      { en: 'Selected among 50 candidates from over 24,800 applicants in highly competitive national scholarship program', id: 'Terpilih di antara 50 kandidat dari lebih 24.800 pendaftar pada beasiswa nasional yang sangat kompetitif' },
      { en: 'Created and published social media content for CIMB Niaga (4 posts weekly on Instagram)', id: 'Membuat dan memublikasikan konten media sosial untuk CIMB Niaga (4 unggahan per minggu di Instagram)' },
      { en: 'Participated in community engagement initiatives including educational outreach, environmental sustainability, and social missions in Nusa Tenggara Timur', id: 'Mengikuti kegiatan pemberdayaan masyarakat: edukasi, keberlanjutan lingkungan, dan misi sosial di Nusa Tenggara Timur' },
    ],
  },
];

export type SkillGroup = { title: L10n; summary: string; icons: { src: string; name: string }[] };

const icon = (i: number, name: string) => ({ src: asset(`skills/s${i}.svg`), name });

export const skillGroups: SkillGroup[] = [
  {
    title: same('Frontend'),
    summary: 'React, Vue.js, Flutter, Pinia, Redux, TypeScript, SCSS.',
    icons: [icon(0, 'React'), icon(1, 'Vue.js'), icon(2, 'Flutter'), icon(3, 'TypeScript'), icon(4, 'JavaScript')],
  },
  {
    title: same('Backend'),
    summary: 'Laravel, ASP.NET Core, Express.js, Node.js, Vapor, REST APIs.',
    icons: [icon(5, 'Laravel'), icon(6, '.NET'), icon(7, 'Node.js'), icon(8, 'PHP'), icon(9, 'C#')],
  },
  {
    title: { en: 'Databases', id: 'Database' },
    summary: 'MySQL, SQL Server, PostgreSQL, SQLite.',
    icons: [icon(10, 'MySQL'), icon(11, 'PostgreSQL'), icon(12, 'SQL Server'), icon(13, 'SQLite'), icon(14, 'Firebase')],
  },
  {
    title: { en: 'Tools & craft', id: 'Tools & keahlian' },
    summary: 'Git, GitHub, Figma, Postman, Azure, UI/UX design.',
    icons: [icon(15, 'Git'), icon(16, 'GitHub'), icon(17, 'Figma'), { src: asset('skills/postman.svg'), name: 'Postman' }, icon(19, 'Azure')],
  },
];

export const softSkills: L10n[] = [
  { en: 'Communication', id: 'Komunikasi' },
  { en: 'Adaptability', id: 'Adaptabilitas' },
  { en: 'Teamwork', id: 'Kerja sama tim' },
  { en: 'Event coordination', id: 'Koordinasi acara' },
  { en: 'Public speaking', id: 'Public speaking' },
  { en: 'Mentoring', id: 'Mentoring' },
  { en: 'Problem solving', id: 'Pemecahan masalah' },
  { en: 'Product thinking', id: 'Product thinking' },
];

export const techRibbon = 'REACT   /   VUE 3   /   LARAVEL   /   ASP.NET CORE   /   FLUTTER   /   TYPESCRIPT   /   NODE.JS   /   FIGMA';
