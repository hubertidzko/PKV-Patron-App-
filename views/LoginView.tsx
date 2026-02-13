
import React, { useState } from 'react';

interface LoginViewProps {
  onLogin: (email: string) => void;
  onGoToRegister: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onGoToRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) onLogin(email);
  };

  return (
    <div className="h-screen bg-white flex flex-col p-8 justify-center items-center max-w-md mx-auto">
      <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-blue-100">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
      </div>
      
      <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Willkommen</h1>
      <p className="text-slate-500 mb-10 text-center">Melden Sie sich an, um Ihre PKV zu verwalten.</p>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">E-Mail Adresse</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            placeholder="name@beispiel.de"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1 ml-1">Passwort</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            placeholder="••••••••"
            required
          />
        </div>

        <button 
          type="submit"
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-[0.98] mt-4"
        >
          Anmelden
        </button>
      </form>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button onClick={onGoToRegister} className="text-blue-600 font-semibold hover:underline">
          Noch kein Konto? Registrieren
        </button>
        <button className="text-slate-400 text-sm hover:underline">
          Passwort vergessen?
        </button>
      </div>
    </div>
  );
};

export default LoginView;
