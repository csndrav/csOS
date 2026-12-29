import type { HomeLang } from '../lib/homeCopy';
import type { PillarId, ProjectId } from './projects';
import type { Runnable, WorkspaceFolder } from './tools';

export interface ProjectCopyItem {
  tagline: string;
  summary: string;
  domain: string;
  format: string;
}

export interface LabCopy {
  folders: Record<WorkspaceFolder, string>;
  runnableTaglines: Record<Runnable['id'], string>;
  pillars: Record<PillarId, string>;
  projectItems: Record<ProjectId, ProjectCopyItem>;
  presetLabels: Record<string, string>;
  clock: {
    ariaLabel: string;
    eyebrow: string;
    switchZone: string;
    switchZoneSr: (zone: string) => string;
  };
  dock: {
    ariaLabel: string;
    restore: (label: string) => string;
  };
  zoneNav: {
    left: string;
    right: string;
  };
  folderModal: {
    closeAria: (title: string) => string;
    closeTitle: string;
  };
  window: {
    loading: (name: string) => string;
    reset: string;
    minimize: (title: string) => string;
    minimizeTitle: string;
    close: (title: string) => string;
    closeTitle: string;
    presetAria: (title: string) => string;
  };
  projects: {
    windowTitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterLabel: string;
    allCount: (count: number) => string;
    emptyQuery: (q: string) => string;
    emptyPillar: string;
    back: string;
    backAria: string;
    version: string;
    language: string;
    format: string;
    runHere: string;
    openNewTab: string;
    installTitle: string;
    readmeTitle: string;
    copy: string;
    copied: string;
    copyAria: string;
    downloadZip: string;
    viewOnGithub: string;
  };
}

