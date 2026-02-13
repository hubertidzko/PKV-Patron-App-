
import React, { useState } from 'react';
import { GeminiService } from '../services/geminiService';
import { AnalysisResult } from '../types';
import { Icons } from '../constants';

const ScannerView: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      setImage(reader.result as string);
      setResult(null);
      setError(null);
      
      setIsAnalyzing(true);
      try {
        const analysis = await GeminiService.analyzeDocument(base64);
        setResult(analysis);
      } catch (err) {
        setError("Dokument konnte nicht analysiert werden. Bitte prüfen Sie die Bildqualität.");
      } finally {
        setIsAnalyzing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="p-5 space-y-6">
      {!image ? (
        <div className="h-[400px] bg-white border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <Icons.Camera />
          </div>
          <div>
            <h3 className="font-bold text-lg">Dokument einreichen</h3>
            <p className="text-slate-500 text-sm">Fotografieren Sie Ihre Rechnung oder Ihr Rezept für eine schnelle KI-Vorprüfung.</p>
          </div>
          <label className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 cursor-pointer active:scale-95 transition-all">
            Datei auswählen
            <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
          </label>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white">
            <img src={image} alt="Vorschau" className="w-full h-48 object-cover" />
            <button 
              onClick={reset}
              className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full backdrop-blur-md"
            >
              <Icons.Plus />
            </button>
          </div>

          {isAnalyzing ? (
            <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center space-y-4">
              <div className="flex justify-center">
                <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <p className="font-medium text-slate-700">Analysiere Dokument...</p>
              <p className="text-xs text-slate-400">KI erkennt Beträge und Leistungen</p>
            </div>
          ) : result ? (
            <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Analyse abgeschlossen</h4>
                  <p className="text-xs text-slate-500">Konfidenz: {(result.confidence * 100).toFixed(0)}%</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InfoBox label="Typ" value={result.type} />
                <InfoBox label="Betrag" value={result.amount} />
                <InfoBox label="Datum" value={result.date} />
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Zusammenfassung</p>
                <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>
              </div>

              <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold active:scale-95 transition-all">
                Zur Erstattung einreichen
              </button>
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-center text-sm font-medium">
              {error}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

const InfoBox = ({ label, value }: any) => (
  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
    <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">{label}</p>
    <p className="font-bold text-slate-800 text-sm truncate">{value}</p>
  </div>
);

export default ScannerView;
