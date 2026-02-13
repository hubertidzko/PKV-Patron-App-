
import { GoogleGenAI, Type } from "@google/genai";
import { InsuranceData } from "../types";

const MODEL_NAME = 'gemini-3-pro-preview';

export class GeminiService {
  private static ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  static async chat(message: string, insuranceData: InsuranceData | null) {
    const insuranceContext = insuranceData 
      ? `Der Nutzer hat folgende Versicherung: ${insuranceData.provider}, Tarif: ${insuranceData.planName}. 
         Selbstbehalt: ${insuranceData.deductible}€. 
         Leistungen: Zahnärztlich (${insuranceData.hasDental ? 'Ja' : 'Nein'}), Sehhilfen (${insuranceData.hasVisual ? 'Ja' : 'Nein'}), Stationär (${insuranceData.hasInpatient ? 'Ja' : 'Nein'}).`
      : "Der Nutzer hat noch keine Versicherungsdaten hinterlegt.";

    const systemInstruction = `Du bist ein hochqualifizierter KI-Assistent für eine private Krankenversicherung (PKV). 
    Beantworte Fragen zu Leistungen, Erstattungen und Tarifen präzise und freundlich. 
    Nutze den folgenden Kontext des Benutzers: ${insuranceContext}. 
    Falls eine Frage nicht klar beantwortet werden kann, verweise auf den Kundenservice.
    Antworte ausschließlich auf Deutsch.`;

    try {
      const response = await this.ai.models.generateContent({
        model: MODEL_NAME,
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
      return response.text || "Entschuldigung, ich konnte darauf keine Antwort generieren.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      return "Ein technischer Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.";
    }
  }

  static async analyzeDocument(base64Image: string) {
    const prompt = "Analysiere dieses Dokument (Rechnung, Rezept oder Heil- und Kostenplan). Extrahiere den Typ des Dokuments, den Gesamtbetrag (falls vorhanden), das Datum und eine kurze Zusammenfassung der Leistungen.";
    
    try {
      const response = await this.ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            { inlineData: { mimeType: "image/jpeg", data: base64Image } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING, description: "Typ des Dokuments (Rechnung, Rezept, etc.)" },
              amount: { type: Type.STRING, description: "Gesamtbetrag mit Währung" },
              date: { type: Type.STRING, description: "Datum des Dokuments" },
              summary: { type: Type.STRING, description: "Kurze Zusammenfassung der Leistungen" },
              confidence: { type: Type.NUMBER, description: "Konfidenzwert zwischen 0 und 1" }
            },
            required: ["type", "amount", "date", "summary"]
          }
        }
      });
      
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      throw error;
    }
  }
}
