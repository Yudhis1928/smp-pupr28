import React, { useState } from 'react';
import { 
  Settings, 
  Building2, 
  Bell, 
  ShieldAlert, 
  Save, 
  CheckCircle, 
  Database,
  Sliders,
  Sparkles
} from 'lucide-react';

export default function PengaturanView() {
  const [dinasName, setDinasName] = useState('Dinas Pekerjaan Umum dan Perumahan Rakyat (PUPR)');
  const [region, setRegion] = useState('Provinsi Jawa Tengah');
  const [tolerance, setTolerance] = useState(5); // 5% tolerance
  const [enableAlerts, setEnableAlerts] = useState(true);
  const [enableEmail, setEnableEmail] = useState(true);
  const [autoSync, setAutoSync] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Title */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-950 font-sans font-sans">Konfigurasi Sistem SMP PUPR</h2>
        <p className="text-xs text-slate-500">Sesuaikan instansi kedinasan, batas ambang keterlambatan jadwal, dan sistem mitigasi deviasi</p>
      </div>

      {saveSuccess && (
        <div className="bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs p-3 rounded-md flex items-center gap-2" id="save-success-toast">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span className="font-semibold">Pengaturan parameter sistem berhasil disimpan dan diterapkan secara global!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        
        {/* Instansi info card */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900">
            <Building2 className="h-5 w-5 text-blue-600 shrink-0" />
            <h3 className="text-sm font-bold">Identitas Instansi Kedinasan</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Nama Dinas Resmi</label>
              <input
                type="text"
                value={dinasName}
                onChange={(e) => setDinasName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">Wilayah / Provinsi</label>
              <input
                type="text"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-800 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Tolerance Threshold configuration */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900">
            <Sliders className="h-5 w-5 text-amber-500 shrink-0" />
            <h3 className="text-sm font-bold">Ambang Batas Toleransi Jadwal Kurva-S</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>Deviasi Maksimum Toleransi Kemajuan Fisik</span>
                <span className="text-red-600 font-black">{tolerance}%</span>
              </div>
              <p className="text-[10px] text-slate-400 mb-2">Jika kemajuan realisasi di lapangan meleset melampaui angka ini dibandingkan kurva rencana, sistem otomatis mengubah status proyek menjadi Kritis / Terlambat.</p>
              
              <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-2.5 rounded-md">
                <input
                  type="range"
                  min="2"
                  max="15"
                  value={tolerance}
                  onChange={(e) => setTolerance(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 rounded-md appearance-none cursor-pointer accent-blue-600"
                />
                <span className="font-mono font-bold text-slate-700 min-w-[2rem] text-right">{tolerance}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notification and alerting triggers */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900">
            <Bell className="h-5 w-5 text-indigo-600 shrink-0" />
            <h3 className="text-sm font-bold">Mitigasi & Notifikasi Sistem</h3>
          </div>

          <div className="space-y-3">
            {/* Realtime alerts */}
            <div className="flex items-start justify-between p-2.5 bg-slate-50 rounded-md border border-slate-100">
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-slate-800">Kirim Peringatan Deviasi Real-time</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Otomatis kirim notifikasi jika terdeteksi deviasi mutu beton atau pelanggaran K3 oleh inspektur lapangan.</p>
              </div>
              <input
                type="checkbox"
                checked={enableAlerts}
                onChange={(e) => setEnableAlerts(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 bg-slate-100 border-slate-300 rounded cursor-pointer"
              />
            </div>

            {/* Email reports */}
            <div className="flex items-start justify-between p-2.5 bg-slate-50 rounded-md border border-slate-100">
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-slate-800">Email Ringkasan Mingguan Dinas</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Kirim bundel laporan PDF hasil rekap mingguan ke email struktural dinas.</p>
              </div>
              <input
                type="checkbox"
                checked={enableEmail}
                onChange={(e) => setEnableEmail(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 bg-slate-100 border-slate-300 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Database & Backup simulation */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3.5 text-slate-900">
            <Database className="h-5 w-5 text-purple-600 shrink-0" />
            <h3 className="text-sm font-bold">Penyimpanan & Sinkronisasi</h3>
          </div>

          <div className="flex items-start justify-between p-2.5 bg-slate-50 rounded-md border border-slate-100">
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-800">Pencadangan Cloud Otomatis</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Secara berkala sinkronkan log audit dan progress foto ke server cadangan cloud PUPR.</p>
            </div>
            <input
              type="checkbox"
              checked={autoSync}
              onChange={(e) => setAutoSync(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 bg-slate-100 border-slate-300 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Form Action footer */}
        <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span>Sistem SMP PUPR v2.4</span>
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-md shadow-sm cursor-pointer transition-all"
          >
            <Save className="h-4 w-4" />
            <span>Simpan Parameter</span>
          </button>
        </div>

      </form>

    </div>
  );
}
