import { Project, User, ProgressUpdate, ComplianceItem, Notification, WeeklyProgress, MonthlyRecap } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'PRJ-001',
    nama: 'Pelebaran Jalan Pantura Km 12-18',
    lokasi: 'Demak - Kudus, Jawa Tengah',
    jenis: 'Jalan',
    nilaiKontrak: 45000000000, // Rp 45 Miliar
    tanggalMulai: '2026-01-10',
    targetSelesai: '2026-10-15',
    progress: 72,
    status: 'Tepat Waktu',
    kepatuhan: 94,
  },
  {
    id: 'PRJ-002',
    nama: 'Pembangunan Jembatan Sungai Serayu II',
    lokasi: 'Purwokerto, Jawa Tengah',
    jenis: 'Jembatan',
    nilaiKontrak: 28500000000, // Rp 28.5 Miliar
    tanggalMulai: '2026-02-15',
    targetSelesai: '2026-12-20',
    progress: 42,
    status: 'Kritis',
    kepatuhan: 68,
  },
  {
    id: 'PRJ-003',
    nama: 'Renovasi Stadion Gelora Bumi Kartini',
    lokasi: 'Jepara, Jawa Tengah',
    jenis: 'Fasilitas Umum',
    nilaiKontrak: 18900000000, // Rp 18.9 Miliar
    tanggalMulai: '2026-03-01',
    targetSelesai: '2026-09-30',
    progress: 58,
    status: 'Tepat Waktu',
    kepatuhan: 85,
  },
  {
    id: 'PRJ-004',
    nama: 'Pembangunan Flyover Bandara Ahmad Yani',
    lokasi: 'Semarang, Jawa Tengah',
    jenis: 'Jembatan',
    nilaiKontrak: 64200000000, // Rp 64.2 Miliar
    tanggalMulai: '2025-11-01',
    targetSelesai: '2026-08-15',
    progress: 88,
    status: 'Terlambat',
    kepatuhan: 75,
  },
  {
    id: 'PRJ-005',
    nama: 'Pembangunan TPA Sanitari Manggar Baru',
    lokasi: 'Balikpapan, Kalimantan Timur',
    jenis: 'Fasilitas Umum',
    nilaiKontrak: 32000000000, // Rp 32 Miliar
    tanggalMulai: '2026-04-05',
    targetSelesai: '2026-11-25',
    progress: 25,
    status: 'Tepat Waktu',
    kepatuhan: 90,
  },
  {
    id: 'PRJ-006',
    nama: 'Rehabilitasi Jembatan Ampera Utama',
    lokasi: 'Palembang, Sumatera Selatan',
    jenis: 'Jembatan',
    nilaiKontrak: 12500000000, // Rp 12.5 Miliar
    tanggalMulai: '2025-08-10',
    targetSelesai: '2026-04-30',
    progress: 100,
    status: 'Selesai',
    kepatuhan: 98,
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'USR-001',
    name: 'Budi Santoso, M.T.',
    username: 'budi_admin',
    role: 'Administrator',
    email: 'budi.santoso@pupr.go.id',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'USR-002',
    name: 'Ir. Hendro Wibowo',
    username: 'hendro_pm',
    role: 'Project Manager',
    email: 'hendro.w@wika.co.id',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'USR-003',
    name: 'Agus Prasetyo',
    username: 'agus_pengawas',
    role: 'Pengawas Lapangan',
    email: 'agus.prasetyo@pupr.go.id',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120'
  },
  {
    id: 'USR-004',
    name: 'Dr. H. Basuki Hadimuljono',
    username: 'basuki_owner',
    role: 'Product Owner',
    email: 'pak.bas@pupr.go.id',
    status: 'Aktif',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
  }
];

