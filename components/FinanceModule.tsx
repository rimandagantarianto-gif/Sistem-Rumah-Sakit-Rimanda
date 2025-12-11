import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ReceivableData } from '../types';
import { AlertCircle, Calculator, TrendingUp } from 'lucide-react';
import { analyzeFinancialVariance } from '../services/geminiService';

export const FinanceModule: React.FC = () => {
  // --- State for Receivables Logic ---
  const [receivables, setReceivables] = useState<ReceivableData[]>([
    { category: 'Lancar', ageRange: '< 6 Bulan', amount: 500000000, provisionRate: 0 },
    { category: 'Kurang Lancar', ageRange: '6-12 Bulan', amount: 150000000, provisionRate: 0.5 },
    { category: 'Macet', ageRange: '> 12 Bulan', amount: 75000000, provisionRate: 1.0 },
  ]);

  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // --- Mock Data for BLU Reporting ---
  const operationalData = [
    { name: 'Pendapatan Jasa Layanan', value: 1200000000 },
    { name: 'Pendapatan APBN', value: 500000000 },
    { name: 'Beban Pegawai', value: 600000000 },
    { name: 'Beban Barang/Jasa', value: 400000000 },
  ];

  // --- Calculations ---
  const totalReceivables = receivables.reduce((sum, item) => sum + item.amount, 0);
  const totalProvision = receivables.reduce((sum, item) => sum + (item.amount * item.provisionRate), 0);
  const netReceivables = totalReceivables - totalProvision;

  const handleUpdateAmount = (index: number, val: string) => {
    const newAmount = parseFloat(val) || 0;
    const newReceivables = [...receivables];
    newReceivables[index].amount = newAmount;
    setReceivables(newReceivables);
  };

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444'];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const context = `
      Total Piutang: Rp ${totalReceivables.toLocaleString()}
      Penyisihan Piutang Tak Tertagih: Rp ${totalProvision.toLocaleString()}
      Nilai Buku Bersih: Rp ${netReceivables.toLocaleString()}
      Rasio Penyisihan: ${((totalProvision/totalReceivables)*100).toFixed(2)}%
    `;
    const result = await analyzeFinancialVariance(context);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Kepatuhan Keuangan BLU</h2>
        <p className="text-gray-500">Manajemen Aset, Kewajiban, dan Pelaporan Standar Akuntansi BLU</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Receivables Calculator (Compliance Logic) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-2 mb-4">
            <Calculator className="text-blue-600" size={24} />
            <h3 className="text-lg font-semibold text-gray-800">Kalkulator Penyisihan Piutang (PSAK BLU)</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th className="px-4 py-3">Umur Piutang</th>
                  <th className="px-4 py-3">Nilai (Rp)</th>
                  <th className="px-4 py-3 text-center">% Penyisihan</th>
                  <th className="px-4 py-3 text-right">Cadangan Kerugian</th>
                </tr>
              </thead>
              <tbody>
                {receivables.map((item, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{item.ageRange}</td>
                    <td className="px-4 py-3">
                      <input 
                        type="number" 
                        value={item.amount}
                        onChange={(e) => handleUpdateAmount(idx, e.target.value)}
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
                      />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        item.provisionRate === 0 ? 'bg-green-100 text-green-800' :
                        item.provisionRate === 0.5 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {item.provisionRate * 100}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-gray-600">
                      {(item.amount * item.provisionRate).toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100 font-semibold text-gray-900">
                <tr>
                  <td className="px-4 py-3" colSpan={3}>Total Penyisihan Piutang Tak Tertagih</td>
                  <td className="px-4 py-3 text-right">{totalProvision.toLocaleString('id-ID')}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-blue-700" colSpan={3}>Nilai Buku Bersih (Net Book Value)</td>
                  <td className="px-4 py-3 text-right text-blue-700 text-lg">{netReceivables.toLocaleString('id-ID')}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="mt-4">
             <button 
               onClick={handleAnalyze}
               disabled={isAnalyzing}
               className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-50">
                {isAnalyzing ? (
                  <span>Analyzing...</span>
                ) : (
                  <>
                    <TrendingUp size={16} />
                    <span>Analisis Varian dengan AI</span>
                  </>
                )}
             </button>
             {aiAnalysis && (
               <div className="mt-4 p-4 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-900">
                 <h4 className="font-bold mb-2 flex items-center"><span className="mr-2">✨</span> Gemini Insight:</h4>
                 <div className="whitespace-pre-line">{aiAnalysis}</div>
               </div>
             )}
          </div>
        </div>

        {/* Card 2: Laporan Aktivitas Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
           <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="text-orange-500" size={24} />
            <h3 className="text-lg font-semibold text-gray-800">Laporan Aktivitas (Single Step)</h3>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={operationalData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tickFormatter={(value) => `Rp${value/1000000}jt`} />
                <YAxis dataKey="name" type="category" width={150} tick={{fontSize: 12}} />
                <Tooltip formatter={(value) => `Rp ${Number(value).toLocaleString('id-ID')}`} />
                <Legend />
                <Bar dataKey="value" fill="#3B82F6" radius={[0, 4, 4, 0]} name="Nilai (IDR)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 3: Asset Composition */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Komposisi Aset Lancar vs Tetap</h3>
            <div className="flex flex-col md:flex-row items-center justify-around">
               <div className="h-64 w-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Aset Lancar', value: 400 },
                          { name: 'Aset Tetap', value: 300 },
                          { name: 'Aset Lainnya', value: 100 },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {[0,1,2].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
               </div>
               <div className="space-y-4 max-w-lg text-sm text-gray-600">
                 <p>
                   <strong>Pencatatan Aset Tetap:</strong> Menggunakan model biaya historis dikurangi akumulasi penyusutan. Revaluasi aset harus disetujui oleh Dewan Pengawas BLU.
                 </p>
                 <p>
                   <strong>Aset Lancar:</strong> Kas, Bank, dan Piutang dikelola sesuai dengan ambang batas kas minimum (cash buffer) layanan.
                 </p>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};
