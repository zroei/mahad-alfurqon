import { getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Beranda',
      href: '/',
    },
    {
      text: 'Profil',
      links: [
        { text: 'Profil Ma\'had', href: '/profil' },
        { text: 'Pengasuh', href: '/pengasuh' },
        { text: 'Pengelola', href: '/pengelola' },
      ],
    },
    {
      text: 'Kegiatan',
      links: [
        { text: 'Jadwal Kegiatan', href: '/jadwal' },
        { text: 'Laporan Harian', href: '/#laporan' },
        { text: 'Galeri Kegiatan', href: '/#galeri' },
        { text: 'Pengumuman', href: '/#pengumuman' },
      ],
    },
    {
      text: 'Artikel',
      href: getBlogPermalink(),
    },
    {
      text: 'Pendaftaran',
      href: '/pendaftaran',
    },
  ],

  actions: [
    {
      text: 'Pendaftaran Santri',
      href: '/pendaftaran',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Profil',
      links: [
        { text: 'Profil Ma\'had', href: '/profil' },
        { text: 'Pengasuh', href: '/pengasuh' },
        { text: 'Pengelola', href: '/pengelola' },
      ],
    },
    {
      title: 'Kegiatan',
      links: [
        { text: 'Jadwal Kegiatan', href: '/jadwal' },
        { text: 'Laporan Harian', href: '/#laporan' },
        { text: 'Galeri', href: '/#galeri' },
        { text: 'Pengumuman', href: '/#pengumuman' },
      ],
    },
    {
      title: 'Informasi',
      links: [
        { text: 'Artikel', href: getBlogPermalink() },
        { text: 'Pendaftaran Santri', href: '/pendaftaran' },
      ],
    },
  ],

  secondaryLinks: [],
  socialLinks: [],

  footNote: `
    © ${new Date().getFullYear()} Ma'had Al-Furqon MAN 2 Tulungagung.
    Seluruh hak cipta dilindungi.
  `,
};
