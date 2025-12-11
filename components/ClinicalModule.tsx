import React, { useState, useRef, useEffect } from 'react';
import { summarizeClinicalNotes } from '../services/geminiService';
import { PatientMockData } from '../types';
import { Bot, FileText, Search, ShieldCheck, User, AlertTriangle, Database } from 'lucide-react';

export const ClinicalModule: React.FC = () => {
  // Mock State simulating Vertex AI Search retrieval
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<PatientMockData | null>(null);
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock Database representing FHIR R4 Data Source
  const mockPatients: PatientMockData[] = [
    {
      id: 'P-001',
      name: 'Budi Santoso',
      diagnosis: 'Hypertension, T2DM',
      lastVisit: '2023-10-25',
      notes: `
        Patient complains of dizziness and increased thirst. 
        BP: 150/95 mmHg. HR: 88 bpm. 
        Lab results show HbA1c 8.2%. 
        Patient admits to missing Metformin doses last week due to travel.
        Dietary compliance is poor (high carb intake).
        Physical exam: No edema, lungs clear. 
        Plan: Restart Metformin 500mg BID, add Lisinopril 10mg OD. Nutrition consult referral.
      `
    },
    {
      id: 'P-002',
      name: 'Siti Aminah',
      diagnosis: 'Asthma Exacerbation',
      lastVisit: '2023-10-27',
      notes: `
        Subjective: Shortness of breath starting 2 days ago. Wheezing present.
        Objective: O2 Sat 94% on RA. RR 24. Auscultation: Expiratory wheezes bilateral.
        Assessment: Mild asthma exacerbation triggered by dust.
        Plan: Nebulizer Combivent x1 now. Prescribe Salbutamol inhaler PRN. Review inhaler technique.
      `
    }
  ];

  const handleSearch = () => {
    // Simulating Vertex AI Search for Healthcare
    const found = mockPatients.find(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase()));
    setSelectedPatient(found || null);
    setGeneratedSummary('');
  };

  const handleSummarize = async () => {
    if (!selectedPatient) return;
    setLoading(true);
    try {
      const result = await summarizeClinicalNotes(selectedPatient.notes);
      setGeneratedSummary(result);
    } catch (e) {
      setGeneratedSummary("Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <header className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-800">AI Clinical Assistant</h2>
           <p className="text-gray-500 text-sm">Integrasi Vertex AI Search & Gemini (FHIR R4 Compliant)</p>
        </div>
        <div className="bg-red-50 border border-red-200 px-4 py-3 rounded-lg flex items-start gap-3 max-w-lg shadow-sm">
            <ShieldCheck className="text-red-600 shrink-0 mt-1" size={20} />
            <div>
              <p className="text-xs font-bold text-red-800 uppercase mb-1">
                  Compliance & Ethics Notice
              </p>
              <p className="text-xs text-red-700 text-justify leading-relaxed">
                  Output sistem ini hanya untuk <strong>dukungan dokumentasi</strong>. 
                  Sesuai protokol etika AI, hasil <strong>TIDAK BOLEH</strong> digunakan sebagai diagnosis otomatis. 
                  Dokter Penanggung Jawab Pasien (DPJP) wajib memverifikasi semua ringkasan.
              </p>
            </div>
        </div>
      </header>

      {/* Search Section (Simulating Vertex AI Search) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">Cari Data Pasien (Simulasi Vertex AI Search)</label>
            <span className="text-xs text-gray-400 flex items-center gap-1"><Database size={12}/> Connected to FHIR Store</span>
        </div>
        <div className="flex gap-2">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                    type="text"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Masukkan Nama atau MRN (contoh: Budi, P-001)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
            </div>
            <button 
                onClick={handleSearch}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-sm"
            >
                Search
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Patient Record (FHIR View) */}
        <div className={`bg-white p-6 rounded-xl shadow-sm border border-gray-200 transition-all ${!selectedPatient ? 'opacity-50 pointer-events-none' : ''}`}>
             <div className="flex items-center justify-between mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <User size={20} className="text-blue-500" />
                    Data Klinis Pasien
                </h3>
                {selectedPatient && <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-mono font-bold tracking-wide">{selectedPatient.id}</span>}
             </div>
             
             {selectedPatient ? (
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-lg border border-gray-100">
                        <div>
                            <span className="text-gray-500 block text-xs uppercase tracking-wider">Nama Pasien</span>
                            <span className="font-semibold text-gray-900">{selectedPatient.name}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-xs uppercase tracking-wider">Diagnosa Utama</span>
                            <span className="font-semibold text-gray-900">{selectedPatient.diagnosis}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block text-xs uppercase tracking-wider">Kunjungan Terakhir</span>
                            <span className="font-semibold text-gray-900">{selectedPatient.lastVisit}</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <span className="text-gray-500 block text-sm mb-1 font-medium">Catatan Dokter (Unstructured Data)</span>
                        <div className="bg-white p-3 rounded-md border border-gray-200 text-sm text-gray-700 font-mono whitespace-pre-wrap h-56 overflow-y-auto shadow-inner">
                            {selectedPatient.notes}
                        </div>
                    </div>
                </div>
             ) : (
                 <div className="h-64 flex flex-col items-center justify-center text-gray-400">
                     <Search size={48} className="mb-2 opacity-20" />
                     <p>Cari pasien untuk melihat rekam medis</p>
                 </div>
             )}
        </div>

        {/* Right: AI Assistant */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
            <div className="flex items-center justify-between mb-4 border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Bot size={20} className="text-indigo-500" />
                    Gemini Clinical Assistant
                </h3>
                 <span className="text-xs text-indigo-600 flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100 font-medium">
                    GenAI 2.5 Flash
                </span>
            </div>

            <div className="flex-1 bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 p-4 mb-4 overflow-y-auto min-h-[300px]">
                {!generatedSummary && !loading && (
                    <div className="text-center text-gray-400 mt-20">
                        <FileText size={40} className="mx-auto mb-2 opacity-30" />
                        <p className="text-sm px-8">Gunakan AI untuk membuat draft ringkasan SOAP atau "After Visit Summary" dari catatan tidak terstruktur.</p>
                    </div>
                )}
                
                {loading && (
                    <div className="flex flex-col items-center justify-center h-full space-y-3">
                         <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                         <p className="text-indigo-600 text-sm font-medium animate-pulse">Processing clinical context & mitigating bias...</p>
                    </div>
                )}

                {generatedSummary && !loading && (
                    <div className="prose prose-sm max-w-none text-gray-800 animate-fade-in">
                        <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2">
                                <h4 className="text-indigo-800 font-bold m-0">AI Generated Summary</h4>
                                <span className="text-[10px] uppercase tracking-wider text-gray-400">Draft Only</span>
                            </div>
                            <p className="whitespace-pre-line leading-relaxed text-sm font-medium text-gray-700">{generatedSummary}</p>
                            
                        </div>
                    </div>
                )}
            </div>

            <div className="flex gap-3">
                <button 
                    onClick={handleSummarize}
                    disabled={!selectedPatient || loading}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors flex justify-center items-center gap-2 shadow-lg shadow-indigo-200"
                >
                    <FileText size={18} />
                    Generate SOAP Summary
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};