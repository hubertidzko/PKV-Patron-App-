
import React from 'react';
import { User, InsuranceData } from '../types';
import { Icons } from '../constants';

interface DashboardViewProps {
  user: User | null;
  insurance: InsuranceData | null;
  onNavigate: (view: any) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ user, insurance, onNavigate }) => {
  return (
    <div className="p-5 space-y-6">
      {/* Welcome Section */}
      <section>
        <h2 className="text-2xl font-bold text-slate-900">Hallo {user?.firstName},</h2>
        <p className="text-slate-500">Ihre Versicherungs-Übersicht für heute.</p>
      </section>

      {/* Insurance Summary Card */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-6 text-white shadow-xl shadow-blue-200">
        {insurance ? (
          <>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-blue-100 text-sm font-medium">Aktueller Tarif</p>
                <h3 className="text-2xl font-bold">{insurance.planName}</h3>
              </div>
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <Icons.Insurance />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                <p className="text-blue-100 text-[10px] uppercase font-bold tracking-wider">Monatsbeitrag</p>
                <p className="text-xl font-bold">{insurance.premiumMonthly} €</p>
              </div>
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                <p className="text-blue-100 text-[10px] uppercase font-bold tracking-wider">Selbstbehalt</p>
                <p className="text-xl font-bold">{insurance.deductible} €</p>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-4">
            <p className="mb-4 font-medium opacity-90">Keine Versicherungsdaten hinterlegt.</p>
            <button 
              onClick={() => onNavigate('insurance')}
              className="bg-white text-blue-600 px-6 py-2 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-all"
            >
              Tarifdaten erfassen
            </button>
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
        <QuickAction 
          label="Dokument scannen" 
          icon={<Icons.Scan />} 
          color="bg-purple-100 text-purple-600"
          onClick={() => onNavigate('scan')}
        />
        <QuickAction 
          label="Assistent fragen" 
          icon={<Icons.Chat />} 
          color="bg-emerald-100 text-emerald-600"
          onClick={() => onNavigate('chat')}
        />
      </section>

      {/* Stats/Status */}
      <section className="space-y-4">
        <h4 className="font-bold text-slate-800 ml-1">Letzte Aktivitäten</h4>
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
          <ActivityItem 
            title="Rechnungskatalog aktualisiert" 
            time="Vor 2 Stunden" 
            status="Abgeschlossen"
          />
          <ActivityItem 
            title="Scan: Arztbesuch Dr. Weber" 
            time="Gestern" 
            status="In Prüfung"
          />
          <ActivityItem 
            title="Chat-Anfrage: Zahnreinigung" 
            time="12. Feb" 
            status="Beantwortet"
          />
        </div>
      </section>
    </div>
  );
};

const QuickAction = ({ label, icon, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className="bg-white p-5 rounded-3xl border border-slate-100 flex flex-col gap-3 shadow-sm hover:shadow-md transition-all active:scale-95 text-left"
  >
    <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center`}>
      {icon}
    </div>
    <span className="font-bold text-slate-800 text-sm leading-tight">{label}</span>
  </button>
);

const ActivityItem = ({ title, time, status }: any) => (
  <div className="p-4 flex justify-between items-center">
    <div>
      <p className="font-semibold text-sm text-slate-800">{title}</p>
      <p className="text-xs text-slate-400">{time}</p>
    </div>
    <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-wide ${
      status === 'Abgeschlossen' ? 'bg-green-50 text-green-600' : 
      status === 'In Prüfung' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
    }`}>
      {status}
    </span>
  </div>
);

export default DashboardView;
