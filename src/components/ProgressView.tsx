import React, { useState, useRef } from 'react';
import { 
  HardHat, 
  Upload, 
  Image as ImageIcon, 
  FileText, 
  CheckCircle, 
  Calendar,
  Layers,
  Sparkles,
  ChevronRight,
  Trash2
} from 'lucide-react';
import { Project, ProgressUpdate } from '../types';

interface ProgressViewProps {
  projects: Project[];
  progressList: ProgressUpdate[];
  onAddProgress: (progress: Omit<ProgressUpdate, 'id'>) => void;
}

export default function ProgressView({ projects, progressList, onAddProgress }: ProgressViewProps) {
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || '');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [deskripsi, setDeskripsi] = useState('');
  const [persentase, setPersentase] = useState(50);
  const [volume, setVolume] = useState('');
  const [status, setStatus] = useState<'Draft' | 'Diajukan'>('Diajukan');
  
  // Image preview states
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedDocName, setUploadedDocName] = useState<string | null>(null);
  
  const [notification, setNotification] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docInputRef = useRef<HTMLInputElement>(null);

  // Handle Photo selection & preview
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Document Selection
  const handleDocChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedDocName(file.name);
    }
  };

  // Submit progress report
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) {
      alert('Silakan pilih proyek terlebih dahulu.');
      return;
    }
    if (!deskripsi.trim() || !volume.trim()) {
      alert('Mohon lengkapi deskripsi pekerjaan dan volume.');
      return;
    }

    const selectedProject = projects.find(p => p.id === selectedProjectId);
    const projectName = selectedProject ? selectedProject.nama : 'Proyek PUPR';

    onAddProgress({
      projectId: selectedProjectId,
      projectName,
      tanggal,
      deskripsi,
      persentase: Number(persentase),
      volume,
      status,
      fotoUrl: previewImage || 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600',
      dokumenName: uploadedDocName || 'Laporan_Harian_Konstruksi.pdf'
    });

    // Reset Form
    setDeskripsi('');
    setVolume('');
    setPreviewImage(null);
    setUploadedDocName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (docInputRef.current) docInputRef.current.value = '';

    setNotification('Laporan kemajuan lapangan berhasil diajukan untuk direview!');
    setTimeout(() => setNotification(''), 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* LEFT & CENTER: Form Input (2 cols on large screen) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Main form card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="p-1.5 rounded-md bg-blue-100 text-blue-600">
              <HardHat className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-slate-950">Formulir Laporan Kemajuan Lapangan</h2>
              <p className="text-xs text-slate-500">Kirimkan catatan kemajuan fisik, volume terbangun, dan bukti dokumentasi lapangan harian</p>
            </div>
          </div>

          {notification && (
            <div className="bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs p-3 rounded-md mb-4 flex items-center gap-2" id="progress-success-toast">
              <CheckCircle className="h-4.5 w-4.5 shrink-0" />
              <span className="font-semibold">{notification}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5" id="progress-form">
            
            {/* Project Selection */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Pilih Proyek Pekerjaan</label>
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-bold"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    [{p.id}] {p.nama} - (Kemajuan Sekarang: {p.progress}%)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Tanggal */}
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Tanggal Kegiatan</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Volume Terpasang */}
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Volume Hasil Pekerjaan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 120 meter aspal, 400 m3 beton"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Slider Persentase Progress */}
            <div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                <span>Persentase Hasil Kemajuan Fisik</span>
                <span className="text-blue-600 text-xs">{persentase}%</span>
              </div>
              <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-2.5 rounded-md">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={persentase}
                  onChange={(e) => setPersentase(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-md appearance-none cursor-pointer accent-blue-600"
                />
                <span className="font-mono font-bold text-slate-700 min-w-[2.5rem] text-right">{persentase}%</span>
              </div>
            </div>

            {/* Deskripsi Kegiatan */}
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Catatan Kegiatan & Deskripsi Lapangan</label>
              <textarea
                required
                rows={3}
                placeholder="Deskripsikan dengan detail penempatan alat, bahan baku beton, mutu coran, pengetesan drainase harian..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Upload Row (Photo + Document) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              
              {/* Upload Foto */}
              <div className="space-y-1.5">
                <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Bukti Foto Lapangan</span>
                <div className="border border-dashed border-slate-300 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    ref={fileInputRef}
                    className="hidden"
                    id="photo-uploader"
                  />
                  {previewImage ? (
                    <div className="relative w-full aspect-video rounded-md overflow-hidden border border-slate-200" id="preview-container">
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewImage(null);
                          if (fileInputRef.current) fileInputRef.current.value = '';
                        }}
                        className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full hover:bg-red-500 shadow-lg cursor-pointer transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="photo-uploader" className="flex flex-col items-center cursor-pointer py-2">
                      <ImageIcon className="h-6 w-6 text-slate-400 mb-1.5" />
                      <span className="text-xs font-semibold text-slate-700">Pilih / Seret Foto</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">PNG, JPG up to 5MB</span>
                    </label>
                  )}
                </div>
              </div>

              {/* Upload Dokumen */}
              <div className="space-y-1.5">
                <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Berkas Pendukung / PDF</span>
                <div className="border border-dashed border-slate-300 rounded-xl p-3 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 transition-colors">
                  <input
                    type="file"
                    accept=".pdf,.xlsx,.docx,.zip"
                    onChange={handleDocChange}
                    ref={docInputRef}
                    className="hidden"
                    id="doc-uploader"
                  />
                  {uploadedDocName ? (
                    <div className="p-2.5 bg-slate-50 rounded-md border border-slate-200 flex items-center justify-between w-full" id="doc-preview">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="h-5 w-5 text-red-500 shrink-0" />
                        <span className="text-xs text-slate-700 font-semibold truncate">{uploadedDocName}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setUploadedDocName(null);
                          if (docInputRef.current) docInputRef.current.value = '';
                        }}
                        className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="doc-uploader" className="flex flex-col items-center cursor-pointer py-2">
                      <Upload className="h-6 w-6 text-slate-400 mb-1.5" />
                      <span className="text-xs font-semibold text-slate-700">Pilih Berkas PDF/Hasil Uji</span>
                      <span className="text-[10px] text-slate-400 mt-0.5">PDF, XLSX up to 10MB</span>
                    </label>
                  )}
                </div>
              </div>

            </div>

            {/* Submit Action */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                <Sparkles className="h-4.5 w-4.5 text-blue-600" />
                <span className="font-semibold">Format Pelaporan Standar PUPR</span>
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setStatus('Draft');
                    handleSubmit({ preventDefault: () => {} } as React.FormEvent);
                  }}
                  className="px-4 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-md cursor-pointer transition-colors"
                >
                  Simpan Draft
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-md shadow-sm cursor-pointer transition-colors"
                >
                  Kirim Laporan
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>

      {/* RIGHT SIDE: FEED RECENT REPORTS (1 col) */}
      <div className="space-y-6">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm h-full">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Riwayat Pelaporan Kemajuan</h3>
          <p className="text-[10px] text-slate-400 mb-3">Pengajuan progres fisik harian terbaru pengawas lapangan</p>

          <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1">
            {progressList.map((item) => (
              <div key={item.id} className="p-3 bg-slate-50 border border-slate-100 rounded-md relative hover:border-slate-300 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[9px] font-mono text-slate-400 font-bold">{item.id}</span>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-bold ${
                    item.status === 'Disetujui' ? 'bg-emerald-50 text-emerald-700' :
                    item.status === 'Diajukan' ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.projectName}</h4>
                <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-snug">{item.deskripsi}</p>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-200/60 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <div>
                    <span className="block text-[8px] text-slate-400">Volume</span>
                    <span className="text-slate-700">{item.volume}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] text-slate-400">Progres Fisik</span>
                    <span className="text-blue-600">{item.persentase}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[9px] font-medium text-slate-400 mt-2.5">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.tanggal}
                  </span>
                  {item.dokumenName && (
                    <span className="flex items-center gap-1 text-red-500 font-semibold truncate max-w-28">
                      <FileText className="h-3 w-3" />
                      {item.dokumenName}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
