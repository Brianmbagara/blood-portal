
import React, { useState, useEffect } from 'react';
import { User, DonationRecord, RecordStatus, DonorProfile } from '../types';
import { createSupportChat } from '../services/geminiService';
import { GenerateContentResponse } from '@google/genai';

interface DonorDashboardProps {
  user: User;
  records: DonationRecord[];
  onDispute: (recordId: string) => void;
  onVerify: (recordId: string) => void;
  isLoading?: boolean;
}

export const DonorDashboard: React.FC<DonorDashboardProps> = ({ user, records, onDispute, onVerify, isLoading }) => {
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const [chatSession, setChatSession] = useState<any>(null);
  const [loadingChat, setLoadingChat] = useState(false);
  
  // Action Modal State
  const [activeAction, setActiveAction] = useState<{ type: 'verify' | 'dispute', record: DonationRecord } | null>(null);
  const [confirmationChecked, setConfirmationChecked] = useState(false);

  useEffect(() => {
    if (showChat && !chatSession) {
      setChatSession(createSupportChat());
    }
  }, [showChat, chatSession]);

  // Reset check box when modal opens
  useEffect(() => {
    if (activeAction) {
      setConfirmationChecked(false);
    }
  }, [activeAction]);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || !chatSession) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoadingChat(true);

    try {
      const response = await chatSession.sendMessageStream({ message: userMsg });
      
      let fullText = '';
      setChatHistory(prev => [...prev, { role: 'model', text: '' }]);
      
      for await (const chunk of response) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullText += c.text;
          setChatHistory(prev => {
            const newHist = [...prev];
            newHist[newHist.length - 1].text = fullText;
            return newHist;
          });
        }
      }
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setLoadingChat(false);
    }
  };

  const confirmAction = () => {
    if (!activeAction || !confirmationChecked) return;
    if (activeAction.type === 'verify') {
      onVerify(activeAction.record.id);
    } else {
      onDispute(activeAction.record.id);
    }
    setActiveAction(null);
  };

  const pendingRecords = records.filter(r => r.status === RecordStatus.PENDING);
  const historyRecords = records.filter(r => r.status !== RecordStatus.PENDING);

  // --- Health Metrics Calculation ---
  const donor = user as DonorProfile;
  const latestRecord = records.length > 0 ? records[0] : null; // Assuming records are sorted by date desc in API
  
  // BMI Calculation: weight (kg) / [height (m)]^2
  let bmi = 'N/A';
  let bmiStatus = '';
  let bmiColor = 'text-slate-500';
  
  if (donor.height && donor.weight) {
    const heightM = donor.height / 100;
    const bmiValue = donor.weight / (heightM * heightM);
    bmi = bmiValue.toFixed(1);
    
    if (bmiValue < 18.5) { bmiStatus = 'Underweight'; bmiColor = 'text-blue-600'; }
    else if (bmiValue < 25) { bmiStatus = 'Normal'; bmiColor = 'text-green-600'; }
    else if (bmiValue < 30) { bmiStatus = 'Overweight'; bmiColor = 'text-amber-600'; }
    else { bmiStatus = 'Obese'; bmiColor = 'text-red-600'; }
  }

  return (
    <div className="space-y-8 relative pb-20">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-red-50 to-white p-6 rounded-xl border border-red-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome, {user.name}</h2>
          <p className="text-slate-500 text-sm">Donor ID: <span className="font-mono font-medium text-slate-700">{(user as any).donorId}</span></p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-6">
          <div className="text-center px-4">
            <p className="text-2xl font-bold text-red-600">{records.length}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Total Donations</p>
          </div>
          <div className="w-px bg-slate-200"></div>
          <div className="text-center px-4">
            <p className="text-2xl font-bold text-slate-700">{(user as any).bloodType || 'N/A'}</p>
            <p className="text-xs text-slate-500 uppercase tracking-wide">Blood Type</p>
          </div>
        </div>
      </div>

      {/* Health Vitals Card */}
      <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase mb-2">Body Mass Index (BMI)</h3>
            <div className="flex items-baseline gap-2">
               <span className={`text-3xl font-bold ${bmiColor}`}>{bmi}</span>
               <span className={`text-sm font-medium ${bmiColor}`}>{bmiStatus}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Based on {donor.weight}kg / {donor.height}cm</p>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase mb-2">Latest Blood Pressure</h3>
            <div className="flex items-baseline gap-2">
               <span className="text-3xl font-bold text-slate-800">{latestRecord?.bloodPressure || 'N/A'}</span>
               <span className="text-sm text-slate-500">mmHg</span>
            </div>
            <p className="text-xs text-slate-400 mt-1"> recorded on {latestRecord?.date || '-'}</p>
         </div>
         <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-500 uppercase mb-2">Recent Pulse Rate</h3>
            <div className="flex items-baseline gap-2">
               <span className="text-3xl font-bold text-slate-800">{latestRecord?.pulse || 'N/A'}</span>
               <span className="text-sm text-slate-500">bpm</span>
            </div>
            <p className="text-xs text-slate-400 mt-1"> recorded on {latestRecord?.date || '-'}</p>
         </div>
      </div>

      {/* ACTION REQUIRED SECTION - High Visibility */}
      {pendingRecords.length > 0 && (
        <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-6 shadow-md animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-100 rounded-full relative">
              <svg className="w-6 h-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                Action Required: Verify Donations
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse shadow-sm">
                  {pendingRecords.length}
                </span>
              </h3>
              <p className="text-amber-700 text-sm">Facilities have uploaded the following records. Please confirm or dispute them.</p>
            </div>
          </div>

          <div className="grid gap-4">
            {pendingRecords.map(record => (
              <div key={record.id} className="bg-white p-4 rounded-lg border border-amber-200 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">{record.type} Donation</p>
                  <p className="text-sm text-slate-600">at <span className="font-medium">{record.facilityName}</span> on {record.date}</p>
                  {record.notes && <p className="text-xs text-slate-400 mt-1 italic">"{record.notes}"</p>}
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                  <button 
                    onClick={() => setActiveAction({ type: 'dispute', record })}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-red-200 text-red-700 rounded-md hover:bg-red-50 transition-colors font-medium text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Dispute
                  </button>
                  <button 
                    onClick={() => setActiveAction({ type: 'verify', record })}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 shadow-sm transition-colors font-medium text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Confirm
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Donation History Table */}
      <div>
        <h3 className="text-lg font-bold text-slate-800 mb-4">Donation History</h3>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-slate-400">Loading records...</div>
          ) : (
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Facility</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {historyRecords.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                      {pendingRecords.length > 0 ? "No verified history yet." : "No donation records found."}
                    </td>
                  </tr>
                ) : (
                  historyRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">{record.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{record.facilityName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{record.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${record.status === RecordStatus.VERIFIED ? 'bg-green-100 text-green-800 border border-green-200' : 
                            record.status === RecordStatus.DISPUTED ? 'bg-red-100 text-red-800 border border-red-200' : 
                            'bg-slate-100 text-slate-800'}`}>
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {activeAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-0 overflow-hidden transform transition-all scale-100 border border-slate-200">
            {/* Modal Header */}
            <div className={`p-6 border-b ${activeAction.type === 'verify' ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
              <div className="flex items-center gap-4">
                 <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    activeAction.type === 'verify' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {activeAction.type === 'verify' ? (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    )}
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${activeAction.type === 'verify' ? 'text-green-900' : 'text-red-900'}`}>
                      {activeAction.type === 'verify' ? 'Verify Donation Record' : 'Dispute Donation Record'}
                    </h3>
                    <p className={`text-sm ${activeAction.type === 'verify' ? 'text-green-700' : 'text-red-700'}`}>
                      {activeAction.type === 'verify' ? 'Confirm that you made this donation.' : 'Flag this record as incorrect.'}
                    </p>
                  </div>
              </div>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <p className="text-xs text-slate-500 uppercase font-semibold mb-2">Record Details</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-slate-500">Type</span>
                    <span className="font-medium text-slate-900">{activeAction.record.type}</span>
                  </div>
                   <div>
                    <span className="block text-slate-500">Date</span>
                    <span className="font-medium text-slate-900">{activeAction.record.date}</span>
                  </div>
                   <div className="col-span-2">
                    <span className="block text-slate-500">Facility</span>
                    <span className="font-medium text-slate-900">{activeAction.record.facilityName}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-slate-700 text-sm leading-relaxed">
                  {activeAction.type === 'verify' 
                    ? `By clicking "Confirm", you are digitally signing that you personally donated ${activeAction.record.type} at ${activeAction.record.facilityName} on the specified date. This action cannot be undone.`
                    : `By clicking "Submit Dispute", this record will be flagged for investigation by the National Blood Safety Authority. The facility will be notified to provide proof of donation.`}
                </p>
                
                <label className="flex items-start gap-3 p-3 border rounded-lg hover:bg-slate-50 cursor-pointer transition-colors">
                  <input 
                    type="checkbox" 
                    className="mt-1 w-4 h-4 text-red-600 border-slate-300 rounded focus:ring-red-500"
                    checked={confirmationChecked}
                    onChange={(e) => setConfirmationChecked(e.target.checked)}
                  />
                  <span className="text-sm font-medium text-slate-700">
                    I certify that I have reviewed the details above and wish to proceed with {activeAction.type === 'verify' ? 'confirmation' : 'dispute'}.
                  </span>
                </label>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 bg-slate-50 border-t border-slate-200 flex gap-3 justify-end">
              <button 
                onClick={() => setActiveAction(null)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-white hover:text-slate-900 font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmAction}
                disabled={!confirmationChecked}
                className={`px-6 py-2 rounded-lg text-white font-medium shadow-sm transition-all flex items-center gap-2 ${
                  !confirmationChecked 
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : activeAction.type === 'verify' 
                      ? 'bg-green-600 hover:bg-green-700 hover:shadow-green-200' 
                      : 'bg-red-600 hover:bg-red-700 hover:shadow-red-200'
                }`}
              >
                {activeAction.type === 'verify' ? (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Confirm Record
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    Submit Dispute
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Support Chat Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        {!showChat && (
          <button 
            onClick={() => setShowChat(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
            <span className="font-semibold hidden sm:inline">Patient Support</span>
          </button>
        )}
        
        {showChat && (
          <div className="bg-white rounded-xl shadow-2xl w-80 sm:w-96 flex flex-col h-[500px] border border-slate-200 animate-slide-up">
            <div className="bg-blue-600 p-4 rounded-t-xl flex justify-between items-center">
              <h3 className="text-white font-bold">Support Assistant</h3>
              <button onClick={() => setShowChat(false)} className="text-white hover:text-blue-100">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
               {chatHistory.map((msg, idx) => (
                 <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-800'}`}>
                     {msg.text}
                   </div>
                 </div>
               ))}
               {loadingChat && (
                 <div className="flex justify-start">
                   <div className="bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-500">
                     Typing...
                   </div>
                 </div>
               )}
            </div>

            <div className="p-3 bg-white border-t border-slate-200">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question..."
                  className="flex-1 border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={loadingChat}
                  className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
