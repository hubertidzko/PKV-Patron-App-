
import React, { useState } from 'react';
import { InsuranceData } from '../types';

interface InsuranceViewProps {
  initialData: InsuranceData | null;
  onSave: (data: InsuranceData) => void;
}

const InsuranceView: React.FC<InsuranceViewProps> = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState<InsuranceData>(initialData || {
    provider: '',
    planName: '',
    deductible: 0,
    hasDental: false,
    hasVisual: false,
    hasInpatient: false,
    premiumMonthly: 0
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? Number(value) : value)
    }));
  };

  return (
    <div className="p-5 space-y-6">
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
        <h3 className="font-bold text-lg text-slate-900 mb-2">Basis-Informationen</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Versicherer</label>
            <input 
              name="provider"
              value={formData.provider}
              onChange={handleChange}
              placeholder="z.B. Allianz, Debeka..."
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Tarifbezeichnung</label>
            <input 
              name="planName"
              value={formData.planName}
              onChange={handleChange}
              placeholder="z.B. Komfort Plus"
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Monatsbeitrag (€)</label>
              <input 
                name="premiumMonthly"
                type="number"
                value={formData.premiumMonthly}
                onChange={handleChange}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">Selbstbehalt (€)</label>
              <input 
                name="deductible"
                type="number"
                value={formData.deductible}
                onChange={handleChange}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <h3 className="font-bold text-lg text-slate-900 mt-8 mb-2">Zusatzleistungen</h3>
        <div className="space-y-3">
          <CheckboxItem 
            label="Zahnärztliche Leistungen" 
            name="hasDental" 
            checked={formData.hasDental} 
            onChange={handleChange} 
          />
          <CheckboxItem 
            label="Sehhilfen (Brillen/Linsen)" 
            name="hasVisual" 
            checked={formData.hasVisual} 
            onChange={handleChange} 
          />
          <CheckboxItem 
            label="Stationäre Wahlleistungen" 
            name="hasInpatient" 
            checked={formData.hasInpatient} 
            onChange={handleChange} 
          />
        </div>

        <button 
          onClick={() => onSave(formData)}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-100 mt-6 active:scale-95 transition-all"
        >
          Änderungen speichern
        </button>
      </div>
    </div>
  );
};

const CheckboxItem = ({ label, name, checked, onChange }: any) => (
  <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <input 
      type="checkbox" 
      name={name}
      checked={checked}
      onChange={onChange}
      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
    />
  </label>
);

export default InsuranceView;
