import { getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Beranda',
      href: '/',
    },
    {
      text: 'Profil',
      href: '/#tentang',
    },
    {
      text: 'Kegiatan',
      links: [
        {
          text: 'Laporan Harian',
          href: '/#laporan',
        },
        {
          text: 'Galeri Kegiatan',
          href: '/#galeri',
        },
        {
          text: 'Pengumuman',
          href: '/#pengumuman',
        },
      ],
    },
    {
      text: 'Artikel',
      href: getBlogPermalink(),
    },
    {
      text: 'Pendaftaran',
      href: '/#pendaftaran',
    },
  ],

  actions: [
    {
      text: 'Informasi Ma\'had',
      href: '/#tentang',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Jelajahi',
      links: [
        { text: 'Beranda', href: '/' },
        { text: 'Profil Ma\'had', href: '/#tentang' },
        { text: 'Artikel', href: getBlogPermalink() },
      ],
    },
    {
      title: 'Kegiatan',
      links: [
        { text: 'Laporan Harian', href: '/#laporan' },
        { text: 'Galeri', href: '/#galeri' },
        { text: 'Pengumuman', href: '/#pengumuman' },
      ],
    },
    {
      title: 'Informasi',
      links: [
        { text: 'Pendaftaran Santri', href: '/#pendaftaran' },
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
