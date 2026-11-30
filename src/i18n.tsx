import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'id';
export type L10n = { en: string; id: string };

const strings = {
  'nav.home': { en: 'Home', id: 'Beranda' },
  'nav.about': { en: 'About', id: 'Tentang' },
  'nav.work': { en: 'Work', id: 'Karya' },
  'nav.experience': { en: 'Experience', id: 'Pengalaman' },
  'nav.contact': { en: 'Contact me', id: 'Hubungi saya' },
  'nav.menu': { en: 'Menu', id: 'Menu' },
  'theme.toDark': { en: 'Switch to dark mode', id: 'Ganti ke mode gelap' },
  'theme.toLight': { en: 'Switch to light mode', id: 'Ganti ke mode terang' },
  'lang.label': { en: 'Language', id: 'Bahasa' },

  'hero.tag': { en: 'Software Developer · Jakarta', id: 'Software Developer · Jakarta' },
  'hero.title1': { en: 'Building web experiences that feel ', id: 'Membangun pengalaman web yang terasa ' },
  'hero.title2': { en: 'effortless.', id: 'mudah.' },
  'hero.intro': {
    en: 'I’m William. I build responsive, scalable interfaces in React and bring full-stack experience from Laravel, ASP.NET Core and Flutter projects. Today I focus on making the web feel intuitive.',
    id: 'Saya William. Saya membangun antarmuka yang responsif dan skalabel dengan React, dan berpengalaman full-stack lewat proyek Laravel, ASP.NET Core, dan Flutter. Kini saya fokus membuat web terasa intuitif.',
  },
  'hero.cta1': { en: 'See my work', id: 'Lihat karya saya' },
  'hero.cta2': { en: 'Get in touch', id: 'Hubungi saya' },
  'hero.scroll': { en: 'SCROLL DOWN  →', id: 'GULIR KE BAWAH  →' },
  'hero.photoAlt': { en: 'Portrait of William Lourensius', id: 'Foto William Lourensius' },

  'stats.1': { en: 'Featured projects', id: 'Proyek unggulan' },
  'stats.2': { en: 'GPA · Cum Laude', id: 'IPK · Cum Laude' },
  'stats.3': { en: 'Roles in industry & campus IT', id: 'Peran di industri & IT kampus' },
  'stats.4': { en: 'Kejar Mimpi scholarship', id: 'Beasiswa Kejar Mimpi' },

  'about.tag': { en: 'About', id: 'Tentang' },
  'about.title': { en: 'Good code starts with understanding people.', id: 'Kode yang baik berawal dari memahami orang.' },
  'about.bio': {
    en: 'I’m a Software Developer focused on React, building responsive and scalable interfaces that follow modern UX standards. A graduate of Atma Jaya Yogyakarta University (Cum Laude), I’m adaptable and enjoy mentoring younger students. This year, alongside my role at PT Mitra Solusi Telematika, I’m also a learner at Apple Developer Academy, growing in Swift and iOS.',
    id: 'Saya Software Developer yang berfokus pada React, membangun antarmuka responsif dan skalabel sesuai standar UX modern. Lulusan Universitas Atma Jaya Yogyakarta (Cum Laude), saya mudah beradaptasi dan senang membimbing adik-adik tingkat. Tahun ini, selain bekerja di PT Mitra Solusi Telematika, saya juga menjadi learner di Apple Developer Academy untuk mendalami Swift dan iOS.',
  },
  'about.h1': { en: 'Bachelor of Informatics · GPA 3.83', id: 'S.Kom. Informatika · IPK 3.83' },
  'about.h2': { en: 'Apple Developer Academy Learner 2026', id: 'Learner Apple Developer Academy 2026' },
  'about.h3': { en: 'CIMB Niaga Scholarship Awardee', id: 'Penerima Beasiswa CIMB Niaga' },

  'work.tag': { en: 'Projects', id: 'Proyek' },
  'work.title': { en: 'Things I’ve built', id: 'Yang sudah saya bangun' },
  'work.desc': { en: 'Enterprise platforms, campus systems and mobile apps.', id: 'Platform enterprise, sistem kampus, dan aplikasi mobile.' },
  'work.filter.all': { en: 'All', id: 'Semua' },
  'work.filter.mobile': { en: 'Mobile', id: 'Mobile' },
  'work.filter.web': { en: 'Web', id: 'Web' },
  'work.filter.fullstack': { en: 'Fullstack', id: 'Fullstack' },
  'work.filters': { en: 'Filter projects', id: 'Saring proyek' },
  'work.eyebrow': { en: 'PROJECTS', id: 'PROYEK' },
  'work.turn': { en: 'Turn the wheel', id: 'Putar rodanya' },
  'work.hint': { en: 'Drag or scroll to rotate', id: 'Seret atau gulir untuk memutar' },
  'work.prev': { en: 'Previous project', id: 'Proyek sebelumnya' },
  'work.next': { en: 'Next project', id: 'Proyek berikutnya' },
  'work.list': { en: 'Projects', id: 'Proyek' },
  'work.detail': { en: 'View detail →', id: 'Lihat detail →' },
  'work.featured': { en: 'FEATURED', id: 'UNGGULAN' },
  'work.more.eyebrow': { en: 'MORE WORK', id: 'KARYA LAINNYA' },
  'work.more.title': { en: 'Want to see more?', id: 'Mau lihat lebih banyak?' },
  'work.more.desc': { en: 'Browse the source of these projects and more on GitHub.', id: 'Lihat kode sumber proyek-proyek ini dan lainnya di GitHub.' },
  'work.more.cta': { en: 'Open GitHub', id: 'Buka GitHub' },

  'exp.tag': { en: 'Career', id: 'Karier' },
  'exp.title': { en: 'Experience', id: 'Pengalaman' },
  'exp.desc': { en: 'Where I have built and shipped software.', id: 'Tempat saya membangun dan merilis perangkat lunak.' },

  'edu.tag': { en: 'Background', id: 'Latar belakang' },
  'edu.title': { en: 'Education & activities', id: 'Pendidikan & kegiatan' },
  'edu.desc': { en: 'Studies, student organizations and the scholarship that shaped how I work.', id: 'Studi, organisasi mahasiswa, dan beasiswa yang membentuk cara saya bekerja.' },
  'edu.education': { en: 'Education', id: 'Pendidikan' },
  'edu.additional': { en: 'Additional', id: 'Kegiatan tambahan' },

  'skills.tag': { en: 'Skills', id: 'Keahlian' },
  'skills.title': { en: 'Tech stack', id: 'Tech stack' },
  'skills.desc': { en: 'Tools I use to design, build and ship.', id: 'Alat yang saya pakai untuk merancang, membangun, dan merilis.' },
  'skills.beyond': { en: 'Beyond the code', id: 'Selain kode' },
  'skills.beyondDesc': {
    en: 'Skills built through event organizing, campus ambassador work, team projects and mentoring.',
    id: 'Keahlian yang terbentuk lewat kepanitiaan acara, duta kampus, proyek tim, dan mentoring.',
  },

  'contact.title1': { en: 'Let’s build something ', id: 'Ayo bangun sesuatu yang ' },
  'contact.title2': { en: 'great', id: 'hebat' },
  'contact.title3': { en: ' together.', id: ' bersama.' },
  'contact.desc': {
    en: 'Have a project in mind or want to collaborate? Reach out by email or LinkedIn.',
    id: 'Punya proyek atau ingin berkolaborasi? Hubungi lewat email atau LinkedIn.',
  },

  'footer.rights': { en: '© 2026 William Lourensius. All rights reserved.', id: '© 2026 William Lourensius. Hak cipta dilindungi.' },

  'viewer.back': { en: '← All projects', id: '← Semua proyek' },
  'viewer.label': { en: 'Project viewer', id: 'Penampil proyek' },
  'viewer.projects': { en: 'PROJECTS', id: 'PROYEK' },
  'viewer.highlights': { en: 'HIGHLIGHTS', id: 'SOROTAN' },
  'viewer.slides': { en: 'Screens', id: 'Layar' },
  'viewer.demo': { en: 'DEMO ONLY', id: 'HANYA DEMO' },
  'viewer.demoNote': { en: 'Demo only, not a production service.', id: 'Hanya demo, bukan layanan produksi.' },
  'viewer.noScreens': { en: 'Screens for this project are not published yet.', id: 'Tampilan layar proyek ini belum dipublikasikan.' },
  'viewer.github': { en: 'View on GitHub', id: 'Lihat di GitHub' },
  'viewer.live': { en: 'Visit live site ↗', id: 'Kunjungi situs ↗' },
  'viewer.team': { en: 'Team', id: 'Tim' },
  'viewer.appstore': { en: 'Download on the App Store', id: 'Unduh di App Store' },

  'nf.title': { en: 'Page not found', id: 'Halaman tidak ditemukan' },
  'nf.desc': { en: 'The page you are looking for does not exist.', id: 'Halaman yang kamu cari tidak ada.' },
  'nf.home': { en: 'Back to home', id: 'Kembali ke beranda' },
} satisfies Record<string, L10n>;

export type StringKey = keyof typeof strings;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: StringKey) => string; tr: (v: L10n) => string };
const I18nContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    /* ignore */
  }
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);
  const value: Ctx = {
    lang,
    setLang,
    t: (k) => strings[k][lang],
    tr: (v) => v[lang],
  };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
