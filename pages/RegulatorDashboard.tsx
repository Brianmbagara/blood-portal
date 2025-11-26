import React, { useState } from 'react';
import { Facility, RegulatoryLog } from '../types';

interface RegulatorDashboardProps {
  facilities: Facility[];
  logs: RegulatoryLog[];
  onUpdateFacilityStatus: (id: string, status: Facility['status']) => void;
}

export const RegulatorDashboard: React.FC<RegulatorDashboardProps> = ({ facilities, logs, onUpdateFacilityStatus }) => {
  const [view, setView] = useState<'overview' | 'facilities' | 'investigations'>('overview');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Regulatory Authority Portal</h2>
          <p className="text-slate-400 text-sm">National Blood Safety Oversight • Restricted Access</p>
        </div>
        <div className="flex gap-2">
           <span className="bg-slate-800 border border-slate-700 px-3 py-1 rounded text-xs font-mono text-green-400">SECURE_CONNECTION: ACTIVE</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          {['Overview', 'Facilities', 'Investigations'].map((tab) => (
            <button
              key={tab}
              onClick={() => setView(tab.toLowerCase() as any)}
              className={`${
                view === tab.toLowerCase()
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {view === 'overview' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Mock Heatmap Card */}
          <div className="col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">National Compliance Heatmap</h3>
            <div className="h-64 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
               <div className="text-center">
                 <svg className="w-16 h-16 text-slate-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                 <p className="text-slate-500">Map Visualization Placeholder</p>
                 <p className="text-xs text-slate-400">Showing regional compliance indices</p>
               </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Risk Index</h3>
            <div className="space-y-4">
               <div className="flex justify-between items-center">
                 <span className="text-sm text-slate-600">National Compliance Score</span>
                 <span className="text-green-600 font-bold">94%</span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-2">
                 <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
               </div>
               
               <div className="flex justify-between items-center mt-4">
                 <span className="text-sm text-slate-600">Open Anomalies</span>
                 <span className="text-amber-600 font-bold">3</span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-2">
                 <div className="bg-amber-500 h-2 rounded-full" style={{ width: '15%' }}></div>
               </div>

               <div className="mt-6 p-3 bg-red-50 border border-red-100 rounded text-xs text-red-800">
                 <strong>Alert:</strong> Unusual volume of plasma disposal reported in Coast Region.
               </div>
            </div>
          </div>
        </div>
      )}

      {view === 'facilities' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden animate-fade-in">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Facility</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">License Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Expiry</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {facilities.map((f) => (
                <tr key={f.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-slate-900">{f.name}</div>
                    <div className="text-sm text-slate-500">{f.location}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${f.status === 'Active' ? 'bg-green-100 text-green-800' : 
                        f.status === 'Suspended' ? 'bg-red-100 text-red-800' : 
                        f.status === 'Revoked' ? 'bg-slate-100 text-slate-800' :
                        'bg-amber-100 text-amber-800'}`}>
                      {f.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{f.licenseExpiry || 'N/A'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {f.status === 'Active' && (
                      <button 
                        onClick={() => onUpdateFacilityStatus(f.id, 'Suspended')}
                        className="text-red-600 hover:text-red-900 bg-red-50 px-3 py-1 rounded"
                      >
                        Freeze Operations
                      </button>
                    )}
                    {f.status === 'Suspended' && (
                       <button 
                         onClick={() => onUpdateFacilityStatus(f.id, 'Active')}
                         className="text-green-600 hover:text-green-900 bg-green-50 px-3 py-1 rounded"
                       >
                         Re-instate
                       </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'investigations' && (
        <div className="space-y-4 animate-fade-in">
          <h3 className="font-bold text-slate-800">Immutable Audit Logs</h3>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            {logs.length === 0 ? (
               <div className="p-8 text-center text-slate-500">No regulatory actions recorded recently.</div>
            ) : (
              <ul className="divide-y divide-slate-200">
                {logs.map((log) => (
                  <li key={log.id} className="p-4 hover:bg-slate-50">
                    <div className="flex justify-between">
                       <div>
                         <span className="font-medium text-slate-900">{log.action}</span>
                         <span className="mx-2 text-slate-400">•</span>
                         <span className="text-slate-600">{log.details}</span>
                       </div>
                       <span className="text-sm text-slate-400 font-mono">{log.timestamp}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Regulator ID: {log.regulatorId}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
};