import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle, 
  Loader2,
  Calendar,
  Layers,
  Sparkles,
  Award
} from 'lucide-react';
import { Project, MonthlyRecap } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

interface LaporanViewProps {
  projects: Project[];
  recapData: MonthlyRecap[];
}

export default function LaporanView({ projects, recapData }: LaporanViewProps) {
  const [reportType, setReportType] = useState<'progress' | 'kepatuhan' | 'rekap'>('progress');
  const [generating, setGenerating] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Simulation of report generation
  const handleGenerate = (format: 'pdf' | 'excel') => {
    setGenerating(true);
    setSuccessMsg('');
    setTimeout(() => {
      setGenerating(false);
      setSuccessMsg(`Dokumen laporan berhasil dikompilasi dalam format ${format.toUpperCase()} dan telah siap diunduh!`);
      setTimeout(() => setSuccessMsg(''), 4000);
    }, 2000);
  };

  // Prepare chart data comparing project progress vs contract value (divided by 1B)
  const chartData = projects.map(p => ({
    name: p.nama.substring(0, 15) + '...',
    'Progress (%)': p.progress,
    'Kepatuhan (%)': p.kepatuhan,
    'Nilai (Miliar Rp)': p.nilaiKontrak / 1000000000
  }));

  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-950 font-sans">Sistem Pelaporan Elektronik (e-Reporting)</h2>
        <p className="text-xs text-slate-500">Kompilasi otomatis progress kerja fisik dan kepatuhan standar dinas untuk pelaporan Kepala Dinas PUPR</p>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs p-3 rounded-md flex items-center gap-2" id="laporan-toast">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Grid containing report types selection and export panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Selector panel */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-2.5">Jenis Laporan</h3>
            
            <div className="space-y-2">
              <button
                onClick={() => setReportType('progress')}
                className={`w-full text-left p-2.5 rounded-md border text-xs font-semibold flex items-center gap-2.5 cursor-pointer transition-colors ${
                  reportType === 'progress' 
                    ? 'bg-blue-50/50 border-blue-500 text-blue-700' 
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <FileText className="h-4.5 w-4.5 text-blue-600" />
                <div>
                  <span className="font-bold block text-slate-900">Laporan Progress Fisik</span>
                  <span className="text-[10px] text-slate-400 font-medium">Rekap harian & kurva S penyelesaian</span>
                </div>
              </button>

              <button
                onClick={() => setReportType('kepatuhan')}
                className={`w-full text-left p-2.5 rounded-md border text-xs font-semibold flex items-center gap-2.5 cursor-pointer transition-colors ${
                  reportType === 'kepatuhan' 
                    ? 'bg-blue-50/50 border-blue-500 text-blue-700' 
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Award className="h-4.5 w-4.5 text-indigo-600" />
                <div>
                  <span className="font-bold block text-slate-900">Laporan Kepatuhan Standar</span>
                  <span className="text-[10px] text-slate-400 font-medium">Audit keselamatan K3 & mutu bahan</span>
                </div>
              </button>

              <button
                onClick={() => setReportType('rekap')}
                className={`w-full text-left p-2.5 rounded-md border text-xs font-semibold flex items-center gap-2.5 cursor-pointer transition-colors ${
                  reportType === 'rekap' 
                    ? 'bg-blue-50/50 border-blue-500 text-blue-700' 
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Layers className="h-4.5 w-4.5 text-emerald-600" />
                <div>
                  <span className="font-bold block text-slate-900">Rekapitulasi Bulanan PUPR</span>
                  <span className="text-[10px] text-slate-400 font-medium">Kinerja anggaran terhadap progress</span>
                </div>
              </button>
            </div>
          </div>

          {/* Export action buttons */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Ekspor Dokumen</h3>
            
            {generating ? (
              <button disabled className="w-full flex items-center justify-center gap-2 py-1.5 px-4 bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                <span>Sedang Mengompilasi Data...</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleGenerate('pdf')}
                  className="w-full flex items-center justify-center gap-2 py-1.5 px-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold rounded-md cursor-pointer transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Cetak PDF</span>
                </button>
                <button
                  onClick={() => handleGenerate('excel')}
                  className="w-full flex items-center justify-center gap-2 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-md cursor-pointer transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  <span>Excel (XLSX)</span>
                </button>
              </div>
            )}
            <span className="block text-[10px] text-center text-slate-400 font-semibold uppercase tracking-wider">
              Laporan terenkripsi SHA-256 PUPR
            </span>
          </div>
        </div>

        {/* Center & Right Column: Chart display and dynamic report tables */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Charts Row */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {reportType === 'progress' && 'Grafik Progress Konstruksi Fisik'}
                  {reportType === 'kepatuhan' && 'Grafik Audit Kepatuhan Teknis'}
                  {reportType === 'rekap' && 'Grafik Akumulasi Progress Bulanan'}
                </h3>
                <p className="text-[10px] text-slate-400">Data visualisasi dari sistem SMP PUPR periode berjalan</p>
              </div>
              <span className="p-1.5 rounded-md bg-blue-50 text-blue-600"><Sparkles className="h-4 w-4" /></span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={reportType === 'rekap' ? (recapData as any[]) : (chartData as any[])}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey={reportType === 'rekap' ? 'bulan' : 'name'} tick={{ fontSize: 9, fill: '#64748b' }} stroke="#cbd5e1" />
                  <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#cbd5e1" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '6px', color: '#fff', fontSize: '11px' }} />
                  <Legend wrapperStyle={{ fontSize: '10px' }} />
                  
                  {reportType === 'progress' && (
                    <Bar dataKey="Progress (%)" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  )}
                  {reportType === 'kepatuhan' && (
                    <Bar dataKey="Kepatuhan (%)" fill="#818cf8" radius={[4, 4, 0, 0]} />
                  )}
                  {reportType === 'rekap' && (
                    <>
                      <Bar dataKey="jalanProgress" fill="#2563eb" name="Jalan (%)" />
                      <Bar dataKey="jembatanProgress" fill="#d97706" name="Jembatan (%)" />
                      <Bar dataKey="fasumProgress" fill="#7c3aed" name="Fasilitas Umum (%)" />
                    </>
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Dynamic Report Table preview */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-3 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-950 uppercase tracking-wider">Pratinjau Tabel Laporan</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                <span>Juni 2026</span>
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-500">
                <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                  {reportType === 'rekap' ? (
                    <tr>
                      <th className="px-4 py-2">Bulan Penilaian</th>
                      <th className="px-4 py-2">Pekerjaan Jalan (%)</th>
                      <th className="px-4 py-2">Pekerjaan Jembatan (%)</th>
                      <th className="px-4 py-2">Fasilitas Umum (%)</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="px-4 py-2">Nama Pekerjaan</th>
                      <th className="px-4 py-2">Wilayah Proyek</th>
                      <th className="px-4 py-2">Rerata Fisik</th>
                      <th className="px-4 py-2">Kepatuhan Teknis</th>
                    </tr>
                  )}
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reportType === 'rekap' ? (
                    recapData.map((item, index) => (
                      <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-2 font-bold text-slate-800">{item.bulan}</td>
                        <td className="px-4 py-2 font-mono text-slate-700 font-bold">{item.jalanProgress}%</td>
                        <td className="px-4 py-2 font-mono text-slate-700 font-bold">{item.jembatanProgress}%</td>
                        <td className="px-4 py-2 font-mono text-slate-700 font-bold">{item.fasumProgress}%</td>
                      </tr>
                    ))
                  ) : (
                    projects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-4 py-2">
                          <span className="font-bold text-slate-900 block">{p.nama}</span>
                          <span className="text-[9px] text-slate-400 font-bold uppercase block mt-0.5">{p.jenis}</span>
                        </td>
                        <td className="px-4 py-2 text-slate-600 font-medium">{p.lokasi}</td>
                        <td className="px-4 py-2">
                          <span className="font-extrabold text-blue-600">{p.progress}%</span>
                        </td>
                        <td className="px-4 py-2">
                          <span className={`font-extrabold ${
                            p.kepatuhan < 75 ? 'text-red-500' : 'text-emerald-600'
                          }`}>{p.kepatuhan}%</span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
