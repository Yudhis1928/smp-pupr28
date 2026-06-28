import { 
  LayoutDashboard, 
  FolderKanban, 
  HardHat, 
  ClipboardCheck, 
  FileText, 
  Bell, 
  Users, 
  Settings, 
  LogOut,
  Building2,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadNotifications: number;
  onLogout: () => void;
  user: { name: string; role: string; avatar?: string } | null;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  unreadNotifications, 
  onLogout,
  user,
  isOpenMobile,
  setIsOpenMobile
}: SidebarProps) {

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'proyek', name: 'Proyek', icon: FolderKanban },
    { id: 'progress', name: 'Progress Lapangan', icon: HardHat },
    { id: 'kepatuhan', name: 'Kepatuhan & Deviasi', icon: ClipboardCheck },
    { id: 'laporan', name: 'Laporan Progress', icon: FileText },
    { id: 'notifikasi', name: 'Notifikasi', icon: Bell, badge: unreadNotifications },
    { id: 'users', name: 'Manajemen User', icon: Users },
    { id: 'settings', name: 'Pengaturan', icon: Settings },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpenMobile(false);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-[#1e293b] text-white select-none">
      {/* Sidebar Header */}
      <div className="p-6 flex items-center gap-3">
        <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg text-white shrink-0">
          P
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none tracking-tight text-white">SMP PUPR</h1>
          <p className="text-[10px] text-slate-400 font-medium mt-0.5">Monitoring Proyek Jalan</p>
        </div>
      </div>

      {/* Navigation menu */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1" id="sidebar-menu">
        <span className="block px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">MENU UTAMA</span>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-all duration-150 group relative ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
              id={`sidebar-item-${item.id}`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 transition-transform duration-150 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                <span>{item.name}</span>
              </div>
              
              {item.badge !== undefined && item.badge > 0 && (
                <span className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                  isActive ? 'bg-white text-blue-600' : 'bg-red-500 text-white animate-pulse'
                }`}>
                  {item.badge}
                </span>
              )}

              {/* Selection Indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-white rounded-r-md" />
              )}
            </button>
          );
        })}
      </div>

      {/* Sidebar User Footer */}
      {user && (
        <div className="p-4 border-t border-slate-700 space-y-1 bg-[#1e293b]">
          <span className="block px-3 py-1 text-slate-400 hover:text-white text-[10px] font-semibold uppercase tracking-wider">
            Manajemen User
          </span>
          <div className="flex items-center gap-3 px-3 py-2 bg-slate-800 rounded-md">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="h-8 w-8 rounded-full object-cover border border-slate-700"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold uppercase text-white shrink-0">
                {user.name.charAt(0)}{user.name.split(' ')[1]?.charAt(0) || ''}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate leading-none mb-1">{user.name}</p>
              <p className="text-[10px] text-slate-400 truncate uppercase tracking-wider">{user.role}</p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="mt-2 w-full flex items-center justify-center gap-2 px-3 py-1.5 border border-slate-700 hover:border-red-900/40 rounded-md text-xs font-semibold text-slate-400 hover:text-red-400 hover:bg-red-950/20 cursor-pointer transition-all duration-150"
            id="sidebar-logout"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar Akun</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (hidden on mobile) */}
      <div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </div>

      {/* Mobile drawer backdrop */}
      {isOpenMobile && (
        <div 
          onClick={() => setIsOpenMobile(false)}
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Mobile Drawer */}
      <div className={`lg:hidden fixed top-0 bottom-0 left-0 z-50 w-64 transform ${
        isOpenMobile ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out`}>
        {sidebarContent}
      </div>
    </>
  );
}
