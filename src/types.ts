export type ProjectType = 'Jalan' | 'Jembatan' | 'Fasilitas Umum';

export type ProjectStatus = 'Tepat Waktu' | 'Kritis' | 'Terlambat' | 'Selesai';

export interface Project {
  id: string;
  nama: string;
  lokasi: string;
  jenis: ProjectType;
  nilaiKontrak: number;
  tanggalMulai: string;
  targetSelesai: string;
  progress: number; // percentage 0 - 100
  status: ProjectStatus;
  kepatuhan: number; // percentage 0 - 100
}

export type UserRole = 'Administrator' | 'Project Manager' | 'Pengawas Lapangan' | 'Product Owner';

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  email: string;
  status: 'Aktif' | 'Nonaktif';
  avatar?: string;
}

export interface ProgressUpdate {
  id: string;
  projectId: string;
  projectName: string;
  tanggal: string;
  deskripsi: string;
  persentase: number;
  volume: string; // e.g., "500 m3", "1.2 km"
  status: 'Draft' | 'Diajukan' | 'Disetujui' | 'Revisi';
  fotoUrl?: string;
  dokumenName?: string;
}

export interface ComplianceItem {
  id: string;
  projectId: string;
  projectName: string;
  regulasi: string;
  standar: string;
  kategori: 'K3' | 'Mutu Beton' | 'Lingkungan' | 'Metode Kerja' | 'Administrasi';
  status: 'Sesuai' | 'Deviasi Ringan' | 'Deviasi Berat';
  reviewer: string;
  catatan: string;
  buktiFotoUrl?: string;
  buktiDokumenName?: string;
  tanggalReview: string;
  timeline: {
    tanggal: string;
    kegiatan: string;
    oleh: string;
    keterangan: string;
  }[];
}

export interface Notification {
  id: string;
  type: 'Deviasi' | 'Progress Baru' | 'Review' | 'Keterlambatan';
  title: string;
  message: string;
  timestamp: string;
  unread: boolean;
  projectId?: string;
}

export interface WeeklyProgress {
  minggu: string;
  rencana: number;
  realisasi: number;
}

export interface MonthlyRecap {
  bulan: string;
  jalanProgress: number;
  jembatanProgress: number;
  fasumProgress: number;
}
