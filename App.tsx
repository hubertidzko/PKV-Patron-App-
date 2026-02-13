
import React, { useState, useEffect } from 'react';
import { User, InsuranceData } from './types';
import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';
import InsuranceView from './views/InsuranceView';
import ChatView from './views/ChatView';
import ScannerView from './views/ScannerView';
import ProfileView from './views/ProfileView';
import Layout from './components/Layout';

type View = 'login' | 'dashboard' | 'insurance' | 'chat' | 'scan' | 'profile' | 'register';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('login');
  const [user, setUser] = useState<User | null>(null);
  const [insurance, setInsurance] = useState<InsuranceData | null>(null);

  useEffect(() => {
    // Load persisted data
    const savedInsurance = localStorage.getItem('pkv_insurance');
    if (savedInsurance) {
      setInsurance(JSON.parse(savedInsurance));
    }
  }, []);

  const handleLogin = (email: string) => {
    setUser({ id: '1', email, firstName: 'Max', lastName: 'Mustermann' });
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  const handleSaveInsurance = (data: InsuranceData) => {
    setInsurance(data);
    localStorage.setItem('pkv_insurance', JSON.stringify(data));
    setCurrentView('dashboard');
  };

  if (currentView === 'login') {
    return <LoginView onLogin={handleLogin} onGoToRegister={() => setCurrentView('register')} />;
  }

  if (currentView === 'register') {
    return (
      <div className="h-screen bg-white p-8 flex flex-col justify-center max-w-md mx-auto">
        <h2 className="text-3xl font-bold mb-6">Registrierung</h2>
        <div className="space-y-4">
          <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl" placeholder="Vorname" />
          <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl" placeholder="Nachname" />
          <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl" placeholder="E-Mail" />
          <input className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl" placeholder="Passwort" type="password" />
          <button 
            onClick={() => handleLogin('new@user.com')}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-blue-200 active:scale-95 transition-transform"
          >
            Konto erstellen
          </button>
          <button onClick={() => setCurrentView('login')} className="w-full text-slate-500 text-sm">Zurück zum Login</button>
        </div>
      </div>
    );
  }

  const getTitle = () => {
    switch(currentView) {
      case 'dashboard': return 'Mein PKV Dashboard';
      case 'insurance': return 'Mein Tarif';
      case 'chat': return 'PKV Assistent';
      case 'scan': return 'Dokumenten-Scanner';
      case 'profile': return 'Mein Profil';
      default: return 'PKV Pro';
    }
  };

  return (
    <Layout 
      title={getTitle()} 
      activeTab={currentView as any} 
      onTabChange={setCurrentView}
    >
      {currentView === 'dashboard' && (
        <DashboardView 
          user={user} 
          insurance={insurance} 
          onNavigate={setCurrentView as any} 
        />
      )}
      {currentView === 'insurance' && (
        <InsuranceView 
          initialData={insurance} 
          onSave={handleSaveInsurance} 
        />
      )}
      {currentView === 'chat' && (
        <ChatView insurance={insurance} />
      )}
      {currentView === 'scan' && (
        <ScannerView />
      )}
      {currentView === 'profile' && (
        <ProfileView user={user} onLogout={handleLogout} />
      )}
    </Layout>
  );
};

export default App;
