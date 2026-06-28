import { useState } from 'react';
import { 
  Bell, 
  Check, 
  Trash2, 
  AlertTriangle, 
  CheckCircle, 
  History, 
  HardHat, 
  Sparkles,
  Inbox
} from 'lucide-react';
import { Notification } from '../types';

interface NotificationViewProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearNotification: (id: string) => void;
}

export default function NotificationView({ 
  notifications, 
  onMarkAsRead, 
  onMarkAllAsRead, 
  onClearNotification 
}: NotificationViewProps) {
  const [filterType, setFilterType] = useState<string>('Semua');

  const filtered = notifications.filter(n => {
    if (filterType === 'Semua') return true;
    if (filterType === 'Unread') return n.unread;
    return n.type === filterType;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-950 font-sans">Pusat Pemberitahuan & Peringatan Dini</h2>
          <p className="text-xs text-slate-500">Log sistem real-time mengenai keterlambatan proyek, pengajuan progres, dan temuan audit K3</p>
        </div>
        
        {notifications.some(n => n.unread) && (
          <button
            onClick={onMarkAllAsRead}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-blue-50 border border-blue-100 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded-md cursor-pointer transition-colors"
          >
            <Check className="h-4 w-4" />
            <span>Tandai Semua Telah Dibaca</span>
          </button>
        )}
      </div>

      {/* Selector Filters */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-xl border border-slate-200 overflow-x-auto">
        {['Semua', 'Unread', 'Deviasi', 'Progress Baru', 'Keterlambatan', 'Review'].map((t) => (
          <button
            key={t}
            onClick={() => setFilterType(t)}
            className={`px-3 py-1 text-xs font-bold rounded-md shrink-0 transition-all cursor-pointer ${
              filterType === t 
                ? 'bg-blue-600 text-white shadow-xs' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {t === 'Semua' && 'Semua Log'}
            {t === 'Unread' && 'Belum Dibaca'}
            {t === 'Deviasi' && '⚠️ Deviasi K3/Mutu'}
            {t === 'Progress Baru' && '👷 Progress Lapangan'}
            {t === 'Keterlambatan' && '🛑 Keterlambatan Fisik'}
            {t === 'Review' && '🔍 Hasil Review Audit'}
          </button>
        ))}
      </div>

      {/* Notifications list feed */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm divide-y divide-slate-100 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-slate-400">
            <Inbox className="h-10 w-10 text-slate-300 mx-auto mb-2" />
            <span>Tidak ada pemberitahuan pada kategori ini.</span>
          </div>
        ) : (
          filtered.map((n) => (
            <div 
              key={n.id} 
              className={`p-3.5 flex gap-4 transition-colors relative group ${
                n.unread ? 'bg-blue-50/15' : ''
              }`}
            >
              {/* Type indicator icon */}
              <div className="shrink-0">
                {n.type === 'Deviasi' && (
                  <span className="p-2 rounded-md bg-red-50 text-red-600 block border border-red-100">
                    <AlertTriangle className="h-5 w-5" />
                  </span>
                )}
                {n.type === 'Progress Baru' && (
                  <span className="p-2 rounded-md bg-blue-50 text-blue-600 block border border-blue-100">
                    <HardHat className="h-5 w-5" />
                  </span>
                )}
                {n.type === 'Keterlambatan' && (
                  <span className="p-2 rounded-md bg-amber-50 text-amber-600 block border border-amber-100">
                    <AlertTriangle className="h-5 w-5 animate-pulse" />
                  </span>
                )}
                {n.type === 'Review' && (
                  <span className="p-2 rounded-md bg-indigo-50 text-indigo-600 block border border-indigo-100">
                    <History className="h-5 w-5" />
                  </span>
                )}
              </div>

              {/* Message Details */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-black text-slate-900 leading-snug">{n.title}</h3>
                  {n.unread && (
                    <span className="h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                  )}
                  <span className="text-[9px] font-mono text-slate-400 font-bold uppercase ml-auto">{n.type}</span>
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed pr-8">{n.message}</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span>{n.timestamp}</span>
                  <span>•</span>
                  <span>ID: {n.id}</span>
                </div>
              </div>

              {/* Float Hover Actions */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {n.unread && (
                  <button
                    onClick={() => onMarkAsRead(n.id)}
                    className="p-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-md text-slate-500 cursor-pointer transition-colors"
                    title="Tandai dibaca"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => onClearNotification(n.id)}
                  className="p-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 rounded-md text-slate-500 cursor-pointer transition-colors"
                  title="Hapus pemberitahuan"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
