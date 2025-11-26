import React, { useState } from 'react';
import { Campaign, DonationRecord } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SponsorDashboardProps {
  campaigns: Campaign[];
  records: DonationRecord[];
  onAddCampaign: (campaign: Omit<Campaign, 'id' | 'status' | 'impact'>) => void;
}

export const SponsorDashboard: React.FC<SponsorDashboardProps> = ({ campaigns, records, onAddCampaign }) => {
  const [showForm, setShowForm] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: '', budget: 0, startDate: '', endDate: '' });

  // Anonymized Analytics Mock
  const totalImpact = campaigns.reduce((acc, curr) => acc + curr.impact, 0);
  const totalDonations = records.length; // In real app, filter by campaign dates/locations

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onAddCampaign({
      sponsorId: 'spon1', // Mock ID
      name: newCampaign.name,
      budget: Number(newCampaign.budget),
      startDate: newCampaign.startDate,
      endDate: newCampaign.endDate
    });
    setShowForm(false);
    setNewCampaign({ name: '', budget: 0, startDate: '', endDate: '' });
  };

  const impactData = campaigns.map(c => ({ name: c.name, impact: c.impact }));

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <p className="text-blue-100 text-sm font-medium uppercase">Total Impact</p>
          <p className="text-3xl font-bold mt-2">{totalImpact} <span className="text-lg font-normal">Lives Saved</span></p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
           <p className="text-slate-500 text-sm font-medium uppercase">Active Campaigns</p>
           <p className="text-3xl font-bold text-slate-800 mt-2">{campaigns.filter(c => c.status === 'Active').length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
           <p className="text-slate-500 text-sm font-medium uppercase">Budget Utilized</p>
           <p className="text-3xl font-bold text-slate-800 mt-2">KSh {campaigns.reduce((acc, c) => acc + (c.budget * 0.4), 0).toLocaleString()}</p>
           <p className="text-xs text-slate-400 mt-1">Est. 40% of total allocation</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Campaign List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">Your Campaigns</h2>
            <button 
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
            >
              {showForm ? 'Cancel' : '+ New Campaign'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg animate-fade-in">
              <h3 className="font-bold text-slate-800 mb-4">Launch New Donation Drive</h3>
              <form onSubmit={handleCreate} className="grid md:grid-cols-2 gap-4">
                <input 
                  placeholder="Campaign Name" 
                  required
                  value={newCampaign.name}
                  onChange={e => setNewCampaign({...newCampaign, name: e.target.value})}
                  className="border border-slate-300 rounded px-3 py-2"
                />
                <input 
                  placeholder="Budget (KSh)" 
                  type="number"
                  required
                  value={newCampaign.budget}
                  onChange={e => setNewCampaign({...newCampaign, budget: Number(e.target.value)})}
                  className="border border-slate-300 rounded px-3 py-2"
                />
                <input 
                  type="date"
                  required
                  value={newCampaign.startDate}
                  onChange={e => setNewCampaign({...newCampaign, startDate: e.target.value})}
                  className="border border-slate-300 rounded px-3 py-2"
                />
                <input 
                  type="date"
                  required
                  value={newCampaign.endDate}
                  onChange={e => setNewCampaign({...newCampaign, endDate: e.target.value})}
                  className="border border-slate-300 rounded px-3 py-2"
                />
                <div className="md:col-span-2">
                   <button type="submit" className="w-full bg-slate-800 text-white py-2 rounded font-medium">Launch Campaign</button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                   <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Name</th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Dates</th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
                   <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Impact</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {campaigns.map(c => (
                  <tr key={c.id}>
                    <td className="px-6 py-4 font-medium text-slate-900">{c.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{c.startDate} to {c.endDate}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full font-medium ${c.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-800'}`}>{c.status}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 font-bold">{c.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Analytics */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
           <h3 className="font-bold text-slate-800 mb-4">Impact Analysis</h3>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={impactData}>
                 <CartesianGrid strokeDasharray="3 3" />
                 <XAxis dataKey="name" hide />
                 <YAxis />
                 <Tooltip />
                 <Bar dataKey="impact" fill="#3b82f6" radius={[4, 4, 0, 0]} />
               </BarChart>
             </ResponsiveContainer>
           </div>
           <p className="text-xs text-slate-400 mt-4 text-center">
             Data is anonymized. No personal donor information is accessible to sponsors.
           </p>
        </div>
      </div>
    </div>
  );
};