export const INITIAL_PROGRESS: ProgressUpdate[] = [
  {
    id: 'PRG-001',
    projectId: 'PRJ-001',
    projectName: 'Pelebaran Jalan Pantura Km 12-18',
    tanggal: '2026-06-25',
    deskripsi: 'Pengecoran lapis pondasi semen aspal (AC-Base) sepanjang 450 meter pada lajur kiri KM 14.',
    persentase: 72,
    volume: '450 meter',
    status: 'Disetujui',
    fotoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=600',
    dokumenName: 'Laporan_Pengecoran_KM14.pdf'
  },
  {
    id: 'PRG-002',
    projectId: 'PRJ-002',
    projectName: 'Pembangunan Jembatan Sungai Serayu II',
    tanggal: '2026-06-26',
    deskripsi: 'Persiapan pemasangan girder baja bentang tengah. Terjadi keterlambatan suplai girder dari pabrikan.',
    persentase: 42,
    volume: '2 unit Girder',
    status: 'Diajukan',
    fotoUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=600',
    dokumenName: 'Girder_Delay_Report.pdf'
  },
  {
    id: 'PRG-003',
    projectId: 'PRJ-003',
    projectName: 'Renovasi Stadion Gelora Bumi Kartini',
    tanggal: '2026-06-24',
    deskripsi: 'Pemasangan rumput lapangan jenis Zoysia Matrella dan sistem drainase bawah lapangan.',
    persentase: 58,
    volume: '85%',
    status: 'Disetujui',
    fotoUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600',
    dokumenName: 'Drainase_Test_Log.pdf'
  }
];

