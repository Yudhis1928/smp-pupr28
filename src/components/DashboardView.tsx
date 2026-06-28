import { 
  FolderKanban, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle,
  ArrowRight,
  MapPin,
  Calendar
} from 'lucide-react';
import { Project, ComplianceItem } from '../types';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  BarChart, Bar
} from 'recharts';

interface DashboardViewProps {
  projects: Project[];
  complianceItems: ComplianceItem[];
  onNavigateToTab: (tab: string) => void;
  onSelectProjectDetail?: (project: Project) => void;
  weeklyData: any[];
}

export default function DashboardView({ 
  projects, 
  complianceItems, 
  onNavigateToTab,
  onSelectProjectDetail,
  weeklyData
}: DashboardViewProps) {
  
  // Calculations
  const totalProjects = projects.length;
  
  const avgProgress = totalProjects > 0 
    ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / totalProjects)
    : 0;

  const avgCompliance = totalProjects > 0
    ? Math.round(projects.reduce((sum, p) => sum + p.kepatuhan, 0) / totalProjects)
    : 0;

  const activeDeviations = complianceItems.filter(item => item.status !== 'Sesuai').length;

  // Pie chart data: Status breakdown
  const statusCounts = projects.reduce((acc: { [key: string]: number }, project) => {
    acc[project.status] = (acc[project.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status]
  }));

  const COLORS = {
    'Tepat Waktu': '#2563eb', // Blue
    'Kritis': '#d97706',     // Amber/Yellow
    'Terlambat': '#dc2626',  // Red
    'Selesai': '#16a34a'     // Green
  };

  // Projects needing immediate attention (delayed, critical, or low compliance)
  const priorityProjects = projects.filter(p => 
    p.status === 'Terlambat' || p.status === 'Kritis' || p.kepatuhan < 75
  );

  // Bar chart data: progress vs kepatuhan
  const barData = projects.slice(0, 5).map(p => ({
    name: p.nama.length > 20 ? p.nama.substring(0, 20) + '...' : p.nama,
    'Progress (%)': p.progress,
    'Kepatuhan (%)': p.kepatuhan
  }));

  return (
    <div className="space-y-6">
      
      {/* Overview stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Proyek */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Total Proyek Aktif</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-slate-900">{totalProjects}</span>
              <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded">+12 Bln Ini</span>
            </div>
            <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-[75%]" />
            </div>
          </div>
        </div>

        {/* Rerata Progress */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Rata-rata Progress</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-slate-900">{avgProgress}%</span>
              <span className="text-green-600 text-[10px] font-bold uppercase tracking-wider">ON TRACK</span>
            </div>
            <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full" style={{ width: `${avgProgress}%` }} />
            </div>
          </div>
        </div>

        {/* Kepatuhan */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Tingkat Kepatuhan</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-slate-900">{avgCompliance}%</span>
              <span className="text-blue-600 text-[10px] font-bold uppercase">SANGAT PATUH</span>
            </div>
            <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-400 h-full" style={{ width: `${avgCompliance}%` }} />
            </div>
          </div>
        </div>

        {/* Deviasi */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-slate-500 text-xs font-semibold uppercase mb-1">Deviasi Kritikal</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-red-600">{activeDeviations}</span>
              <span className="px-2 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded uppercase">Perlu Atensi</span>
            </div>
            <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className={`h-full ${activeDeviations > 0 ? 'bg-red-500' : 'bg-slate-400'}`} style={{ width: activeDeviations > 0 ? '45%' : '0%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Mingguan Line Chart (2/3 width) */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Kurva S / Progress Rencana vs Realisasi</h3>
              <p className="text-[10px] text-slate-500">Siklus mingguan agregat seluruh pekerjaan dinas</p>
            </div>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">Target: 100%</span>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="minggu" tick={{ fontSize: 10, fill: '#64748b' }} stroke="#cbd5e1" />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#cbd5e1" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '11px', color: '#38bdf8' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="rencana" stroke="#cbd5e1" strokeWidth={2.5} name="Rencana (%)" strokeDasharray="5 5" dot={false} />
                <Line type="monotone" dataKey="realisasi" stroke="#2563eb" strokeWidth={3} name="Realisasi (%)" activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status Donut Chart (1/3 width) */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">Status Konstruksi</h3>
          <p className="text-[10px] text-slate-500 mb-4">Proporsi status kemajuan proyek fisik</p>
          
          <div className="h-48 w-full relative flex items-center justify-center">
            {pieData.length === 0 ? (
              <p className="text-xs text-slate-400">Tidak ada data proyek</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS] || '#94a3b8'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
            {/* Center aggregate percentage */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xs font-semibold text-slate-400">Penyelesaian</span>
              <span className="text-xl font-extrabold text-slate-800">{avgProgress}%</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {Object.keys(COLORS).map((status) => {
              const count = projects.filter(p => p.status === status).length;
              if (count === 0) return null;
              return (
                <div key={status} className="flex items-center gap-2 px-2 py-1 bg-slate-50 rounded-md border border-slate-100">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[status as keyof typeof COLORS] }} />
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-slate-800 block truncate leading-none">{status}</span>
                    <span className="text-[9px] text-slate-400 font-semibold">{count} Proyek</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bar Chart: Progress vs Kepatuhan */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-1">Progress Fisik vs Kepatuhan Teknis</h3>
        <p className="text-[10px] text-slate-500 mb-4">Komparasi nilai penyelesaian terhadap tingkat ketaatan standar K3 & spesifikasi</p>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748b' }} stroke="#cbd5e1" />
              <YAxis tick={{ fontSize: 10, fill: '#64748b' }} stroke="#cbd5e1" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', borderRadius: '8px', border: 'none', color: '#fff' }}
                itemStyle={{ fontSize: '11px' }}
              />
              <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
              <Bar dataKey="Progress (%)" fill="#2563eb" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Kepatuhan (%)" fill="#818cf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Projects needing attention table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Perhatian Khusus / Deviasi Terdeteksi</h3>
            <p className="text-[10px] text-slate-500">Daftar proyek dengan deviasi tinggi atau keterlambatan konstruksi</p>
          </div>
          <button 
            onClick={() => onNavigateToTab('proyek')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
          >
            <span>Seluruh Proyek</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-500">
            <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
              <tr>
                <th className="px-6 py-3.5">Nama Proyek</th>
                <th className="px-6 py-3.5">Jenis</th>
                <th className="px-6 py-3.5">Progress</th>
                <th className="px-6 py-3.5">Kepatuhan</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {priorityProjects.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-400 font-medium">
                    Luar Biasa! Semua pekerjaan konstruksi berjalan normal & aman dari deviasi.
                  </td>
                </tr>
              ) : (
                priorityProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 text-xs block">{p.nama}</span>
                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          <span>{p.lokasi}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        p.jenis === 'Jalan' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        p.jenis === 'Jembatan' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                        'bg-purple-50 text-purple-700 border border-purple-100'
                      }`}>
                        {p.jenis}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${
                            p.status === 'Terlambat' ? 'bg-red-500' : 'bg-blue-500'
                          }`} style={{ width: `${p.progress}%` }} />
                        </div>
                        <span className="font-bold text-slate-700">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className={`font-extrabold ${
                          p.kepatuhan < 75 ? 'text-red-500' :
                          p.kepatuhan < 90 ? 'text-amber-500' : 'text-emerald-500'
                        }`}>{p.kepatuhan}%</span>
                        <span className="text-[9px] text-slate-400 font-medium">Patuh</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        p.status === 'Terlambat' ? 'bg-red-50 text-red-700 border border-red-100' :
                        p.status === 'Kritis' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-blue-50 text-blue-700 border border-blue-100'
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          p.status === 'Terlambat' ? 'bg-red-500 animate-ping' :
                          p.status === 'Kritis' ? 'bg-amber-500' : 'bg-blue-500'
                        }`} />
                        <span>{p.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => {
                          if (onSelectProjectDetail) {
                            onSelectProjectDetail(p);
                          } else {
                            onNavigateToTab('proyek');
                          }
                        }}
                        className="text-[11px] font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                      >
                        Detail Proyek
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
