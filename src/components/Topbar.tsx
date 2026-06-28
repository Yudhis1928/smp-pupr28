import { useState, useRef, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  User, 
  LogOut, 
  Menu, 
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { Notification } from '../types';

interface TopbarProps {
  user: { name: string; role: string; email: string; avatar?: string } | null;
  notifications: Notification[];
  onLogout: () => void;
  onOpenMobileSidebar: () => void;
  onNavigateToTab: (tab: string) => void;
}

export default function Topbar({ 
  user, 
  notifications, 
  onLogout, 
  onOpenMobileSidebar,
  onNavigateToTab
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Update time clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Close dropdowns on outside clicks
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format date in Indonesian
  const formatIndonesianDate = (date: Date) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const dayName = days[date.getDay()];
    const dayNum = date.getDate();
    const monthName = months[date.getMonth()];
    const year = date.getFullYear();

    return `${dayName}, ${dayNum} ${monthName} ${year}`;
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-white border-b border-slate-200 px-8 shadow-sm select-none h-16">
      
      {/* Search Bar or Project Title */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Open Sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global branding or search bar */}
        <div className="relative hidden md:flex items-center w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input 
            type="text" 
            placeholder="Cari Proyek, ID Kontrak, atau Lokasi..."
            className="w-full bg-slate-50 border border-slate-200 rounded-md py-1.5 pl-9 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-700 placeholder-slate-400 font-medium transition-all"
          />
        </div>
        <div className="md:hidden">
          <span className="text-sm font-bold text-slate-800">SMP PUPR</span>
        </div>
      </div>

      {/* Right side items: Time, Notification, Profile */}
      <div className="flex items-center gap-4">
        
        {/* Date and Time (desktop) */}
        <div className="hidden lg:flex items-center gap-3 bg-slate-50 border border-slate-150 rounded-md px-3 py-1 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-blue-600" />
            <span>{formatIndonesianDate(currentTime)}</span>
          </div>
          <div className="h-3 w-px bg-slate-200" />
          <div className="flex items-center gap-1.5 font-mono">
            <Clock className="h-3.5 w-3.5 text-blue-600" />
            <span>{currentTime.toLocaleTimeString('id-ID')} WIB</span>
          </div>
        </div>

        {/* Notification Bell */}
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors relative cursor-pointer ${showNotifications ? 'bg-slate-50 border-slate-300' : ''}`}
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 border-2 border-white rounded-full text-[0px] font-bold text-white flex items-center justify-center">
              </span>
            )}
          </button>

          {/* Notification Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-40">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Pemberitahuan Terbaru</span>
                <button 
                  onClick={() => {
                    onNavigateToTab('notifikasi');
                    setShowNotifications(false);
                  }}
                  className="text-[10px] font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                >
                  Lihat Semua
                </button>
              </div>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-xs">
                    Tidak ada notifikasi baru
                  </div>
                ) : (
                  notifications.slice(0, 4).map((notif) => (
                    <div 
                      key={notif.id} 
                      onClick={() => {
                        onNavigateToTab('notifikasi');
                        setShowNotifications(false);
                      }}
                      className={`p-3.5 flex gap-2.5 hover:bg-slate-50 cursor-pointer transition-colors ${notif.unread ? 'bg-blue-50/20' : ''}`}
                    >
                      <div className="mt-0.5">
                        {notif.type === 'Deviasi' ? (
                          <span className="p-1 rounded bg-red-100 text-red-600 block"><AlertTriangle className="h-3.5 w-3.5" /></span>
                        ) : (
                          <span className="p-1 rounded bg-blue-100 text-blue-600 block"><CheckCircle className="h-3.5 w-3.5" /></span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-800 truncate">{notif.title}</h4>
                        <p className="text-[10px] text-slate-500 line-clamp-2 mt-0.5 leading-tight">{notif.message}</p>
                        <span className="text-[9px] text-slate-400 font-medium block mt-1">{notif.timestamp}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        {user && (
          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="flex items-center gap-2.5 p-1 rounded-md border border-transparent hover:border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="h-8 w-8 rounded-full object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                  {user.name.charAt(0)}
                </div>
              )}
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-slate-800 truncate leading-none mb-0.5">{user.name}</p>
                <p className="text-[9px] text-slate-400 font-semibold tracking-wide uppercase">{user.role}</p>
              </div>
            </button>

            {/* Profile Menu Popup */}
            {showProfileDropdown && (
              <div className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-40">
                <div className="p-4 border-b border-slate-100 bg-slate-50">
                  <p className="text-xs font-bold text-slate-800">{user.name}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  <span className="mt-1.5 inline-block text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                    Sesi Aktif
                  </span>
                </div>
                <div className="p-1">
                  <button 
                    onClick={() => {
                      onNavigateToTab('settings');
                      setShowProfileDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-md flex items-center gap-2.5 font-medium cursor-pointer"
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    <span>Profil Saya</span>
                  </button>
                  <button 
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-md flex items-center gap-2.5 font-semibold cursor-pointer"
                  >
                    <LogOut className="h-4 w-4 text-red-500" />
                    <span>Keluar Aplikasi</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
