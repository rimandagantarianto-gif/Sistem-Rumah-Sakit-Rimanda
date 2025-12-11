import React from 'react';
import { AuditLogEntry } from '../types';
import { Clock } from 'lucide-react';

export const AuditLog: React.FC = () => {
  // Mock Audit Data
  const logs: AuditLogEntry[] = [
    { id: '1', timestamp: '2023-10-27 14:30:22', user: 'Finance_Admin_01', action: 'Update Asset Valuation', module: 'FINANCE', details: 'Updated land asset value +5%' },
    { id: '2', timestamp: '2023-10-27 14:15:10', user: 'Dr. Sutomo', action: 'Query Patient Data', module: 'CLINICAL', details: 'Viewed MRN P-001 details' },
    { id: '3', timestamp: '2023-10-27 13:45:00', user: 'System', action: 'Auto-Backup', module: 'SYSTEM', details: 'Daily database backup completed' },
    { id: '4', timestamp: '2023-10-27 11:20:05', user: 'Nurse_Ratna', action: 'Generate Summary', module: 'CLINICAL', details: 'AI Summary generated for P-002' },
  ];

  return (
    <div className="animate-fade-in">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Audit Trails & System Logs</h2>
        <p className="text-gray-500">Rekam jejak aktivitas untuk akuntabilitas BLU</p>
      </header>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-700 font-semibold uppercase text-xs border-b">
                    <tr>
                        <th className="px-6 py-4">Timestamp</th>
                        <th className="px-6 py-4">User</th>
                        <th className="px-6 py-4">Module</th>
                        <th className="px-6 py-4">Action</th>
                        <th className="px-6 py-4">Details</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {logs.map((log) => (
                        <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 text-gray-500 whitespace-nowrap flex items-center gap-2">
                                <Clock size={14} /> {log.timestamp}
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900">{log.user}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    log.module === 'FINANCE' ? 'bg-green-100 text-green-700' :
                                    log.module === 'CLINICAL' ? 'bg-blue-100 text-blue-700' :
                                    'bg-gray-100 text-gray-700'
                                }`}>
                                    {log.module}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-gray-800">{log.action}</td>
                            <td className="px-6 py-4 text-gray-500">{log.details}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
