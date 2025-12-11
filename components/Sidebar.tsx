import React from 'react';
import { ViewState } from '../types';
import { Activity, DollarSign, FileText, LayoutDashboard, ShieldAlert } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, label: 'Dashboard Utama', icon: LayoutDashboard },
    { view: ViewState.FINANCE, label: 'Keuangan BLU', icon: DollarSign },
    { view: ViewState.CLINICAL, label: 'AI Klinis & RME', icon: Activity },
    { view: ViewState.AUDIT, label: 'Audit Log', icon: FileText },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 shadow-xl z-50">
      <div className="p-6 border-b border-slate-700 flex items-center space-x-3">
        <div className="bg-blue-500 p-2 rounded-lg">
           <ShieldAlert className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">SIMRS Regu-AI</h1>
          <p className="text-xs text-slate-400">BLU Compliance Ver. 1.0</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => onNavigate(item.view)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-3">
          <p className="text-xs text-slate-400 uppercase font-semibold mb-1">Status Sistem</p>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs text-green-400">Online & Secure</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Gemini 2.5 Flash Active</p>
        </div>
      </div>
    </div>
  );
};
