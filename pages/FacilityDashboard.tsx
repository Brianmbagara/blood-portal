
import React, { useState } from 'react';
import { User, DonationRecord, DonorProfile, RecordStatus, BloodType } from '../types';

interface FacilityDashboardProps {
  user: User;
  donors: DonorProfile[];
  onAddRecord: (record: Omit<DonationRecord, 'id' | 'status'>) => void;
}

export const FacilityDashboard: React.FC<FacilityDashboardProps> = ({ user, donors, onAddRecord }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDonor, setSelectedDonor] = useState<DonorProfile | null>(null);
  const [formState, setFormState] = useState({
    type: 'Whole Blood',
    bloodTypeResult: '',
    notes: '',
    bloodPressure: '',
    pulse: '',
    weight: ''
  });
  const [successMsg, setSuccessMsg] = useState('');

  const handleSearch = () => {
    const found = donors.find(d => d.donorId === searchTerm || d.nationalId === searchTerm);
    if (found) {
      setSelectedDonor(found);
      setSuccessMsg('');
    } else {
      setSelectedDonor(null);
      alert("Donor not found. Please verify the ID.");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDonor) return;

    onAddRecord({
      donorId: selectedDonor.donorId,
      donorName: selectedDonor.name,
      facilityId: user.id,
      facilityName: user.name,
      date: new Date().toISOString().split('T')[0],
      type: formState.type as any,
      bloodTypeResult: formState.bloodTypeResult ? formState.bloodTypeResult as BloodType : undefined,
      notes: formState.notes,
      bloodPressure: formState.bloodPressure,
      pulse: formState.pulse ? Number(formState.pulse) : undefined,
      weight: formState.weight ? Number(formState.weight) : undefined
    });

    setSuccessMsg('Record uploaded successfully! Waiting for donor confirmation.');
    setSelectedDonor(null);
    setSearchTerm('');
    setFormState({ type: 'Whole Blood', bloodTypeResult: '', notes: '', bloodPressure: '', pulse: '', weight: '' });
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Record New Donation / Test</h2>
        
        {/* Search Section */}
        <div className="max-w-xl">
           <label className="block text-sm font-medium text-slate-700 mb-2">Search Donor by ID or National ID</label>
           <div className="flex gap-4">
             <input 
               type="text" 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="flex-1 border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
               placeholder="e.g. DNR-KE-245671"
             />
             <button 
               onClick={handleSearch}
               className="bg-slate-800 text-white px-6 py-2 rounded-md hover:bg-slate-900 transition-colors"
             >
               Search
             </button>
           </div>
        </div>
      </div>

      {selectedDonor && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm animate-fade-in">
          <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">{selectedDonor.name}</h3>
              <p className="text-slate-500">ID: {selectedDonor.donorId}</p>
              <p className="text-slate-500">Current Blood Type: {selectedDonor.bloodType || 'Unknown'}</p>
            </div>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">Verified Active Donor</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Donation / Procedure Type</label>
                   <select 
                     value={formState.type}
                     onChange={(e) => setFormState({...formState, type: e.target.value})}
                     className="w-full border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                   >
                     <option>Whole Blood</option>
                     <option>Platelets</option>
                     <option>Plasma</option>
                     <option>Test Only</option>
                   </select>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Detected Blood Type (If applicable)</label>
                   <select 
                     value={formState.bloodTypeResult}
                     onChange={(e) => setFormState({...formState, bloodTypeResult: e.target.value})}
                     className="w-full border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                   >
                     <option value="">-- Not Detected / Not Tested --</option>
                     {Object.values(BloodType).map(t => (
                        <option key={t} value={t}>{t}</option>
                     ))}
                   </select>
                </div>
            </div>

            {/* Vitals Section */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                <h4 className="text-sm font-bold text-slate-700 mb-3 uppercase tracking-wider">Donor Vitals</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                       <label className="block text-xs font-medium text-slate-600 mb-1">Blood Pressure (mmHg)</label>
                       <input 
                         type="text"
                         placeholder="e.g. 120/80"
                         value={formState.bloodPressure}
                         onChange={(e) => setFormState({...formState, bloodPressure: e.target.value})}
                         className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-medium text-slate-600 mb-1">Pulse Rate (bpm)</label>
                       <input 
                         type="number"
                         placeholder="e.g. 72"
                         value={formState.pulse}
                         onChange={(e) => setFormState({...formState, pulse: e.target.value})}
                         className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                       />
                    </div>
                    <div>
                       <label className="block text-xs font-medium text-slate-600 mb-1">Weight (kg)</label>
                       <input 
                         type="number"
                         placeholder="e.g. 70"
                         value={formState.weight}
                         onChange={(e) => setFormState({...formState, weight: e.target.value})}
                         className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
                       />
                    </div>
                </div>
            </div>

            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Medical Notes / Test Results</label>
               <textarea 
                 value={formState.notes}
                 onChange={(e) => setFormState({...formState, notes: e.target.value})}
                 className="w-full border border-slate-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none h-24"
                 placeholder="Enter volume collected or specific test results..."
               ></textarea>
               <p className="text-xs text-slate-500 mt-1">This will be digitally signed by {user.name}.</p>
            </div>

            <div className="flex gap-4 pt-2">
              <button 
                type="button" 
                onClick={() => setSelectedDonor(null)}
                className="px-6 py-2 border border-slate-300 rounded-md text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 font-medium"
              >
                Submit Record
              </button>
            </div>
          </form>
        </div>
      )}

      {successMsg && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md flex items-center gap-2">
           <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
           {successMsg}
        </div>
      )}
    </div>
  );
};
