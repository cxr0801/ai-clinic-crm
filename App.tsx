import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Reservation } from './components/Reservation';
import { PatientRecord } from './components/PatientRecord';
import { MedicationManagement } from './components/MedicationManagement';
import { LoginPage } from './components/LoginPage';
import { View } from './types';
import { Bell, Search, LogOut } from 'lucide-react';
import { AuthProvider, useAuth } from './src/context/AuthContext';

// Main app content (shown when authenticated)
const AppContent: React.FC = () => {
  const [currentView, setView] = useState<View>(View.DASHBOARD);
  const { user, signOut } = useAuth();

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.RESERVATIONS:
        return <Reservation />;
      case View.MEDICATIONS:
        return <MedicationManagement />;
      case View.PATIENTS:
        return <PatientRecord />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-400">
            <div className="text-6xl mb-4">🚧</div>
            <h2 className="text-xl font-bold">功能開發中</h2>
            <p>即將推出...</p>
          </div>
        );
    }
  };

  const getBreadcrumb = () => {
    switch (currentView) {
      case View.DASHBOARD: return '儀表板';
      case View.RESERVATIONS: return '預約管理';
      case View.PATIENTS: return '患者管理 / 詳情';
      case View.MEDICATIONS: return '藥品管理';
      case View.FINANCE: return '財務報表';
      case View.SETTINGS: return '系統設置';
      default: return '';
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  // Get user display info
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || '用戶';
  const userAvatar = user?.user_metadata?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=6366f1&color=fff`;
  const userRole = '診所人員';

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar currentView={currentView} setView={setView} />

      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 px-8 py-4 flex items-center justify-between border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800 tracking-tight">{getBreadcrumb()}</h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="搜尋患者、預約或藥品..."
                className="pl-10 pr-4 py-2 rounded-full bg-gray-100 border-none text-sm text-gray-700 w-64 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>

            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-gray-800">{userName}</div>
                <div className="text-xs text-gray-500">{userRole}</div>
              </div>
              <img
                src={userAvatar}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
              />
              <button
                onClick={handleSignOut}
                className="p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-full transition"
                title="登出"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

// Loading spinner component
const LoadingSpinner: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-white/60">載入中...</p>
    </div>
  </div>
);

// Auth wrapper component
const AuthWrapper: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <LoginPage />;
  }

  return <AppContent />;
};

// Root App component with AuthProvider
const App: React.FC = () => {
  return (
    <AuthProvider>
      <AuthWrapper />
    </AuthProvider>
  );
};

export default App;