export const INITIAL_COMPLIANCE: ComplianceItem[] = [
  {
    id: 'CMP-001',
    projectId: 'PRJ-002',
    projectName: 'Pembangunan Jembatan Sungai Serayu II',
    regulasi: 'UU No. 1 Tahun 1970 tentang Keselamatan Kerja',
    standar: 'Penyediaan Alat Pelindung Diri (APD) Lengkap & Pengaman Tepi Jembatan',
    kategori: 'K3',
    status: 'Deviasi Berat',
    reviewer: 'Drs. Ahmad Yani (Inspektur K3 PUPR)',
    catatan: 'Ditemukan 4 pekerja tidak menggunakan safety harness saat bekerja di ketinggian pilar jembatan, dan jaring pengaman (safety net) robek belum diganti.',
    buktiFotoUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600',
    buktiDokumenName: 'Surat_Teguran_K3_Serayu.pdf',
    tanggalReview: '2026-06-22',
    timeline: [
      {
        tanggal: '2026-06-22',
        kegiatan: 'Inspeksi K3 Rutin Lapangan',
        oleh: 'Drs. Ahmad Yani',
        keterangan: 'Temuan pelanggaran penggunaan APD harness di pilar p2.'
      },
      {
        tanggal: '2026-06-23',
        kegiatan: 'Penerbitan Surat Teguran Resmi',
        oleh: 'Direktorat Jenderal Bina Marga',
        keterangan: 'Pemberian instruksi penghentian sementara pekerjaan ketinggian pilar.'
      },
      {
        tanggal: '2026-06-25',
        kegiatan: 'Tanggapan & Klarifikasi Kontraktor',
        oleh: 'Ir. Hendro Wibowo (PM)',
        keterangan: 'Sedang dilakukan pemesanan safety harness baru dan penggantian jaring pengaman.'
      }
    ]
  },
  {
    id: 'CMP-002',
    projectId: 'PRJ-004',
    projectName: 'Pembangunan Flyover Bandara Ahmad Yani',
    regulasi: 'Spesifikasi Umum Bina Marga Divisi 7 - Struktur',
    standar: 'Pengujian Mutu Beton Karakteristik K-350',
    kategori: 'Mutu Beton',
    status: 'Deviasi Ringan',
    reviewer: 'Ir. H. Budi Santoso, M.T.',
    catatan: 'Hasil uji tekan silinder beton umur 14 hari rata-rata menunjukkan K-325, sedikit di bawah target K-350. Perlu re-inspeksi pada umur 28 hari.',
    buktiFotoUrl: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=600',
    buktiDokumenName: 'Hasil_Uji_Beton_14Hari.pdf',
    tanggalReview: '2026-06-18',
    timeline: [
      {
        tanggal: '2026-06-18',
        kegiatan: 'Pengujian Laboratorium Beton',
        oleh: 'Laboratorium Pengujian Dinas PUPR',
        keterangan: 'Pengujian silinder beton 14 hari.'
      },
      {
        tanggal: '2026-06-19',
        kegiatan: 'Rekomendasi Teknis',
        oleh: 'Ir. H. Budi Santoso, M.T.',
        keterangan: 'Direkomendasikan penambahan waktu curing beton dan monitoring berkala.'
      }
    ]
  },
  {
    id: 'CMP-003',
    projectId: 'PRJ-001',
    projectName: 'Pelebaran Jalan Pantura Km 12-18',
    regulasi: 'AMDAL & Dokumen Pengelolaan Lingkungan Hidup (UKL-UPL)',
    standar: 'Penyiraman Jalan Berdebu Dua Kali Sehari & Pengelolaan Air Limpasan',
    kategori: 'Lingkungan',
    status: 'Sesuai',
    reviewer: 'Retno Lestari, S.Si.',
    catatan: 'Kegiatan penyiraman berkala berjalan lancar dengan truk tangki air, debu terkendali, dan keluhan warga sekitar nihil.',
    buktiFotoUrl: 'https://images.unsplash.com/photo-1534224039826-c7a0eda0e6b3?auto=format&fit=crop&q=80&w=600',
    buktiDokumenName: 'Laporan_UKLUPL_Q2_Pantura.pdf',
    tanggalReview: '2026-06-25',
    timeline: [
      {
        tanggal: '2026-06-25',
        kegiatan: 'Monitoring Lingkungan Hidup Berkala',
        oleh: 'Retno Lestari, S.Si.',
        keterangan: 'Pemeriksaan lapangan dan pengecekan log truk air.'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'NTF-001',
    type: 'Deviasi',
    title: 'Pelanggaran K3 Fatal Terdeteksi',
    message: 'Inspektur mendapati pekerja di Jembatan Sungai Serayu II tidak mengenakan safety harness.',
    timestamp: '2 jam yang lalu',
    unread: true,
    projectId: 'PRJ-002',
  },
  {
    id: 'NTF-002',
    type: 'Progress Baru',
    title: 'Laporan Progress Diajukan',
    message: 'Pengawas Lapangan mengajukan laporan kemajuan pekerjaan Jembatan Sungai Serayu II (Pilar Tengah).',
    timestamp: '1 hari yang lalu',
    unread: true,
    projectId: 'PRJ-002',
  },
  {
    id: 'NTF-003',
    type: 'Keterlambatan',
    title: 'Deviasi Jadwal Proyek',
    message: 'Proyek Flyover Bandara Ahmad Yani berada dalam status terlambat sebesar 7% dari rencana.',
    timestamp: '2 hari yang lalu',
    unread: false,
    projectId: 'PRJ-004',
  },
  {
    id: 'NTF-004',
    type: 'Review',
    title: 'Uji Mutu Beton Selesai',
    message: 'Hasil review mutu beton K-350 Flyover Ahmad Yani telah dirilis oleh Ir. H. Budi Santoso.',
    timestamp: '3 hari yang lalu',
    unread: false,
    projectId: 'PRJ-004',
  }
];

export const WEEKLY_PROGRESS_DATA: WeeklyProgress[] = [
  { minggu: 'Mg 1', rencana: 10, realisasi: 10 },
  { minggu: 'Mg 2', rencana: 20, realisasi: 18 },
  { minggu: 'Mg 3', rencana: 30, realisasi: 27 },
  { minggu: 'Mg 4', rencana: 40, realisasi: 39 },
  { minggu: 'Mg 5', rencana: 50, realisasi: 45 },
  { minggu: 'Mg 6', rencana: 60, realisasi: 58 },
  { minggu: 'Mg 7', rencana: 70, realisasi: 65 },
  { minggu: 'Mg 8', rencana: 80, realisasi: 78 },
  { minggu: 'Mg 9', rencana: 90, realisasi: 85 },
  { minggu: 'Mg 10', rencana: 100, realisasi: 100 }
];

export const MONTHLY_RECAP_DATA: MonthlyRecap[] = [
  { bulan: 'Januari', jalanProgress: 15, jembatanProgress: 10, fasumProgress: 5 },
  { bulan: 'Februari', jalanProgress: 30, jembatanProgress: 18, fasumProgress: 15 },
  { bulan: 'Maret', jalanProgress: 45, jembatanProgress: 25, fasumProgress: 28 },
  { bulan: 'April', jalanProgress: 60, jembatanProgress: 32, fasumProgress: 40 },
  { bulan: 'Mei', jalanProgress: 75, jembatanProgress: 45, fasumProgress: 52 },
  { bulan: 'Juni', jalanProgress: 88, jembatanProgress: 58, fasumProgress: 68 }
];
