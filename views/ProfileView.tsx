
import React from 'react';
import { User } from '../types';

interface ProfileViewProps {
  user: User | null;
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout }) => {
  return (
    <div className="p-5 space-y-6">
      <div className="flex flex-col items-center py-6">
        <div className="w-24 h-24 bg-slate-200 rounded-full mb-4 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
          <img src={`https://picsum.photos/seed/${user?.id}/200`} alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">{user?.firstName} {user?.lastName}</h2>
        <p className="text-slate-500 text-sm">{user?.email}</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 divide-y divide-slate-50 shadow-sm overflow-hidden">
        <ProfileMenuItem label="Persönliche Daten" icon="👤" />
        <ProfileMenuItem label="Zahlungsmethoden" icon="💳" />
        <ProfileMenuItem label="Sicherheit & Passwort" icon="🔒" />
        <ProfileMenuItem label="Benachrichtigungen" icon="🔔" />
        <ProfileMenuItem label="Dokumenten-Archiv" icon="📁" />
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 divide-y divide-slate-50 shadow-sm overflow-hidden mt-6">
        <ProfileMenuItem label="Hilfe & Support" icon="❓" />
        <ProfileMenuItem label="Rechtliches & Datenschutz" icon="📜" />
      </div>

      <button 
        onClick={onLogout}
        className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold mt-6 active:scale-95 transition-all"
      >
        Abmelden
      </button>

      <p className="text-center text-slate-300 text-[10px] mt-4">Version 1.0.4 (Build 42)</p>
    </div>
  );
};

const ProfileMenuItem = ({ label, icon }: any) => (
  <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <span className="font-semibold text-slate-700 text-sm">{label}</span>
    </div>
    <span className="text-slate-300">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    </span>
  </button>
);

export default ProfileView;
