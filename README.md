# SMP PUPR - Sistem Monitoring Proyek Jalan, Jembatan, dan Fasilitas Umum

Aplikasi web modern enterprise yang dirancang khusus untuk memantau kemajuan fisik, penyerapan anggaran, serta tingkat kepatuhan teknis (K3, Mutu Beton, AMDAL) pekerjaan infrastruktur di bawah naungan **Kementerian Pekerjaan Umum dan Perumahan Rakyat (PUPR)**.

---

## 🚀 Fitur Utama

1. **Autentikasi Keamanan (SSO)**
   - Halaman Login Dinamis.
   - Pilihan "Ingat Saya" (Remember Me) dan reset sandi ("Lupa Sandi").
   - Multi-role bawaan: `Administrator`, `Project Manager`, `Pengawas Lapangan`, dan `Product Owner` (Kepala Dinas).

2. **Dashboard Enterprise Pemerintah**
   - KPI Terpusat: Total Proyek, Rerata Progress Fisik, Kepatuhan Mutu, dan Deviasi Aktif.
   - **Kurva S Mingguan**: Grafik garis interaktif (Line Chart) untuk rencana vs realisasi kumulatif.
   - **Status Konstruksi**: Donut Chart untuk melihat proporsi status proyek (Tepat Waktu, Kritis, Terlambat, Selesai).
   - **Progress vs Kepatuhan**: Bar Chart komparasi mutu.
   - Tabel Proyek dengan Deviasi Tinggi untuk tindakan cepat.

3. **Manajemen Proyek (CRUD)**
   - Operasi penambahan, pengubahan, peninjauan detail, dan penghapusan proyek secara instan (In-Memory).
   - Filter cepat berdasarkan Jenis Pekerjaan (Jalan, Jembatan, Fasum) dan Status Konstruksi.
   - Pencarian real-time berdasarkan nama proyek atau lokasi wilayah.

4. **Pelaporan Lapangan (Progress Report Form)**
   - Input laporan harian dengan menyertakan detail volume terpasang.
   - **Pratinjau Gambar Langsung (Live Image Preview)** sebelum berkas dikirim.
   - Unggah berkas pendukung teknik (PDF/XLSX).

5. **Kepatuhan & Deviasi (Compliance Auditor)**
   - Tab Checklist Standar, Daftar Deviasi, dan Riwayat Log Audit.
   - Workflow log detail yang menampilkan runtutan respon kontraktor terhadap teguran inspektur K3.

6. **E-Reporting (Laporan)**
   - Simulasi ekspor dokumen PDF dan Excel secara instan dengan indikator animasi pemrosesan.
   - Grafik kinerja dinamis.

7. **Manajemen User (User Management)**
   - Pengelolaan hak akses dinamis dengan pilihan aktifasi/nonaktifasi akun secara cepat.

8. **Pusat Notifikasi & Parameter Sistem**
   - Pesan peringatan real-time dan unread status badge.
   - Pengaturan batas ambang toleransi deviasi Kurva S dinamis.

---

## 📂 Struktur Folder Proyek

Proyek ini terstruktur secara modular dan profesional:

```text
/
├── src/
│   ├── components/            # Reusable React components untuk setiap modul
│   │   ├── Sidebar.tsx        # Navigasi utama enterprise
│   │   ├── Topbar.tsx         # Profil, pencarian, dan notifikasi
│   │   ├── DashboardView.tsx  # Metrik ringkasan & Recharts visualizer
│   │   ├── ProyekView.tsx     # CRUD & detail kontrak proyek
│   │   ├── ProgressView.tsx   # Formulir pelaporan & preview foto lapangan
│   │   ├── KepatuhanView.tsx  # Audit standar teknis & linimasa review
│   │   ├── LaporanView.tsx    # Ekspor laporan PDF/Excel & grafik
│   │   ├── UserView.tsx       # CRUD pengguna & status toggle
│   │   ├── NotificationView.tsx # Pusat log notifikasi & hapus log
│   │   └── PengaturanView.tsx # Konfigurasi parameter & ambang batas S-Curve
│   ├── types.ts               # Type Definitions TypeScript yang aman (Type-Safe)
│   ├── data.ts                # Sumber data awal (Mock Data) Bahasa Indonesia
│   ├── App.tsx                # State Manager & Router Utama
│   ├── index.css              # Konfigurasi Tailwind CSS v4
│   └── main.tsx               # Titik masuk utama React 19
├── index.html                 # HTML Template utama
├── vite.config.ts             # Konfigurasi Vite & Tailwind CSS v4
├── tsconfig.json              # Konfigurasi compiler TypeScript
├── package.json               # Dependensi paket & skrip peluncuran
└── README.md                  # Dokumentasi teknis proyek
```

---

## 🛠️ Langkah Menjalankan Proyek Secara Lokal

Pastikan Anda memiliki [Node.js](https://nodejs.org/) terpasang di komputer Anda.

1. **Instalasi Dependensi**
   ```bash
   npm install
   ```

2. **Menjalankan Server Pengembangan (Local Dev Server)**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan pada port default: `http://localhost:3000`.

3. **Membangun Bundle Produksi (Build for Production)**
   ```bash
   npm run build
   ```
   Hasil build static web siap saji akan diletakkan pada folder `/dist`.

---

## 💡 Catatan Arsitektur AI Studio & Vercel
Aplikasi ini dikompilasi menggunakan **Vite** dan **React 19** yang berjalan di atas kontainer Cloud Run AI Studio secara responsif dan tanpa hambatan. 

Untuk melakukan deployment langsung ke **Vercel**, Anda tidak memerlukan konfigurasi server tambahan karena Vercel akan otomatis mengenali proyek berbasis Vite React SPA, melakukan build via `npm run build`, dan menyajikannya secara statis dalam waktu kurang dari 1 menit!
