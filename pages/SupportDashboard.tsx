import React, { useState } from 'react';
import { SupportTicket } from '../types';

interface SupportDashboardProps {
  tickets: SupportTicket[];
  onResolveTicket: (id: string) => void;
}

export const SupportDashboard: React.FC<SupportDashboardProps> = ({ tickets, onResolveTicket }) => {
  const [filter, setFilter] = useState<'All' | 'Open' | 'Resolved'>('All');

  const filteredTickets = tickets.filter(t => filter === 'All' ? true : t.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Support & Helpdesk Console</h2>
        <div className="flex gap-2 bg-white p-1 rounded-lg border border-slate-200">
           {['All', 'Open', 'Resolved'].map(f => (
             <button 
               key={f}
               onClick={() => setFilter(f as any)}
               className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${filter === f ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
             >
               {f}
             </button>
           ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         <div className="col-span-2 space-y-4">
           {filteredTickets.length === 0 ? (
             <div className="p-12 text-center bg-white rounded-xl border border-slate-200 text-slate-500">
               No tickets found matching your filter.
             </div>
           ) : (
             filteredTickets.map(ticket => (
               <div key={ticket.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                 <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                       <span className={`px-2 py-0.5 text-xs font-bold rounded uppercase 
                         ${ticket.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                         {ticket.priority}
                       </span>
                       <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                    </div>
                    <span className="text-xs text-slate-400">{ticket.createdAt}</span>
                 </div>
                 <p className="text-slate-600 text-sm mb-4">{ticket.description}</p>
                 <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                       <span className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                         {ticket.userName.charAt(0)}
                       </span>
                       {ticket.userName}
                       <span className="text-slate-300">|</span>
                       ID: {ticket.userId}
                    </div>
                    {ticket.status !== 'Resolved' ? (
                      <button 
                        onClick={() => onResolveTicket(ticket.id)}
                        className="text-sm font-medium text-green-600 hover:text-green-800 flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Mark Resolved
                      </button>
                    ) : (
                      <span className="text-sm font-medium text-slate-400 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        Resolved
                      </span>
                    )}
                 </div>
               </div>
             ))
           )}
         </div>

         <div className="space-y-6">
            <div className="bg-slate-800 text-white p-6 rounded-xl shadow-lg">
               <h3 className="font-bold mb-4">Diagnostics Quick Actions</h3>
               <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors flex items-center justify-between">
                     <span>Check System Latency</span>
                     <span className="text-green-400 text-xs">Normal</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors flex items-center justify-between">
                     <span>Verify Blockchain Sync</span>
                     <span className="text-green-400 text-xs">Synced</span>
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors">
                     Reset User 2FA
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};