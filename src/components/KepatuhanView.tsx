import { useState } from 'react';
import { 
  ClipboardCheck, 
  AlertTriangle, 
  CheckCircle, 
  History, 
  Search, 
  Filter, 
  Eye, 
  X, 
  Calendar, 
  User, 
  FileText, 
  MapPin, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { ComplianceItem } from '../types';

interface KepatuhanViewProps {
  complianceItems: ComplianceItem[];
}

export default function KepatuhanView({ complianceItems }: KepatuhanViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'checklist' | 'deviasi' | 'riwayat'>('checklist');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState<ComplianceItem | null>(null);

  // Categories list
  const categories = ['Semua', 'K3', 'Mutu Beton', 'Lingkungan', 'Metode Kerja', 'Administrasi'];

  // Apply filters
  const getFilteredItems = () => {
    return complianceItems.filter(item => {
      const matchesSearch = item.projectName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.regulasi.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.standar.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'Semua' || item.kategori === categoryFilter;
      
      if (activeSubTab === 'deviasi') {
        return matchesSearch && matchesCategory && item.status !== 'Sesuai';
      }
      return matchesSearch && matchesCategory;
    });
  };

  const filteredItems = getFilteredItems();

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-950 font-sans">Audit Kepatuhan & Manajemen Deviasi</h2>
        <p className="text-xs text-slate-500">Pemantauan kepatuhan spesifikasi teknis Bina Marga, AMDAL, dan standar K3 Konstruksi</p>
      </div>

      {/* Primary tab bar + filter row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
        
        {/* Sub tabs switcher */}
        <div className="flex bg-slate-100 p-1 rounded-md">
          <button
            onClick={() => setActiveSubTab('checklist')}
            className={`px-4 py-1.5 text-xs font-bold rounded-md flex items-center gap-2 cursor-pointer transition-all ${
              activeSubTab === 'checklist' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Checklist Standar</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab('deviasi')}
            className={`px-4 py-1.5 text-xs font-bold rounded-md flex items-center gap-2 cursor-pointer transition-all ${
              activeSubTab === 'deviasi' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertTriangle className="h-4 w-4" />
            <span>Daftar Deviasi</span>
            {complianceItems.filter(item => item.status !== 'Sesuai').length > 0 && (
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            )}
          </button>

          <button
            onClick={() => setActiveSubTab('riwayat')}
            className={`px-4 py-1.5 text-xs font-bold rounded-md flex items-center gap-2 cursor-pointer transition-all ${
              activeSubTab === 'riwayat' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <History className="h-4 w-4" />
            <span>Riwayat Audit</span>
          </button>
        </div>

        {/* Sub search / filter details */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari regulasi/standar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'Semua' ? 'Semua Kategori' : c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* MAIN VIEW CONTENTS */}
      {activeSubTab === 'riwayat' ? (
        /* History Timeline lists */
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Riwayat Penilaian & Log Audit Kepatuhan</h3>
            <p className="text-[10px] text-slate-500">Daftar runut waktu pengawasan kepatuhan di seluruh proyek binaan</p>
          </div>

          <div className="relative border-l border-slate-200 ml-3.5 pl-6 space-y-8">
            {complianceItems.map(item => (
              <div key={item.id} className="relative">
                {/* Dot marker */}
                <div className={`absolute -left-10 top-0 h-8 w-8 rounded-full flex items-center justify-center border-2 border-white text-white ${
                  item.status === 'Sesuai' ? 'bg-emerald-500' :
                  item.status === 'Deviasi Ringan' ? 'bg-amber-500' : 'bg-red-500'
                }`}>
                  <History className="h-4 w-4" />
                </div>

                <div>
                  <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md">
                    Audit Tanggal {item.tanggalReview}
                  </span>
                  
                  <h4 className="text-xs font-bold text-slate-900 mt-2">{item.projectName}</h4>
                  <p className="text-[11px] text-slate-700 font-semibold mt-1">
                    Regulasi: <span className="text-slate-500">{item.regulasi}</span>
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">{item.catatan}</p>

                  <div className="flex items-center gap-4 mt-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <span>Oleh: <span className="text-slate-700">{item.reviewer}</span></span>
                    <span>Kategori: <span className="text-blue-600">{item.kategori}</span></span>
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-0.5 cursor-pointer ml-auto"
                    >
                      <span>Detail Penilaian</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Standard or Deviations list */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length === 0 ? (
            <div className="col-span-full bg-white p-12 text-center text-slate-400 rounded-xl border border-slate-200">
              <ClipboardCheck className="h-10 w-10 text-slate-300 mx-auto mb-2" />
              <span>Tidak ada catatan kepatuhan yang sesuai.</span>
            </div>
          ) : (
            filteredItems.map(item => (
              <div 
                key={item.id}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  {/* Category & Status badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 uppercase tracking-wider">
                      {item.kategori}
                    </span>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold ${
                      item.status === 'Sesuai' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      item.status === 'Deviasi Ringan' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                      <span className={`h-1 w-1 rounded-full ${
                        item.status === 'Sesuai' ? 'bg-emerald-500' :
                        item.status === 'Deviasi Ringan' ? 'bg-amber-500' : 'bg-red-500'
                      }`} />
                      <span>{item.status}</span>
                    </span>
                  </div>

                  <h3 className="text-xs font-bold text-slate-900 line-clamp-1">{item.projectName}</h3>
                  <p className="text-[11px] text-slate-500 mt-1.5 font-medium leading-normal line-clamp-2">
                    {item.standar}
                  </p>
                  
                  {item.catatan && (
                    <div className="bg-slate-50 p-2.5 rounded-md border border-slate-100 text-[10px] text-slate-500 mt-3 line-clamp-2 leading-relaxed">
                      {item.catatan}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="min-w-0">
                    <span className="block text-[8px] uppercase tracking-wider font-bold text-slate-400">Reviewer</span>
                    <span className="text-[10px] text-slate-700 font-bold truncate block">{item.reviewer.split('(')[0]}</span>
                  </div>
                  
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-[10px] font-bold rounded-md cursor-pointer transition-colors shrink-0"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Lihat Detail</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* COMPLIANCE DETAIL DIALOG */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm" id="modal-detail-kepatuhan">
          <div className="bg-white border border-slate-200 p-6 rounded-xl w-full max-w-xl shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-4">
              <span className={`p-1.5 rounded-md text-white font-bold ${
                selectedItem.status === 'Sesuai' ? 'bg-emerald-500' :
                selectedItem.status === 'Deviasi Ringan' ? 'bg-amber-500' : 'bg-red-500'
              }`}>
                <ShieldAlert className="h-4.5 w-4.5" />
              </span>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Kepatuhan Teknis</span>
                <h3 className="text-sm font-black text-slate-900 leading-tight">Detail Standar & Temuan Lapangan</h3>
              </div>
            </div>

            {/* Quick overview block */}
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 mb-5 space-y-2.5">
              <div>
                <span className="block text-[8px] font-bold text-slate-400 uppercase">Nama Proyek</span>
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span>{selectedItem.projectName}</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase">Regulasi</span>
                  <span className="text-[10px] font-semibold text-slate-700">{selectedItem.regulasi}</span>
                </div>
                <div>
                  <span className="block text-[8px] font-bold text-slate-400 uppercase">Kategori & Status</span>
                  <span className="text-[10px] font-bold text-blue-600 block">{selectedItem.kategori} - {selectedItem.status}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              
              {/* Standar Detail */}
              <div>
                <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Spesifikasi Standar PUPR</h4>
                <p className="text-xs text-slate-800 font-semibold mt-1 leading-relaxed bg-blue-50/40 p-3 rounded-md border border-blue-50">
                  {selectedItem.standar}
                </p>
              </div>

              {/* Reviewer remarks */}
              <div>
                <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Catatan Reviewer / Inspektur</h4>
                <div className="p-3.5 rounded-md border border-slate-200 bg-slate-50 text-xs text-slate-600 leading-relaxed mt-1">
                  <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-2">
                    <User className="h-4 w-4 text-slate-400" />
                    <span>{selectedItem.reviewer}</span>
                  </div>
                  {selectedItem.catatan}
                </div>
              </div>

              {/* Bukti visual */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedItem.buktiFotoUrl && (
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Bukti Foto Dokumentasi</h4>
                    <div className="aspect-video rounded-md overflow-hidden border border-slate-200 shadow-inner">
                      <img src={selectedItem.buktiFotoUrl} alt="Bukti" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                )}

                {selectedItem.buktiDokumenName && (
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Berkas Surat / Surat Teguran</h4>
                    <div className="p-3 border border-slate-200 bg-slate-50 rounded-md flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="h-5 w-5 text-red-500 shrink-0" />
                        <span className="text-xs text-slate-700 font-bold truncate">{selectedItem.buktiDokumenName}</span>
                      </div>
                    </div>
                    <span className="text-[9px] text-slate-400 font-medium block mt-1.5">
                      Telah diverifikasi secara elektronik oleh Dinas PUPR.
                    </span>
                  </div>
                )}
              </div>

              {/* Audit Timeline */}
              {selectedItem.timeline && selectedItem.timeline.length > 0 && (
                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-3">Linimasa Peninjauan & Respon (Workflow Log)</h4>
                  <div className="space-y-4 relative border-l border-slate-200 ml-2 pl-4">
                    {selectedItem.timeline.map((log, index) => (
                      <div key={index} className="relative text-xs">
                        {/* Dot */}
                        <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 bg-blue-600 rounded-full border-2 border-white" />
                        
                        <div className="flex items-baseline justify-between text-[10px] font-bold text-slate-400">
                          <span>{log.tanggal}</span>
                          <span className="text-slate-500">{log.oleh}</span>
                        </div>
                        <h5 className="font-bold text-slate-800 mt-0.5">{log.kegiatan}</h5>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{log.keterangan}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 bg-[#1e293b] hover:bg-slate-800 text-white text-xs font-semibold rounded-md cursor-pointer transition-colors"
              >
                Tutup Detail Kepatuhan
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
