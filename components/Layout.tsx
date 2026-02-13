
import React from 'react';
import { Icons } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  activeTab: 'dashboard' | 'insurance' | 'chat' | 'scan' | 'profile';
  onTabChange: (tab: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, activeTab, onTabChange }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="bg-slate-900 text-white p-4 flex justify-between items-center shrink-0">
        <h1 className="text-xl font-bold">{title}</h1>
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs">
          JD
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 custom-scrollbar pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center p-3 safe-bottom z-50">
        <NavButton 
          active={activeTab === 'dashboard'} 
          onClick={() => onTabChange('dashboard')} 
          label="Home" 
          icon={<Icons.Dashboard />} 
        />
        <NavButton 
          active={activeTab === 'insurance'} 
          onClick={() => onTabChange('insurance')} 
          label="Tarif" 
          icon={<Icons.Insurance />} 
        />
        <NavButton 
          active={activeTab === 'scan'} 
          onClick={() => onTabChange('scan')} 
          label="Scan" 
          icon={<Icons.Scan />} 
        />
        <NavButton 
          active={activeTab === 'chat'} 
          onClick={() => onTabChange('chat')} 
          label="Assistent" 
          icon={<Icons.Chat />} 
        />
        <NavButton 
          active={activeTab === 'profile'} 
          onClick={() => onTabChange('profile')} 
          label="Profil" 
          icon={<Icons.Profile />} 
        />
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}
  >
    <span className="h-6 w-6">{icon}</span>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default Layout;