export const LAB_COPY: Record<HomeLang, LabCopy> = {
  en: {
    folders: {
      projects: 'Projects',
      tools: 'Python Tools',
      models: 'Model Tools',
    },
    runnableTaglines: {
      localkey: 'Generate passwords and passphrases offline.',
      calculator: 'Scientific calculator powered by Python.',
      ideavault: 'Jot ideas fast and turn them into Markdown.',
      vertex: 'Test ticket prices and overbooking risk.',
    },
    pillars: {
      focus: 'Focus',
      system: 'System',
      math: 'Math',
    },
    projectItems: {
      localkey: {
        tagline: 'Make strong passwords and EFF passphrases offline.',
        summary: 'Plans exact entropy and generates random passwords or EFF passphrases locally in your browser.',
        domain: 'Security',
        format: 'CLI & Web',
      },
      ideavault: {
        tagline: 'Capture quick ideas and turn them into Markdown.',
        summary: 'Write or dictate rough thoughts, save them locally, then turn them into clean Markdown notes and mind maps.',
        domain: 'Notes',
        format: 'CLI & Web',
      },
      calculator: {
        tagline: 'Scientific calculator with its own safe parser.',
        summary: 'Calculates math and trigonometry live as you type in Python, with Degree and Radian modes.',
        domain: 'Math',
        format: 'Library & Web',
      },
    },
    presetLabels: {
      'base-optimal': 'Normal 88% · Optimal',
      'stress-peak': 'High 93% · Peak',
      conservative: 'No Overbook',
      'strong-16': '16 chars · Full',
      'passphrase-24': '24 chars · Letters & digits',
      'compact-12': '12 chars · Simple',
      'trig-deg': 'Trig · Degrees',
      'euler-rad': 'Math · Radians',
    },
    clock: {
      ariaLabel: 'Clock',
      eyebrow: 'My time right now:',
      switchZone: 'Switch time zone',
      switchZoneSr: (zone) => `. Switch time zone, currently ${zone}`,
    },
    dock: {
      ariaLabel: 'App dock',
      restore: (label) => `Restore ${label}`,
    },
    zoneNav: {
      left: 'Slide left',
      right: 'Slide right',
    },
    folderModal: {
      closeAria: (title) => `Close ${title} folder`,
      closeTitle: 'Close',
    },
    window: {
      loading: (name) => `Loading ${name}…`,
      reset: 'Reset',
      minimize: (title) => `Minimize ${title}`,
      minimizeTitle: 'Minimize (Esc)',
      close: (title) => `Close ${title}`,
      closeTitle: 'Close',
      presetAria: (title) => `${title} preset`,
    },
    projects: {
      windowTitle: 'Projects',
      searchLabel: 'Search projects',
      searchPlaceholder: 'Search projects…',
      filterLabel: 'Filter projects',
      allCount: (count) => `All (${count})`,
      emptyQuery: (q) => `No project matches “${q}”.`,
      emptyPillar: 'No projects here yet.',
      back: 'Back',
      backAria: 'Back to project list',
      version: 'Version',
      language: 'Language',
      format: 'Format',
      runHere: 'Open tool',
      openNewTab: 'Open web demo',
      installTitle: 'Install locally',
      readmeTitle: 'README',
      copy: 'Copy',
      copied: 'Copied',
      copyAria: 'Copy command',
      downloadZip: 'Download ZIP',
      viewOnGithub: 'GitHub',
    },
  },
  id: {
    folders: {
      projects: 'Proyek',
      tools: 'Alat Python',
      models: 'Alat Model',
    },
    runnableTaglines: {
      localkey: 'Buat password dan frasa sandi offline.',
      calculator: 'Kalkulator ilmiah dengan Python.',
      ideavault: 'Tulis ide cepat lalu rapikan jadi Markdown.',
      vertex: 'Simulasi harga tiket dan risiko overbooking.',
    },
    pillars: {
      focus: 'Fokus',
      system: 'Sistem',
      math: 'Matematika',
    },
    projectItems: {
      localkey: {
        tagline: 'Buat password kuat dan frasa sandi EFF offline.',
        summary: 'Hitung entropi secara presisi dan buat password acak atau frasa sandi EFF langsung di browser.',
        domain: 'Keamanan',
        format: 'CLI & Web',
      },
      ideavault: {
        tagline: 'Catat ide cepat lalu rapikan jadi Markdown.',
        summary: 'Tulis atau dikte ide mentah, simpan lokal di perangkat, lalu ubah jadi catatan Markdown dan peta pikiran.',
        domain: 'Catatan',
        format: 'CLI & Web',
      },
      calculator: {
        tagline: 'Kalkulator ilmiah dengan parser sendiri yang aman.',
        summary: 'Menghitung matematika dan trigonometri langsung saat mengetik di Python, dengan mode Derajat dan Radian.',
        domain: 'Matematika',
        format: 'Library & Web',
      },
    },
    presetLabels: {
      'base-optimal': 'Normal 88% · Optimal',
      'stress-peak': 'Tinggi 93% · Ramai',
      conservative: 'Tanpa Overbook',
      'strong-16': '16 karakter · Lengkap',
      'passphrase-24': '24 karakter · Huruf & angka',
      'compact-12': '12 karakter · Ringkas',
      'trig-deg': 'Trig · Derajat',
      'euler-rad': 'Hitung · Radian',
    },
    clock: {
      ariaLabel: 'Jam',
      eyebrow: 'Jamku sekarang:',
      switchZone: 'Ganti zona waktu',
      switchZoneSr: (zone) => `. Ganti zona waktu, sekarang ${zone}`,
    },
    dock: {
      ariaLabel: 'Dock aplikasi',
      restore: (label) => `Buka lagi ${label}`,
    },
    zoneNav: {
      left: 'Geser ke kiri',
      right: 'Geser ke kanan',
    },
    folderModal: {
      closeAria: (title) => `Tutup folder ${title}`,
      closeTitle: 'Tutup',
    },
    window: {
      loading: (name) => `Memuat ${name}…`,
      reset: 'Atur ulang',
      minimize: (title) => `Perkecil ${title}`,
      minimizeTitle: 'Perkecil (Esc)',
      close: (title) => `Tutup ${title}`,
      closeTitle: 'Tutup',
      presetAria: (title) => `Preset ${title}`,
    },
    projects: {
      windowTitle: 'Proyek',
      searchLabel: 'Cari proyek',
      searchPlaceholder: 'Cari proyek…',
      filterLabel: 'Saring proyek',
      allCount: (count) => `Semua (${count})`,
      emptyQuery: (q) => `Tidak ada proyek yang cocok dengan “${q}”.`,
      emptyPillar: 'Belum ada proyek di sini.',
      back: 'Kembali',
      backAria: 'Kembali ke daftar proyek',
      version: 'Versi',
      language: 'Bahasa',
      format: 'Format',
      runHere: 'Buka alat',
      openNewTab: 'Buka demo web',
      installTitle: 'Pasang di komputer',
      readmeTitle: 'README',
      copy: 'Salin',
      copied: 'Tersalin',
      copyAria: 'Salin perintah',
      downloadZip: 'Unduh ZIP',
      viewOnGithub: 'GitHub',
    },
  },
};

export function getLabCopy(lang: HomeLang): LabCopy {
  return LAB_COPY[lang];
}
