
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  ClipboardCheck, 
  CreditCard, 
  Bell, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  FileText,
  ShieldCheck,
  Database,
  Code
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import SchoolAdmin from './components/SchoolAdmin';
import AcademicManagement from './components/AcademicManagement';
import FinanceModule from './components/FinanceModule';
import SystemDesign from './components/SystemDesign';
import { UserRole, User } from './types';
import { ToastProvider } from './contexts/ToastContext';

const AppContent: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Mock current user
  const [currentUser] = useState<User>({
    id: '1',
    email: 'admin@school.com',
    name: 'Sarah Johnson',
    role: UserRole.SCHOOL_ADMIN,
    school_id: 'school-uuid-123'
  });

  const menuItems = useMemo(() => [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'academics', label: 'Academics', icon: BookOpen },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'exams', label: 'Exam Center', icon: GraduationCap },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'finance', label: 'Finance', icon: CreditCard },
    { id: 'system-design', label: 'System Spec', icon: Database, color: 'text-indigo-600' },
  ], []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={currentUser} />;
      case 'academics':
        return <AcademicManagement />;
      case 'users':
        return <SchoolAdmin />;
      case 'finance':
        return <FinanceModule />;
      case 'system-design':
        return <SystemDesign />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            Module "{activeTab}" is under active development.
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'justify-center'}`}>
            <div className="bg-indigo-600 p-2 rounded-lg shrink-0">
              <ShieldCheck className="text-white w-6 h-6" />
            </div>
            {isSidebarOpen && <span className="font-bold text-xl text-gray-800 tracking-tight">EduNexus</span>}
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1 hover:bg-gray-100 rounded md:block hidden"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${item.color || ''}`} />
              {isSidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.name}`} 
              alt="Avatar" 
              className="w-10 h-10 rounded-full border border-gray-200"
            />
            {isSidebarOpen && (
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold truncate">{currentUser.name}</p>
                <p className="text-xs text-gray-500 truncate">{currentUser.role.replace('_', ' ')}</p>
              </div>
            )}
            <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-gray-800 capitalize">
            {activeTab.replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-6">
            <div className="relative">
              <Bell className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-sm font-medium text-gray-600">
              Session: 2023/2024 (Odd)
            </div>
          </div>
        </header>

        {/* Dynamic Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
};

export default App;
