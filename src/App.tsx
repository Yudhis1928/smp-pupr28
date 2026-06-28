import { useState } from 'react';
import { Project, User, ProgressUpdate, ComplianceItem, Notification } from './types';
import { 
  INITIAL_PROJECTS, 
  INITIAL_USERS, 
  INITIAL_PROGRESS, 
  INITIAL_COMPLIANCE, 
  INITIAL_NOTIFICATIONS, 
  WEEKLY_PROGRESS_DATA, 
  MONTHLY_RECAP_DATA 
} from './data';

import LoginView from './components/LoginView';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import DashboardView from './components/DashboardView';
import ProyekView from './components/ProyekView';
import ProgressView from './components/ProgressView';
import KepatuhanView from './components/KepatuhanView';
import LaporanView from './components/LaporanView';
import UserView from './components/UserView';
import NotificationView from './components/NotificationView';
import PengaturanView from './components/PengaturanView';

export default function App() {
  // Session authentication state
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string; email: string; avatar?: string } | null>(null);
  
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isOpenMobileSidebar, setIsOpenMobileSidebar] = useState(false);

  // In-memory data states for active CRUD presentation
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [progressList, setProgressList] = useState<ProgressUpdate[]>(INITIAL_PROGRESS);
  const [complianceItems, setComplianceItems] = useState<ComplianceItem[]>(INITIAL_COMPLIANCE);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // AUTHENTICATION CONTROLS
  const handleLogin = (name: string, role: string) => {
    // Generate simulated official email
    const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
    const email = `${cleanName}@pupr.go.id`;
    
    // Check if user avatar exists in INITIAL_USERS
    const existingUser = users.find(u => u.name === name);
    
    setCurrentUser({
      name,
      role,
      email,
      avatar: existingUser?.avatar
    });
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // PROJECT CRUD ACTIONS
  const handleAddProject = (newProj: Omit<Project, 'id'>) => {
    const nextId = `PRJ-00${projects.length + 1}`;
    const projectWithId: Project = {
      ...newProj,
      id: nextId
    };
    setProjects([projectWithId, ...projects]);

    // Push Notification trigger
    const notif: Notification = {
      id: `NTF-00${notifications.length + 1}`,
      type: 'Progress Baru',
      title: 'Proyek Baru Terdaftar',
      message: `Pekerjaan "${newProj.nama}" berhasil didaftarkan ke sistem oleh Dinas PUPR.`,
      timestamp: 'Baru saja',
      unread: true,
      projectId: nextId
    };
    setNotifications([notif, ...notifications]);
  };

  const handleEditProject = (editedProj: Project) => {
    setProjects(projects.map(p => p.id === editedProj.id ? editedProj : p));
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  // USER CRUD ACTIONS
  const handleAddUser = (newUsr: Omit<User, 'id'>) => {
    const nextId = `USR-00${users.length + 1}`;
    const userWithId: User = {
      ...newUsr,
      id: nextId
    };
    setUsers([...users, userWithId]);
  };

  const handleEditUser = (editedUsr: User) => {
    setUsers(users.map(u => u.id === editedUsr.id ? editedUsr : u));
    
    // If current logged-in user edited themselves, update session state
    if (currentUser && currentUser.name === editedUsr.name) {
      setCurrentUser({
        ...currentUser,
        role: editedUsr.role,
        email: editedUsr.email
      });
    }
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  // PROGRESS REPORT SUBMISSION
  const handleAddProgress = (newProg: Omit<ProgressUpdate, 'id'>) => {
    const nextId = `PRG-00${progressList.length + 1}`;
    const progressWithId: ProgressUpdate = {
      ...newProg,
      id: nextId
    };
    setProgressList([progressWithId, ...progressList]);

    // Update Project progress state dynamically
    setProjects(projects.map(p => {
      if (p.id === newProg.projectId) {
        return {
          ...p,
          progress: newProg.persentase,
          status: newProg.persentase >= 100 ? 'Selesai' : p.status
        };
      }
      return p;
    }));

    // Generate push notification for progress review
    const notif: Notification = {
      id: `NTF-00${notifications.length + 1}`,
      type: 'Progress Baru',
      title: 'Laporan Progress Baru',
      message: `Pengawas lapangan mengajukan realisasi fisik ${newProg.persentase}% pada proyek "${newProg.projectName}".`,
      timestamp: 'Baru saja',
      unread: true,
      projectId: newProg.projectId
    };
    setNotifications([notif, ...notifications]);
  };

  // NOTIFICATION ACTIONS
  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleClearNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  // Unauthenticated workflow
  if (!currentUser) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans text-slate-900">
      
      {/* Dynamic Left Sidebar Menu */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        unreadNotifications={unreadNotificationsCount} 
        onLogout={handleLogout}
        user={currentUser}
        isOpenMobile={isOpenMobileSidebar}
        setIsOpenMobile={setIsOpenMobileSidebar}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Universal Sticky Topbar */}
        <Topbar 
          user={currentUser} 
          notifications={notifications} 
          onLogout={handleLogout}
          onOpenMobileSidebar={() => setIsOpenMobileSidebar(true)}
          onNavigateToTab={(tab) => setActiveTab(tab)}
        />

        {/* Dynamic Inner Tab View */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#f8fafc] focus:outline-none">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeTab === 'dashboard' && (
              <DashboardView 
                projects={projects} 
                complianceItems={complianceItems} 
                onNavigateToTab={(tab) => setActiveTab(tab)}
                weeklyData={WEEKLY_PROGRESS_DATA}
                onSelectProjectDetail={(proj) => {
                  setActiveTab('proyek');
                }}
              />
            )}

            {activeTab === 'proyek' && (
              <ProyekView 
                projects={projects}
                onAddProject={handleAddProject}
                onEditProject={handleEditProject}
                onDeleteProject={handleDeleteProject}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressView 
                projects={projects}
                progressList={progressList}
                onAddProgress={handleAddProgress}
              />
            )}

            {activeTab === 'kepatuhan' && (
              <KepatuhanView 
                complianceItems={complianceItems}
              />
            )}

            {activeTab === 'laporan' && (
              <LaporanView 
                projects={projects}
                recapData={MONTHLY_RECAP_DATA}
              />
            )}

            {activeTab === 'notifikasi' && (
              <NotificationView 
                notifications={notifications}
                onMarkAsRead={handleMarkAsRead}
                onMarkAllAsRead={handleMarkAllAsRead}
                onClearNotification={handleClearNotification}
              />
            )}

            {activeTab === 'users' && (
              <UserView 
                users={users}
                onAddUser={handleAddUser}
                onEditUser={handleEditUser}
                onDeleteUser={handleDeleteUser}
              />
            )}

            {activeTab === 'settings' && (
              <PengaturanView />
            )}
          </div>
        </main>
      </div>

    </div>
  );
}
