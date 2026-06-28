import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  X, 
  MapPin, 
  Calendar, 
  Coins, 
  Percent,
  CheckCircle,
  AlertTriangle,
  FolderOpen
} from 'lucide-react';
import { Project, ProjectType, ProjectStatus } from '../types';

interface ProyekViewProps {
  projects: Project[];
  onAddProject: (project: Omit<Project, 'id'>) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
}

export default function ProyekView({ 
  projects, 
  onAddProject, 
  onEditProject, 
  onDeleteProject 
}: ProyekViewProps) {
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('Semua');
  const [filterStatus, setFilterStatus] = useState<string>('Semua');
  
  // Dialog States
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Form Fields
  const [nama, setNama] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [jenis, setJenis] = useState<ProjectType>('Jalan');
  const [nilaiKontrak, setNilaiKontrak] = useState<number>(1000000000);
  const [tanggalMulai, setTanggalMulai] = useState('2026-01-01');
  const [targetSelesai, setTargetSelesai] = useState('2026-12-31');
  const [progress, setProgress] = useState<number>(0);
  const [status, setStatus] = useState<ProjectStatus>('Tepat Waktu');
  const [kepatuhan, setKepatuhan] = useState<number>(100);

  // Rupiah Formatter
  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(value);
  };

  // Filters application
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.lokasi.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'Semua' || p.jenis === filterType;
    const matchesStatus = filterStatus === 'Semua' || p.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Open add dialog
  const handleOpenAdd = () => {
    setNama('');
    setLokasi('');
    setJenis('Jalan');
    setNilaiKontrak(1000000000);
    setTanggalMulai('2026-01-01');
    setTargetSelesai('2026-12-31');
    setProgress(0);
    setStatus('Tepat Waktu');
    setKepatuhan(100);
    setShowAddModal(true);
  };

  // Submit new project
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !lokasi.trim()) {
      alert('Mohon isi nama proyek dan lokasi.');
      return;
    }
    onAddProject({
      nama,
      lokasi,
      jenis,
      nilaiKontrak: Number(nilaiKontrak),
      tanggalMulai,
      targetSelesai,
      progress: Number(progress),
      status,
      kepatuhan: Number(kepatuhan)
    });
    setShowAddModal(false);
  };

  // Open edit modal
  const handleOpenEdit = (project: Project) => {
    setSelectedProject(project);
    setNama(project.nama);
    setLokasi(project.lokasi);
    setJenis(project.jenis);
    setNilaiKontrak(project.nilaiKontrak);
    setTanggalMulai(project.tanggalMulai);
    setTargetSelesai(project.targetSelesai);
    setProgress(project.progress);
    setStatus(project.status);
    setKepatuhan(project.kepatuhan);
    setShowEditModal(true);
  };

  // Submit edited project
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    
    onEditProject({
      id: selectedProject.id,
      nama,
      lokasi,
      jenis,
      nilaiKontrak: Number(nilaiKontrak),
      tanggalMulai,
      targetSelesai,
      progress: Number(progress),
      status,
      kepatuhan: Number(kepatuhan)
    });
    setShowEditModal(false);
    setSelectedProject(null);
  };

  // Open detail project modal
  const handleOpenDetail = (project: Project) => {
    setSelectedProject(project);
    setShowDetailModal(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Title & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-950 font-sans">Daftar Kontrak & Konstruksi</h2>
          <p className="text-xs text-slate-500">Katalog dan status penyerapan anggaran proyek di bawah naungan Dinas PUPR</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-md shadow-sm cursor-pointer transition-all active:scale-98"
          id="btn-tambah-proyek"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Proyek Baru</span>
        </button>
      </div>

      {/* Search & Filter bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        
        {/* Search input field */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari nama proyek atau wilayah..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Filters Select boxes */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          
          {/* Filter Jenis Proyek */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs text-slate-600 w-full sm:w-auto">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <span className="font-semibold text-slate-500">Jenis:</span>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent border-none text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="Semua">Semua Jenis</option>
              <option value="Jalan">Pekerjaan Jalan</option>
              <option value="Jembatan">Pekerjaan Jembatan</option>
              <option value="Fasilitas Umum">Fasilitas Umum</option>
            </select>
          </div>

          {/* Filter Status Proyek */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 text-xs text-slate-600 w-full sm:w-auto">
            <span className="font-semibold text-slate-500">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-transparent border-none text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="Semua">Semua Status</option>
              <option value="Tepat Waktu">Tepat Waktu</option>
              <option value="Kritis">Kritis</option>
              <option value="Terlambat">Terlambat</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Table for Project management */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-500">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Informasi Proyek</th>
                <th className="px-6 py-4">Nilai Kontrak (Rupiah)</th>
                <th className="px-6 py-4">Kemajuan (Fisik)</th>
                <th className="px-6 py-4">Kepatuhan Teknis</th>
                <th className="px-6 py-4">Status Proyek</th>
                <th className="px-6 py-4 text-center">Aksi Operasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <FolderOpen className="h-10 w-10 text-slate-300" />
                      <span>Tidak ada proyek yang sesuai dengan kriteria pencarian Anda.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <span className="font-bold text-slate-900 text-xs block">{p.nama}</span>
                        <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-400 font-semibold">
                          <span className={`px-2 py-0.5 rounded ${
                            p.jenis === 'Jalan' ? 'bg-amber-50 text-amber-700' :
                            p.jenis === 'Jembatan' ? 'bg-blue-50 text-blue-700' :
                            'bg-purple-50 text-purple-700'
                          }`}>
                            {p.jenis}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {p.lokasi}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-slate-700">
                      {formatRupiah(p.nilaiKontrak)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${
                            p.status === 'Terlambat' ? 'bg-red-500' :
                            p.status === 'Selesai' ? 'bg-emerald-500' : 'bg-blue-500'
                          }`} style={{ width: `${p.progress}%` }} />
                        </div>
                        <span className="font-extrabold text-slate-700">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className={`font-extrabold px-2 py-0.5 rounded text-[11px] ${
                          p.kepatuhan < 75 ? 'bg-red-50 text-red-700' :
                          p.kepatuhan < 90 ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                        }`}>{p.kepatuhan}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.status === 'Selesai' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        p.status === 'Terlambat' ? 'bg-red-50 text-red-700 border border-red-100' :
                        p.status === 'Kritis' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-blue-50 text-blue-700 border border-blue-100'
                      }`}>
                        <span>{p.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => handleOpenDetail(p)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                          title="Detail Proyek"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                          title="Ubah Proyek"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Apakah Anda yakin ingin menghapus proyek "${p.nama}"?`)) {
                              onDeleteProject(p.id);
                            }
                          }}
                          className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-slate-100 rounded-md cursor-pointer transition-colors"
                          title="Hapus Proyek"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD PROJECT DIALOG */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="modal-tambah-proyek">
          <div className="bg-white border border-slate-200 p-5 rounded-xl w-full max-w-lg shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Plus className="h-5 w-5 text-blue-600" />
              <span>Daftarkan Pekerjaan Baru</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">Masukkan informasi kontrak dasar infrastruktur.</p>

            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Nama Pekerjaan Konstruksi</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pelebaran Jembatan Kali Putih"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Jenis Pekerjaan</label>
                  <select
                    value={jenis}
                    onChange={(e) => setJenis(e.target.value as ProjectType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Jalan">Pekerjaan Jalan</option>
                    <option value="Jembatan">Pekerjaan Jembatan</option>
                    <option value="Fasilitas Umum">Fasilitas Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Lokasi Wilayah</label>
                  <input
                    type="text"
                    required
                    placeholder="Semarang, Jawa Tengah"
                    value={lokasi}
                    onChange={(e) => setLokasi(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Nilai Kontrak (Rupiah)</label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-400 font-bold text-xs">Rp</span>
                  </div>
                  <input
                    type="number"
                    required
                    value={nilaiKontrak}
                    onChange={(e) => setNilaiKontrak(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Tanggal Mulai Kontrak</label>
                  <input
                    type="date"
                    required
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Target Penyelesaian</label>
                  <input
                    type="date"
                    required
                    value={targetSelesai}
                    onChange={(e) => setTargetSelesai(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Fisik (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Kepatuhan (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={kepatuhan}
                    onChange={(e) => setKepatuhan(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Status Proyek</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Tepat Waktu">Tepat Waktu</option>
                    <option value="Kritis">Kritis</option>
                    <option value="Terlambat">Terlambat</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-md text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm cursor-pointer transition-colors"
                >
                  Simpan Proyek
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT PROJECT DIALOG */}
      {showEditModal && selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="modal-ubah-proyek">
          <div className="bg-white border border-slate-200 p-5 rounded-xl w-full max-w-lg shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => {
                setShowEditModal(false);
                setSelectedProject(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Edit className="h-5 w-5 text-amber-500" />
              <span>Perbarui Informasi Proyek</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">Ubah atau tindak lanjuti laporan kemajuan fisik dan status mutu lapangan.</p>

            <form onSubmit={handleEditSubmit} className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Nama Pekerjaan</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Jenis</label>
                  <select
                    value={jenis}
                    onChange={(e) => setJenis(e.target.value as ProjectType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Jalan">Pekerjaan Jalan</option>
                    <option value="Jembatan">Pekerjaan Jembatan</option>
                    <option value="Fasilitas Umum">Fasilitas Umum</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Wilayah</label>
                  <input
                    type="text"
                    required
                    value={lokasi}
                    onChange={(e) => setLokasi(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Nilai Anggaran Kontrak (Rp)</label>
                <input
                  type="number"
                  required
                  value={nilaiKontrak}
                  onChange={(e) => setNilaiKontrak(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Mulai Kontrak</label>
                  <input
                    type="date"
                    required
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Selesai Kontrak</label>
                  <input
                    type="date"
                    required
                    value={targetSelesai}
                    onChange={(e) => setTargetSelesai(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Progress Fisik (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Kepatuhan (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={kepatuhan}
                    onChange={(e) => setKepatuhan(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Status Proyek</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="Tepat Waktu">Tepat Waktu</option>
                    <option value="Kritis">Kritis</option>
                    <option value="Terlambat">Terlambat</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedProject(null);
                  }}
                  className="px-4 py-1.5 rounded-md text-xs font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 rounded-md text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-sm cursor-pointer transition-colors"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAILED INSPECTION MODAL */}
      {showDetailModal && selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="modal-detail-proyek">
          <div className="bg-white border border-slate-200 p-5 rounded-xl w-full max-w-xl shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => {
                setShowDetailModal(false);
                setSelectedProject(null);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-4">
              <span className={`p-1.5 rounded-md text-white font-semibold ${
                selectedProject.jenis === 'Jalan' ? 'bg-amber-500' :
                selectedProject.jenis === 'Jembatan' ? 'bg-blue-600' : 'bg-purple-600'
              }`}>
                <FolderOpen className="h-4.5 w-4.5" />
              </span>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{selectedProject.jenis}</span>
                <h3 className="text-sm font-black text-slate-900 leading-tight">{selectedProject.nama}</h3>
              </div>
            </div>

            {/* Quick Metrics grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl mb-4">
              <div className="text-center">
                <span className="block text-[9px] font-bold text-slate-400 uppercase">Fisik</span>
                <span className="text-xs font-black text-slate-800 block mt-0.5">{selectedProject.progress}%</span>
              </div>
              <div className="text-center border-l border-slate-200">
                <span className="block text-[9px] font-bold text-slate-400 uppercase">Kepatuhan</span>
                <span className={`text-xs font-black block mt-0.5 ${
                  selectedProject.kepatuhan < 75 ? 'text-red-600' :
                  selectedProject.kepatuhan < 90 ? 'text-amber-600' : 'text-emerald-600'
                }`}>{selectedProject.kepatuhan}%</span>
              </div>
              <div className="text-center border-l border-slate-200">
                <span className="block text-[9px] font-bold text-slate-400 uppercase">Status</span>
                <span className="text-[10px] font-black text-slate-700 block mt-0.5">{selectedProject.status}</span>
              </div>
              <div className="text-center border-l border-slate-200">
                <span className="block text-[9px] font-bold text-slate-400 uppercase">ID</span>
                <span className="text-xs font-mono font-bold text-slate-500 block mt-0.5">{selectedProject.id}</span>
              </div>
            </div>

            <div className="space-y-3.5">
              {/* Lokasi */}
              <div className="flex gap-3">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Lokasi Proyek</h4>
                  <p className="text-xs text-slate-700 font-medium mt-0.5">{selectedProject.lokasi}</p>
                </div>
              </div>

              {/* Anggaran */}
              <div className="flex gap-3">
                <Coins className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Nilai Kontrak Pelaksanaan</h4>
                  <p className="text-xs text-blue-700 font-black mt-0.5">{formatRupiah(selectedProject.nilaiKontrak)}</p>
                </div>
              </div>

              {/* Kalender */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex gap-3">
                  <Calendar className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mulai Pekerjaan</h4>
                    <p className="text-xs text-slate-700 font-medium mt-0.5">{selectedProject.tanggalMulai}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Calendar className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Target Selesai</h4>
                    <p className="text-xs text-slate-700 font-medium mt-0.5">{selectedProject.targetSelesai}</p>
                  </div>
                </div>
              </div>

              {/* Detailed Progress bar visual */}
              <div className="border-t border-slate-100 pt-3 space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-slate-500">Kemajuan Realisasi Fisik Lapangan:</span>
                  <span className="text-slate-900">{selectedProject.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${
                    selectedProject.status === 'Terlambat' ? 'bg-red-500' :
                    selectedProject.status === 'Selesai' ? 'bg-emerald-500' : 'bg-blue-600'
                  }`} style={{ width: `${selectedProject.progress}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedProject(null);
                }}
                className="px-4 py-1.5 bg-[#1e293b] hover:bg-slate-800 text-white text-xs font-semibold rounded-md cursor-pointer transition-colors"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
