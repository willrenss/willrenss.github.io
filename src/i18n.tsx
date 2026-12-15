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

  'hero.tag': { en: 'Software developer in Jakarta', id: 'Software developer di Jakarta' },
  'hero.title1': { en: 'I build full‑stack software that is ', id: 'Saya membangun software full‑stack yang ' },
  'hero.title2': { en: 'easy to use.', id: 'mudah dipakai.' },
  'hero.intro': {
    en: 'I’m William, a software developer in Jakarta. I mostly work with React, and I have full-stack experience from Laravel, ASP.NET Core and Flutter projects.',
    id: 'Saya William, software developer di Jakarta. Saya banyak bekerja dengan React, dan berpengalaman full-stack lewat proyek Laravel, ASP.NET Core, dan Flutter.',
  },
  'hero.cta1': { en: 'See my work', id: 'Lihat karya saya' },
  'hero.cta2': { en: 'Get in touch', id: 'Hubungi saya' },
  'hero.cta3': { en: 'Download CV', id: 'Unduh CV' },
  'hero.scroll': { en: 'SCROLL DOWN  →', id: 'GULIR KE BAWAH  →' },
  'hero.photoAlt': { en: 'Portrait of William Lourensius', id: 'Foto William Lourensius' },

  'stats.1': { en: 'Projects built', id: 'Proyek dibuat' },
  'stats.2': { en: 'GPA · Cum Laude', id: 'IPK · Cum Laude' },
  'stats.3': { en: 'Apps on the App Store', id: 'Aplikasi di App Store' },

  'about.tag': { en: 'About', id: 'Tentang' },
  'about.title': { en: 'Who I am', id: 'Siapa saya' },
  'about.bio': {
    en: 'I’m a software developer who mostly works with React. I graduated from Atma Jaya Yogyakarta University (Cum Laude) and I like mentoring younger students. This year, besides working at PT Mitra Solusi Telematika, I’m a learner at Apple Developer Academy, learning Swift and iOS.',
    id: 'Saya software developer yang banyak bekerja dengan React. Saya lulusan Universitas Atma Jaya Yogyakarta (Cum Laude) dan senang membimbing adik-adik tingkat. Tahun ini, selain bekerja di PT Mitra Solusi Telematika, saya juga learner di Apple Developer Academy untuk belajar Swift dan iOS.',
  },
  'about.h1': { en: 'Bachelor of Computer Science · GPA 3.83', id: 'S.Kom. Informatika · IPK 3.83' },
  'about.h2': { en: 'Apple Developer Academy @Binus South Tangerang, Cohort 9', id: 'Apple Developer Academy @Binus Tangerang Selatan, Cohort 9' },
  'about.h3': { en: 'CIMB Niaga Scholarship Awardee 2020', id: 'Penerima Beasiswa CIMB Niaga 2020' },

  'work.tag': { en: 'Projects', id: 'Proyek' },
  'work.title': { en: 'My work', id: 'Karya saya' },
  'work.desc': { en: 'Enterprise platforms, campus systems and mobile apps.', id: 'Platform enterprise, sistem kampus, dan aplikasi mobile.' },
  'work.filter.all': { en: 'All', id: 'Semua' },
  'work.filter.mobile': { en: 'Mobile', id: 'Mobile' },
  'work.filter.web': { en: 'Web', id: 'Web' },
  'work.filter.fullstack': { en: 'Fullstack', id: 'Fullstack' },
  'work.filters': { en: 'Filter projects', id: 'Saring proyek' },
  'work.eyebrow': { en: 'PROJECTS', id: 'PROYEK' },
  'work.hint': { en: 'Drag or scroll to rotate', id: 'Seret atau gulir untuk memutar' },
  'work.prev': { en: 'Previous project', id: 'Proyek sebelumnya' },
  'work.next': { en: 'Next project', id: 'Proyek berikutnya' },
  'work.list': { en: 'Projects', id: 'Proyek' },
  'work.detail': { en: 'View detail →', id: 'Lihat detail →' },
  'work.more.eyebrow': { en: 'MORE WORK', id: 'KARYA LAINNYA' },
  'work.more.title': { en: 'More on GitHub', id: 'Lainnya di GitHub' },
  'work.more.desc': { en: 'Some of my other projects are on GitHub.', id: 'Beberapa proyek saya yang lain ada di GitHub.' },
  'work.more.cta': { en: 'Open GitHub', id: 'Buka GitHub' },

  'exp.tag': { en: 'Career', id: 'Karier' },
  'exp.title': { en: 'Experience', id: 'Pengalaman' },
  'exp.desc': { en: 'Places I have worked.', id: 'Tempat saya pernah bekerja.' },

  'edu.tag': { en: 'Background', id: 'Latar belakang' },
  'edu.title': { en: 'Education & activities', id: 'Pendidikan & kegiatan' },
  'edu.desc': { en: 'My studies, student organizations and scholarship.', id: 'Studi, organisasi mahasiswa, dan beasiswa saya.' },
  'edu.education': { en: 'Education', id: 'Pendidikan' },
  'edu.additional': { en: 'Additional', id: 'Kegiatan tambahan' },

  'skills.tag': { en: 'Skills', id: 'Keahlian' },
  'skills.title': { en: 'Tech stack', id: 'Tech stack' },
  'skills.desc': { en: 'Tools I use day to day.', id: 'Alat yang saya pakai sehari-hari.' },
  'skills.beyond': { en: 'Other skills', id: 'Keahlian lain' },
  'skills.beyondDesc': {
    en: 'Skills from organizing events, campus ambassador work, group projects and mentoring.',
    id: 'Keahlian dari kepanitiaan acara, duta kampus, proyek kelompok, dan mentoring.',
  },

  'contact.title1': { en: 'Get in ', id: 'Hubungi ' },
  'contact.title2': { en: 'touch', id: 'saya' },
  'contact.title3': { en: '.', id: '.' },
  'contact.desc': {
    en: 'You can reach me by email or LinkedIn.',
    id: 'Kamu bisa menghubungi saya lewat email atau LinkedIn.',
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
