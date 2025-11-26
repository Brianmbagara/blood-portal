
import React, { useState } from 'react';
import { DonationRecord, Facility, SystemLog } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { generateAuditReport } from '../services/geminiService';

interface AdminDashboardProps {
  records: DonationRecord[];
  facilities: Facility[];
  logs?: SystemLog[]; // New prop for logs
  onCreateFacility: (facility: Facility) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ records, facilities, logs = [], onCreateFacility }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'facilities' | 'logs'>('overview');
  const [auditResult, setAuditResult] = useState<string>('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [logFilter, setLogFilter] = useState<string>('ALL');
  
  // Facility Creation State
  const [newFacility, setNewFacility] = useState({ name: '', location: '', email: '' });
  const [generatedCreds, setGeneratedCreds] = useState<{id: string, password: string} | null>(null);

  // Process data for charts
  const donationByType = [
    { name: 'Whole Blood', count: records.filter(r => r.type === 'Whole Blood').length },
    { name: 'Platelets', count: records.filter(r => r.type === 'Platelets').length },
    { name: 'Plasma', count: records.filter(r => r.type === 'Plasma').length },
  ];

  const recentActivity = records.slice(-7).map((r, i) => ({
    index: i,
    date: r.date,
    value: 1 // Simple count for visualization
  }));

  const handleAudit = async () => {
    setIsAuditing(true);
    const report = await generateAuditReport(records, facilities);
    setAuditResult(report);
    setIsAuditing(false);
  };

  const handleCreateFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFacility.name || !newFacility.location) return;

    const facilityId = `f-${Date.now()}`;
    const facility: Facility = {
      id: facilityId,
      name: newFacility.name,
      location: newFacility.location,
      isVerified: true, // Admin created means verified
      status: 'Active',
      licenseExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]
    };

    onCreateFacility(facility);
    // Simulate credential generation
    setGeneratedCreds({
      id: facilityId,
      password: Math.random().toString(36).slice(-8).toUpperCase()
    });
    setNewFacility({ name: '', location: '', email: '' });
  };

  const filteredLogs = logFilter === 'ALL' ? logs : logs.filter(l => l.actionType === logFilter);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Admin Control Panel</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            Overview & Audit
          </button>
          <button 
            onClick={() => setActiveTab('facilities')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'facilities' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            Facility Management
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'logs' ? 'bg-slate-800 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            System Logs
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-8 animate-fade-in">
          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-700 mb-4">Donation Types Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={donationByType}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#dc2626" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-700 mb-4">Recent System Activity</h3>
               <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={recentActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* AI Audit Section */}
          <div className="bg-slate-900 text-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  AI Anomaly Detection & Audit
                </h3>
                <p className="text-slate-400 text-sm mt-1">Powered by Google Gemini Models</p>
              </div>
              <button 
                onClick={handleAudit}
                disabled={isAuditing}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {isAuditing ? 'Analyzing...' : 'Run Audit Scan'}
                {!isAuditing && <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>}
              </button>
            </div>
            <div className="p-6 bg-slate-800 min-h-[150px]">
              {auditResult ? (
                <div className="prose prose-invert max-w-none">
                   <pre className="whitespace-pre-wrap font-sans text-slate-300">{auditResult}</pre>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500 italic">
                  Click 'Run Audit Scan' to analyze real-time system data for fraud or shortage risks.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'facilities' && (
        <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
          {/* Create Facility Form */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Register New Facility</h3>
              <form onSubmit={handleCreateFacility} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Facility Name</label>
                  <input 
                    type="text" 
                    required
                    value={newFacility.name}
                    onChange={e => setNewFacility({...newFacility, name: e.target.value})}
                    className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Location / Region</label>
                  <input 
                    type="text" 
                    required
                    value={newFacility.location}
                    onChange={e => setNewFacility({...newFacility, location: e.target.value})}
                    className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Official Email</label>
                  <input 
                    type="email" 
                    required
                    value={newFacility.email}
                    onChange={e => setNewFacility({...newFacility, email: e.target.value})}
                    className="mt-1 w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 font-medium text-sm transition-colors"
                >
                  Create & Generate Credentials
                </button>
              </form>
            </div>

            {generatedCreds && (
              <div className="bg-green-50 border border-green-200 p-4 rounded-xl">
                <h4 className="font-bold text-green-800 mb-2">Facility Created Successfully</h4>
                <div className="text-sm text-green-700 space-y-1">
                  <p><strong>System ID:</strong> {generatedCreds.id}</p>
                  <p><strong>Temporary Password:</strong> <span className="font-mono bg-green-100 px-1 rounded">{generatedCreds.password}</span></p>
                </div>
                <p className="text-xs text-green-600 mt-2">Please share these credentials securely with the facility administrator.</p>
                <button onClick={() => setGeneratedCreds(null)} className="mt-3 text-xs text-green-800 underline">Dismiss</button>
              </div>
            )}
          </div>

          {/* Facilities List */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Registered Facilities & Status</h3>
              <span className="text-xs text-slate-500">Total: {facilities.length}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">License Expiry</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {facilities.map((f) => (
                    <tr key={f.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{f.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{f.location}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${f.status === 'Active' ? 'bg-green-100 text-green-800' : 
                              f.status === 'Suspended' ? 'bg-red-100 text-red-800' : 
                              'bg-amber-100 text-amber-800'}`}>
                            {f.status}
                          </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{f.licenseExpiry || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'logs' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in">
           <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-bold text-slate-800">System Logs</h3>
                <p className="text-sm text-slate-500">Real-time audit trail of all user actions</p>
              </div>
              <div className="flex gap-2">
                 <select 
                   value={logFilter}
                   onChange={(e) => setLogFilter(e.target.value)}
                   className="border border-slate-300 rounded-md text-sm px-3 py-1.5 focus:ring-slate-500 focus:border-slate-500"
                 >
                   <option value="ALL">All Actions</option>
                   <option value="AUTH">Authentication</option>
                   <option value="CREATE">Creations</option>
                   <option value="UPDATE">Updates</option>
                   <option value="DELETE">Deletions</option>
                   <option value="VERIFY">Verifications</option>
                   <option value="DISPUTE">Disputes</option>
                   <option value="ALERT">Security Alerts</option>
                 </select>
              </div>
           </div>
           
           <div className="overflow-x-auto">
             <table className="min-w-full divide-y divide-slate-200 text-sm">
               <thead className="bg-slate-50">
                 <tr>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Timestamp</th>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Actor</th>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Action</th>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Target</th>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Details</th>
                   <th className="px-6 py-3 text-left font-medium text-slate-500 uppercase">Status</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-200">
                 {filteredLogs.length === 0 ? (
                   <tr>
                     <td colSpan={6} className="px-6 py-12 text-center text-slate-500">No logs found for this filter.</td>
                   </tr>
                 ) : (
                   filteredLogs.map(log => (
                     <tr key={log.id} className="hover:bg-slate-50">
                       <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-mono text-xs">{log.timestamp}</td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <div className="font-medium text-slate-900">{log.actorName}</div>
                         <div className="text-xs text-slate-400">ID: {log.actorId}</div>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`px-2 py-1 text-xs font-bold rounded ${
                           log.actionType === 'ALERT' ? 'bg-red-100 text-red-800' :
                           log.actionType === 'DISPUTE' ? 'bg-amber-100 text-amber-800' :
                           log.actionType === 'VERIFY' ? 'bg-green-100 text-green-800' :
                           'bg-blue-50 text-blue-800'
                         }`}>
                           {log.actionType}
                         </span>
                       </td>
                       <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-mono text-xs">{log.targetEntity}</td>
                       <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={log.details}>{log.details}</td>
                       <td className="px-6 py-4 whitespace-nowrap">
                          {log.status === 'SUCCESS' ? (
                            <span className="text-green-600 flex items-center gap-1">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              Success
                            </span>
                          ) : log.status === 'WARNING' ? (
                            <span className="text-amber-600 flex items-center gap-1">
                               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                               Warning
                            </span>
                          ) : (
                            <span className="text-red-600">Failure</span>
                          )}
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>
      )}
    </div>
  );
};
