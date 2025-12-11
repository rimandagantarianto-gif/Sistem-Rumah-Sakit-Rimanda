import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { FinanceModule } from './components/FinanceModule';
import { ClinicalModule } from './components/ClinicalModule';
import { AuditLog } from './components/AuditLog';
import { ViewState } from './types';
import { LayoutDashboard } from 'lucide-react';

const DashboardHome = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg">
      <h3 className="text-lg font-semibold opacity-90">Total Pendapatan BLU</h3>
      <p className="text-3xl font-bold mt-2">Rp 12.5 M</p>
      <p className="text-sm opacity-75 mt-4">↑ 12% dari bulan lalu</p>
    </div>
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-700">Pasien Rawat Jalan</h3>
      <p className="text-3xl font-bold text-gray-900 mt-2">1,240</p>
      <p className="text-sm text-green-600 mt-4 flex items-center gap-1">
        <span>+45 hari ini</span>
      </p>
    </div>
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-700">Bed Occupancy Rate (BOR)</h3>
      <p className="text-3xl font-bold text-gray-900 mt-2">78.5%</p>
      <p className="text-sm text-gray-500 mt-4">Target BLU: > 75%</p>
    </div>

    <div className="col-span-1 md:col-span-3 bg-white border border-gray-200 rounded-xl p-8 text-center mt-6">
      <LayoutDashboard size={48} className="mx-auto text-gray-300 mb-4" />
      <h2 className="text-xl font-bold text-gray-800">Selamat Datang di SIMRS Regu-AI</h2>
      <p className="text-gray-500 max-w-2xl mx-auto mt-2">
        Sistem Informasi Manajemen Rumah Sakit terintegrasi untuk kepatuhan keuangan Badan Layanan Umum (BLU)
        dan dukungan keputusan klinis berbasis Artificial Intelligence.
      </p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.FINANCE:
        return <FinanceModule />;
      case ViewState.CLINICAL:
        return <ClinicalModule />;
      case ViewState.AUDIT:
        return <AuditLog />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
