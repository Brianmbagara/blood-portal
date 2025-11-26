
import React, { useState, useEffect } from 'react';
import { DonorProfile, DonationRecord, Facility, Appointment, BloodRequest, BlockchainData, RecordStatus, BloodType, Notification } from '../types';
import { ApiService } from '../services/api';

// --- NEW PAGE: BLOOD TYPE PROFILE ---
export const BloodProfile: React.FC<{ user: DonorProfile }> = ({ user }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
       <div className="text-center">
         <h2 className="text-2xl font-bold text-slate-800">My Blood Profile</h2>
         <p className="text-slate-500">Your verified blood group details</p>
       </div>

       <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden relative">
          <div className="absolute top-0 w-full h-32 bg-gradient-to-r from-red-600 to-red-500"></div>
          <div className="relative pt-16 px-6 pb-6 flex flex-col items-center">
             <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-4xl font-extrabold text-red-600 shadow-lg border-4 border-red-50 mb-4">
                {user.bloodType || '?'}
             </div>
             
             {user.bloodType ? (
               <div className="text-center space-y-2">
                 <h3 className="text-xl font-bold text-slate-800">Blood Group: {user.bloodType}</h3>
                 <p className="text-slate-500">Verified by Medical Facility</p>
                 <div className="flex gap-2 mt-4 justify-center">
                   <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">Rhesus: {user.bloodType.includes('+') ? 'Positive' : 'Negative'}</span>
                   <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">Universal: {user.bloodType === 'O-' ? 'Donor' : user.bloodType === 'AB+' ? 'Recipient' : 'No'}</span>
                 </div>
               </div>
             ) : (
               <div className="text-center">
                 <h3 className="text-xl font-bold text-slate-800">Pending Verification</h3>
                 <p className="text-slate-500 mt-2 max-w-md">
                   Your blood type has not yet been verified by a medical facility. 
                   Please visit a registered center for a blood test or your first donation.
                 </p>
               </div>
             )}
          </div>
       </div>

       <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
             <h4 className="font-bold text-blue-800 mb-2">Can Give Blood To:</h4>
             <p className="text-blue-700 text-sm">
               {user.bloodType === 'O+' ? 'O+, A+, B+, AB+' : 
                user.bloodType === 'A+' ? 'A+, AB+' :
                user.bloodType === 'B+' ? 'B+, AB+' :
                user.bloodType === 'AB+' ? 'AB+' :
                user.bloodType === 'O-' ? 'Everyone (Universal Donor)' :
                user.bloodType === 'A-' ? 'A+, A-, AB+, AB-' :
                user.bloodType === 'B-' ? 'B+, B-, AB+, AB-' :
                user.bloodType === 'AB-' ? 'AB+, AB-' : 'Unknown'}
             </p>
          </div>
          <div className="bg-pink-50 p-6 rounded-xl border border-pink-100">
             <h4 className="font-bold text-pink-800 mb-2">Can Receive Blood From:</h4>
             <p className="text-pink-700 text-sm">
               {user.bloodType === 'O+' ? 'O+, O-' : 
                user.bloodType === 'A+' ? 'A+, A-, O+, O-' :
                user.bloodType === 'B+' ? 'B+, B-, O+, O-' :
                user.bloodType === 'AB+' ? 'Everyone (Universal Recipient)' :
                user.bloodType === 'O-' ? 'O-' :
                user.bloodType === 'A-' ? 'A-, O-' :
                user.bloodType === 'B-' ? 'B-, O-' :
                user.bloodType === 'AB-' ? 'AB-, A-, B-, O-' : 'Unknown'}
             </p>
          </div>
       </div>
    </div>
  );
};

// --- NEW PAGE: TEST RESULTS ---
export const TestResults: React.FC<{ user: DonorProfile }> = ({ user }) => {
  const [records, setRecords] = useState<DonationRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ApiService.donor.getMyRecords((user as any).donorId)
      .then(data => setRecords(data.filter(r => r.testResults || r.bloodTypeResult)))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="p-10 text-center">Loading results...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Laboratory Test Results</h2>
      
      {records.length === 0 ? (
        <div className="p-12 text-center bg-white border border-slate-200 rounded-xl text-slate-500">
          No test results found.
        </div>
      ) : (
        <div className="space-y-4">
          {records.map(r => (
            <div key={r.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-900">{r.facilityName}</h3>
                    <p className="text-sm text-slate-500">{r.date}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded font-bold ${r.status === 'VERIFIED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {r.status}
                  </span>
               </div>
               
               <div className="grid md:grid-cols-2 gap-4 text-sm">
                  {r.bloodTypeResult && (
                    <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                       <span className="block text-xs font-bold text-red-400 uppercase">Blood Typing</span>
                       <span className="text-lg font-bold text-red-700">{r.bloodTypeResult}</span>
                    </div>
                  )}
                  {r.testResults && (
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                       <span className="block text-xs font-bold text-blue-400 uppercase">Screening Results</span>
                       <span className="font-mono text-blue-800">{r.testResults}</span>
                    </div>
                  )}
               </div>
               {r.status === RecordStatus.PENDING && (
                 <p className="text-xs text-amber-600 mt-3 font-medium">Action Required: Please confirm these results in your dashboard.</p>
               )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- 1. HISTORY PAGE (Test & Donation History) ---
export const DonorHistory: React.FC<{ user: DonorProfile }> = ({ user }) => {
  const [records, setRecords] = useState<DonationRecord[]>([]);
  const [filter, setFilter] = useState<'All' | 'Donation' | 'Test'>('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ApiService.donor.getMyRecords((user as any).donorId)
      .then(setRecords)
      .finally(() => setLoading(false));
  }, [user]);

  const filtered = records.filter(r => {
    if (filter === 'All') return true;
    if (filter === 'Test') return r.type === 'Test Only';
    return r.type !== 'Test Only';
  });

  const handleExport = () => {
    alert("Generating PDF Report... Download will start shortly.");
  };

  if (loading) return <div className="p-10 text-center">Loading History...</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Medical & Donation History</h2>
          <p className="text-slate-500 text-sm">Comprehensive record of all your interactions.</p>
        </div>
        <div className="flex gap-2">
          <select 
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none"
            value={filter} onChange={(e) => setFilter(e.target.value as any)}
          >
            <option value="All">All Records</option>
            <option value="Donation">Donations Only</option>
            <option value="Test">Tests Only</option>
          </select>
          <button onClick={handleExport} className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-900">
            Export PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Facility</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Results / Hash</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filtered.map(r => (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 text-sm text-slate-900">{r.date}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{r.facilityName}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{r.type}</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {r.type === 'Test Only' ? (
                     <span className="text-blue-600 font-mono">{r.testResults || 'Pending'}</span>
                  ) : (
                     <span className="text-slate-400 font-mono text-xs">{r.blockchainHash || 'Processing...'}</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 text-xs rounded-full font-bold ${
                    r.status === 'VERIFIED' ? 'bg-green-100 text-green-800' :
                    r.status === 'DISPUTED' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 2. BLOCKCHAIN VIEWER ---
export const BlockchainViewer: React.FC = () => {
  const [bagId, setBagId] = useState('');
  const [data, setData] = useState<BlockchainData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bagId) return;
    setLoading(true);
    const result = await ApiService.donor.getBlockchainData(bagId);
    setData(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-3xl mx-auto">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">Blockchain Blood Traceability</h2>
        <p className="text-slate-500">Enter a Blood Bag ID to view its immutable journey on the ledger.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4">
        <input 
          type="text" 
          value={bagId}
          onChange={e => setBagId(e.target.value)}
          placeholder="e.g. BAG-2023-X99"
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button type="submit" disabled={loading} className="bg-slate-800 text-white px-6 py-2 rounded-lg hover:bg-slate-900 disabled:opacity-50">
          {loading ? 'Searching...' : 'Trace'}
        </button>
      </form>

      {data && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg">
          <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-6">
             <div>
                <h3 className="text-lg font-bold text-slate-800">Asset: {data.bagId}</h3>
                <p className="text-xs text-slate-400 font-mono break-all">Hash: {data.transactionHash}</p>
             </div>
             <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-bold uppercase border border-green-200">
               {data.integrity}
             </span>
          </div>
          
          <div className="relative border-l-2 border-slate-200 ml-4 space-y-8">
            <div className="relative pl-8">
               <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></div>
               <p className="font-bold text-slate-800">Collection</p>
               <p className="text-sm text-slate-500">{data.facility} • {new Date(data.timestamp).toLocaleDateString()}</p>
            </div>
            <div className="relative pl-8">
               <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></div>
               <p className="font-bold text-slate-400">Testing (Processing)</p>
            </div>
            <div className="relative pl-8">
               <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-300 border-2 border-white"></div>
               <p className="font-bold text-slate-400">Current Status: {data.status}</p>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-400">
            Block #{data.blockNumber} • Timestamp: {data.timestamp}
          </div>
        </div>
      )}
    </div>
  );
};

// --- 3. FACILITY MAP ---
// Helper to calculate distance (Haversine)
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c;
}

export const FacilityLocator: React.FC<{ user?: DonorProfile }> = ({ user }) => {
  const [facilities, setFacilities] = useState<(Facility & { distance?: number })[]>([]);
  const [locationQuery, setLocationQuery] = useState('');
  const [activeFacility, setActiveFacility] = useState<Facility & { distance?: number } | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [mapView, setMapView] = useState<'standard' | 'satellite'>('standard');
  
  useEffect(() => {
    // Get User Location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.error("Geolocation error:", error),
        { enableHighAccuracy: true }
      );
    }

    ApiService.donor.getNearbyFacilities().then(data => {
      // Initial load, we'll calculate distances in the render/effect below once we have user location
      setFacilities(data);
    });
    
    if (user && (user.subCounty || user.county)) {
        const loc = user.subCounty ? `${user.subCounty}, ${user.county}` : user.county;
        setLocationQuery(loc);
    }
  }, [user]);

  // Recalculate distances when userLocation changes
  useEffect(() => {
    if (userLocation) {
      setFacilities(prev => prev.map(f => {
        if (f.coordinates) {
          const dist = getDistanceFromLatLonInKm(userLocation.lat, userLocation.lng, f.coordinates.lat, f.coordinates.lng);
          return { ...f, distance: parseFloat(dist.toFixed(1)) };
        }
        return f;
      }).sort((a, b) => (a.distance || 9999) - (b.distance || 9999)));
    }
  }, [userLocation]);

  const filteredFacilities = facilities.filter(f => {
      if (!locationQuery) return true;
      const q = locationQuery.toLowerCase();
      return f.name.toLowerCase().includes(q) || f.location.toLowerCase().includes(q);
  });

  const handleStartNavigation = () => {
    if (!activeFacility || !activeFacility.coordinates) return;
    // Triggers Google Maps native navigation on mobile
    const url = `https://www.google.com/maps/dir/?api=1&destination=${activeFacility.coordinates.lat},${activeFacility.coordinates.lng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  // Map View Configuration
  const mapBgStyle = mapView === 'standard' 
    ? {
        backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        backgroundColor: '#e2e8f0'
      }
    : {
        // Satellite simulation: darker, greenish-earth tones
        backgroundImage: 'linear-gradient(#3f4c3b 1px, transparent 1px), linear-gradient(90deg, #3f4c3b 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        backgroundColor: '#1a2e1a' // Dark green base
      };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Find a Center</h2>
        <div className="flex bg-slate-200 rounded-lg p-1">
           <button 
             onClick={() => setMapView('standard')}
             className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${mapView === 'standard' ? 'bg-white shadow text-slate-800' : 'text-slate-600'}`}
           >
             Map
           </button>
           <button 
             onClick={() => setMapView('satellite')}
             className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${mapView === 'satellite' ? 'bg-green-900 shadow text-white' : 'text-slate-600'}`}
           >
             Satellite
           </button>
        </div>
      </div>
      
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
         <label className="block text-sm font-medium text-slate-700 mb-2">Search Location or Facility Name</label>
         <div className="flex gap-2">
            <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <input 
                    type="text"
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    className="block w-full pl-10 border border-slate-300 rounded-lg py-2 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="Enter city, county, or facility name..."
                />
            </div>
            <button className="bg-slate-800 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-900">
                Search
            </button>
         </div>
         {user && !locationQuery && (
             <p className="text-xs text-blue-600 mt-2 cursor-pointer hover:underline" onClick={() => setLocationQuery(user.county)}>
                 Use my registered location: {user.subCounty}, {user.county}
             </p>
         )}
      </div>
      
      {/* Interactive Map View Simulation */}
      <div className="w-full h-96 rounded-xl border border-slate-200 relative overflow-hidden group transition-colors duration-500" style={mapBgStyle}>
        
        {!activeFacility && (
             <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white/90 px-4 py-2 rounded-full shadow-sm text-xs font-bold text-slate-600 pointer-events-none z-10 flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                {userLocation ? 'Location Active' : 'Locating...'}
             </div>
        )}

        {/* User Location Marker (Blue Dot) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
           <div className="w-4 h-4 bg-blue-500 border-2 border-white rounded-full shadow-lg animate-pulse"></div>
           <div className="w-12 h-12 bg-blue-500/20 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
        </div>

        {filteredFacilities.map((f, index) => {
            // Simulated positioning logic based on ID to distribute them visually
            // In a real app, this would be a coordinate projection
            const idNum = parseInt(f.id.replace(/\D/g, '')) || index;
            const top = `${25 + (idNum * 17) % 60}%`;
            const left = `${20 + (idNum * 23) % 65}%`;

            return (
                <button
                    key={f.id}
                    onClick={() => setActiveFacility(f)}
                    className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-300 hover:scale-110 focus:outline-none z-20 group-marker"
                    style={{ top, left }}
                >
                    <div className={`w-8 h-8 ${activeFacility?.id === f.id ? 'bg-red-600 scale-125 z-30' : 'bg-slate-800'} text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white relative`}>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                    </div>
                    {activeFacility?.id !== f.id && (
                        <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {f.name}
                        </div>
                    )}
                </button>
            );
        })}

        {/* Info Window / Popup */}
        {activeFacility && (
            <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white p-4 rounded-xl shadow-2xl border border-slate-200 z-30 animate-slide-up">
                <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-slate-900">{activeFacility.name}</h3>
                      {activeFacility.distance !== undefined && (
                        <span className="text-xs font-bold text-blue-600 flex items-center gap-1 mt-1">
                           <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                           {activeFacility.distance} km away
                        </span>
                      )}
                    </div>
                    <button onClick={() => setActiveFacility(null)} className="text-slate-400 hover:text-slate-600">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <p className="text-sm text-slate-500 mb-3">{activeFacility.location}</p>
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-yellow-500 text-xs">★ {activeFacility.rating || '4.5'}</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-green-600 text-xs font-bold uppercase">Open Now</span>
                </div>
                <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 shadow-sm flex items-center justify-center gap-2"
                        onClick={handleStartNavigation}
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                        Start Navigation
                    </button>
                    <button className="px-3 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
                        onClick={() => alert("Booking flow initiated...")}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </button>
                </div>
            </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filteredFacilities.length > 0 ? (
            filteredFacilities.map(f => (
            <div key={f.id} 
                 className={`bg-white p-4 rounded-lg border transition-all cursor-pointer flex justify-between items-center
                    ${activeFacility?.id === f.id ? 'border-red-500 shadow-md ring-1 ring-red-200' : 'border-slate-200 hover:shadow-md'}`}
                 onClick={() => setActiveFacility(f)}
            >
                <div>
                    <h3 className="font-bold text-slate-800">{f.name}</h3>
                    <p className="text-sm text-slate-500">{f.location}</p>
                    {f.distance !== undefined && <p className="text-xs text-blue-600 font-medium mt-1">{f.distance} km away</p>}
                </div>
                <button className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded text-sm font-medium">
                Details
                </button>
            </div>
            ))
        ) : (
            <div className="col-span-2 text-center py-8 text-slate-500 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
                No facilities found matching your search. Try a different location.
            </div>
        )}
      </div>
    </div>
  );
};

// --- 4. BOOK APPOINTMENT ---
export const BookAppointment: React.FC<{ user: DonorProfile, prefilledBagId?: string }> = ({ user, prefilledBagId }) => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [formData, setFormData] = useState({ facilityId: '', date: '', time: '', type: 'Donation', bagId: prefilledBagId || '' });
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    ApiService.donor.getNearbyFacilities().then(setFacilities);
  }, []);

  const initiateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.facilityId || !formData.date || !formData.time) {
        return; 
    }
    setShowConfirm(true);
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    try {
      await ApiService.donor.bookAppointment({
        donorId: user.id, 
        facilityId: formData.facilityId,
        date: formData.date,
        time: formData.time,
        type: formData.type as any
      });
      alert('Appointment booked successfully! You will receive an SMS confirmation.');
      setFormData({ facilityId: '', date: '', time: '', type: 'Donation', bagId: '' });
      setShowConfirm(false);
    } catch (e) {
      alert('Failed to book appointment.');
    } finally {
      setLoading(false);
    }
  };

  const selectedFacilityName = facilities.find(f => f.id === formData.facilityId)?.name || 'Selected Facility';

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Schedule a Visit</h2>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <form onSubmit={initiateBooking} className="space-y-4">
          {/* Hidden field for bagId if present */}
          <input type="hidden" name="bagId" value={formData.bagId} />
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Appointment Type</label>
            <select 
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
            >
              <option>Donation</option>
              <option>Test</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Facility</label>
            <select 
              required
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              value={formData.facilityId} onChange={e => setFormData({...formData, facilityId: e.target.value})}
            >
              <option value="">-- Choose Center --</option>
              {facilities.map(f => <option key={f.id} value={f.id}>{f.name} ({f.location})</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
              <input type="date" required className="w-full border border-slate-300 rounded-lg px-3 py-2"
                 value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Time</label>
              <input type="time" required className="w-full border border-slate-300 rounded-lg px-3 py-2"
                 value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition-colors">
             Review Appointment
          </button>
        </form>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all scale-100">
                <div className="p-6 border-b border-slate-100 bg-slate-50">
                    <h3 className="font-bold text-slate-800 text-lg">Confirm Appointment</h3>
                </div>
                <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600">Please review the details below before confirming your visit.</p>
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 space-y-3 text-sm">
                        <div className="flex justify-between items-center border-b border-blue-100 pb-2">
                            <span className="text-blue-600 font-medium">Type</span>
                            <span className="font-bold text-slate-800">{formData.type}</span>
                        </div>
                        <div className="flex justify-between items-start border-b border-blue-100 pb-2">
                            <span className="text-blue-600 font-medium">Facility</span>
                            <span className="font-bold text-slate-800 text-right max-w-[60%]">{selectedFacilityName}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-blue-100 pb-2">
                            <span className="text-blue-600 font-medium">Date</span>
                            <span className="font-bold text-slate-800">{formData.date}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-blue-600 font-medium">Time</span>
                            <span className="font-bold text-slate-800">{formData.time}</span>
                        </div>
                        {formData.bagId && (
                           <div className="flex justify-between items-center pt-2 border-t border-blue-200">
                              <span className="text-blue-600 font-medium">Ref Bag ID</span>
                              <span className="font-mono text-xs bg-blue-100 px-2 py-0.5 rounded text-blue-800">{formData.bagId}</span>
                           </div>
                        )}
                    </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex gap-3">
                    <button 
                        onClick={() => setShowConfirm(false)}
                        className="flex-1 py-2.5 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-white transition-colors"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleConfirmBooking}
                        disabled={loading}
                        className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 disabled:opacity-70 transition-colors shadow-sm flex justify-center items-center"
                    >
                        {loading ? (
                           <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                             <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                             <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                           </svg>
                        ) : 'Confirm Booking'}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

// --- 5. DONATION REMINDERS ---
export const DonationReminders: React.FC<{ user: DonorProfile }> = ({ user }) => {
  // Mock logic: 56 days wait period
  const daysWait = 56;
  const daysRemaining = 12; // Mock calculation
  
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800">Donation Eligibility</h2>
      
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
         <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-blue-50 border-4 border-blue-100 mb-4">
            <span className="text-3xl font-bold text-blue-600">{daysRemaining}</span>
         </div>
         <p className="text-lg font-medium text-slate-800">Days until next donation</p>
         <p className="text-slate-500 text-sm mt-2">You will be eligible to donate whole blood on <strong>April 24, 2024</strong>.</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
         <h3 className="font-bold text-slate-800 mb-4">Reminder Settings</h3>
         <div className="space-y-3">
           {['Email Reminder', 'SMS Notification', 'WhatsApp Alert'].map((opt) => (
             <label key={opt} className="flex items-center justify-between p-3 border rounded-lg bg-slate-50">
               <span className="text-slate-700 font-medium">{opt}</span>
               <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
             </label>
           ))}
         </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
         <h3 className="font-bold text-blue-800 mb-2">Health Tips</h3>
         <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
           <li>Drink plenty of water before your appointment.</li>
           <li>Eat a healthy meal rich in iron.</li>
           <li>Avoid alcohol 24 hours before donating.</li>
         </ul>
      </div>
    </div>
  );
};

// --- 6. & 7. REQUEST PAGES (Combined Component) ---
export const RequestBlood: React.FC<{ user: DonorProfile, isEmergency: boolean }> = ({ user, isEmergency }) => {
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [form, setForm] = useState({ facilityId: '', units: 1, group: user.bloodGroup || 'O', reason: '' });

  useEffect(() => {
    ApiService.donor.getNearbyFacilities().then(setFacilities);
    ApiService.donor.getRequests(user.id).then(setRequests);
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await ApiService.donor.createRequest({
      requesterId: user.id,
      requesterName: user.name,
      facilityId: form.facilityId,
      bloodGroup: form.group,
      units: Number(form.units),
      urgency: isEmergency ? 'Emergency' : 'Standard',
      reason: form.reason
    });
    alert('Request submitted. You will be contacted shortly.');
    // Refresh requests
    const updated = await ApiService.donor.getRequests(user.id);
    setRequests(updated);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className={`${isEmergency ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'} p-6 rounded-xl shadow-lg`}>
         <h2 className="text-2xl font-bold flex items-center gap-2">
           {isEmergency && <svg className="w-6 h-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
           {isEmergency ? 'Emergency Blood Request' : 'Standard Blood Request'}
         </h2>
         <p className="opacity-90 mt-1">
           {isEmergency 
             ? 'High-priority alert broadcast to nearby donors and facilities.' 
             : 'Schedule blood availability for upcoming procedures.'}
         </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4">New Request Form</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Required Blood Group</label>
               <select className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  value={form.group} onChange={e => setForm({...form, group: e.target.value as DonorProfile['bloodGroup']})}>
                  {['A', 'B', 'AB', 'O'].map(g => <option key={g} value={g}>{g}</option>)}
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Units Needed</label>
               <input type="number" min="1" max="10" className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  value={form.units} onChange={e => setForm({...form, units: Number(e.target.value)})} />
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Medical Facility</label>
               <select required className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  value={form.facilityId} onChange={e => setForm({...form, facilityId: e.target.value})}>
                  <option value="">Select Hospital...</option>
                  {facilities.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
               </select>
             </div>
             <div>
               <label className="block text-sm font-medium text-slate-700 mb-1">Reason / Patient Condition</label>
               <textarea required className="w-full border border-slate-300 rounded-lg px-3 py-2 h-20"
                  value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}></textarea>
             </div>
             <button type="submit" className={`w-full py-3 rounded-lg font-bold text-white ${isEmergency ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}>
               Submit Request
             </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <h3 className="font-bold text-slate-800 mb-4">Your Active Requests</h3>
           {requests.length === 0 ? <p className="text-slate-500 text-sm">No active requests.</p> : (
             <div className="space-y-3">
               {requests.map(r => (
                 <div key={r.id} className="p-3 border rounded-lg bg-slate-50">
                    <div className="flex justify-between items-center mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${r.urgency === 'Emergency' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{r.urgency}</span>
                      <span className="text-xs text-slate-500">{r.requestDate}</span>
                    </div>
                    <p className="font-medium text-slate-800">{r.units} Units of Group {r.bloodGroup}</p>
                    <p className="text-sm text-slate-600">at {r.facilityName}</p>
                    <p className="text-xs text-slate-500 mt-2">Status: <span className="font-semibold">{r.status}</span></p>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

// --- 8. & 9. CONFIRMATION PAGES ---
export const ConfirmPage: React.FC<{ user: DonorProfile, type: 'Test' | 'Donation' }> = ({ user, type }) => {
  const [records, setRecords] = useState<DonationRecord[]>([]);

  useEffect(() => {
    ApiService.donor.getMyRecords((user as any).donorId).then(data => {
      // Filter for pending records matching the type
      const filtered = data.filter(r => 
        r.status === RecordStatus.PENDING && 
        (type === 'Test' ? r.type === 'Test Only' : r.type !== 'Test Only')
      );
      setRecords(filtered);
    });
  }, [user, type]);

  const handleAction = async (id: string, action: 'Verify' | 'Dispute') => {
    if (action === 'Verify') await ApiService.donor.verifyRecord(id);
    else await ApiService.donor.disputeRecord(id);
    // Remove from local list
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800">Confirm {type === 'Test' ? 'Test Results' : 'Donations'}</h2>
      <p className="text-slate-500">Please review the pending records uploaded by facilities below.</p>

      {records.length === 0 ? (
        <div className="p-12 bg-white rounded-xl border border-slate-200 text-center">
          <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
             <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <p className="text-slate-600 font-medium">All caught up!</p>
          <p className="text-slate-400 text-sm">No pending {type.toLowerCase()} records to confirm.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map(r => (
            <div key={r.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
               <div>
                  <p className="font-bold text-slate-800 text-lg">{r.facilityName}</p>
                  <p className="text-slate-600">{r.date} • {r.type}</p>
                  {r.testResults && <p className="text-sm text-blue-600 font-mono mt-1">Results: {r.testResults}</p>}
               </div>
               <div className="flex gap-3">
                 <button onClick={() => handleAction(r.id, 'Dispute')} className="px-4 py-2 border border-red-200 text-red-700 hover:bg-red-50 rounded-lg text-sm font-medium">
                   Report Error
                 </button>
                 <button onClick={() => handleAction(r.id, 'Verify')} className="px-6 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm font-medium shadow-sm">
                   Confirm Correct
                 </button>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- NEW PAGE: DONOR NOTIFICATIONS ---
export const DonorNotifications: React.FC<{ user: DonorProfile }> = ({ user }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'All' | 'Unread'>('All');

  useEffect(() => {
    ApiService.donor.getNotifications(user.id).then(setNotifications);
  }, [user]);

  const handleMarkRead = async (id: string) => {
    await ApiService.donor.markNotificationRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const filtered = notifications.filter(n => filter === 'All' ? true : !n.read);

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Notifications</h2>
        <div className="flex bg-slate-100 rounded-lg p-1">
           {['All', 'Unread'].map(f => (
             <button 
               key={f}
               onClick={() => setFilter(f as any)}
               className={`px-4 py-1 text-sm font-medium rounded-md transition-all ${filter === f ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
             >
               {f}
             </button>
           ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="p-12 text-center bg-white border border-slate-200 rounded-xl text-slate-500">
            No notifications found.
          </div>
        ) : (
          filtered.map(n => (
            <div key={n.id} className={`p-4 rounded-xl border transition-all ${n.read ? 'bg-white border-slate-200' : 'bg-blue-50 border-blue-100 shadow-sm'}`}>
               <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3">
                     <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${n.read ? 'bg-slate-300' : 'bg-blue-500'}`}></div>
                     <div>
                        <h4 className={`text-sm font-bold ${n.read ? 'text-slate-700' : 'text-slate-900'}`}>{n.title}</h4>
                        <p className="text-sm text-slate-600 mt-1">{n.message}</p>
                        <p className="text-xs text-slate-400 mt-2">{n.date}</p>
                     </div>
                  </div>
                  {!n.read && (
                    <button onClick={() => handleMarkRead(n.id)} className="text-xs text-blue-600 hover:text-blue-800 font-medium whitespace-nowrap">
                      Mark as Read
                    </button>
                  )}
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// --- NEW PAGE: DONOR SUPPORT ---
export const DonorSupport: React.FC<{ user: DonorProfile }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'new' | 'history'>('new');
  const [tickets, setTickets] = useState<any[]>([]); // Using any for simplicity with mocked TICKETS
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState('Low');

  useEffect(() => {
    // Re-using support service to fetch user specific tickets (mock filter)
    ApiService.support.getTickets().then(all => 
      setTickets(all.filter(t => t.userId === user.id))
    );
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await ApiService.donor.createTicket({
      userId: user.id,
      userName: user.name,
      subject,
      description: message,
      priority: priority as any
    });
    alert("Support ticket created successfully.");
    setSubject('');
    setMessage('');
    setActiveTab('history');
    // Refresh tickets
    const all = await ApiService.support.getTickets();
    setTickets(all.filter(t => t.userId === user.id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800">Help & Support</h2>
      
      <div className="flex border-b border-slate-200">
         <button 
           onClick={() => setActiveTab('new')}
           className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'new' ? 'border-red-600 text-red-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
         >
           New Request
         </button>
         <button 
           onClick={() => setActiveTab('history')}
           className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'history' ? 'border-red-600 text-red-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
         >
           My Tickets
         </button>
      </div>

      {activeTab === 'new' ? (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input required className="w-full border border-slate-300 rounded-lg px-3 py-2" 
                  value={subject} onChange={e => setSubject(e.target.value)} placeholder="Brief summary of issue" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                <select className="w-full border border-slate-300 rounded-lg px-3 py-2"
                  value={priority} onChange={e => setPriority(e.target.value)}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea required className="w-full border border-slate-300 rounded-lg px-3 py-2 h-32" 
                  value={message} onChange={e => setMessage(e.target.value)} placeholder="Describe your issue in detail..." />
              </div>
              <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700">
                Submit Ticket
              </button>
           </form>
        </div>
      ) : (
        <div className="space-y-4">
           {tickets.length === 0 ? (
             <div className="p-8 text-center text-slate-500">No support tickets found.</div>
           ) : (
             tickets.map(t => (
               <div key={t.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center">
                  <div>
                     <div className="flex items-center gap-2 mb-1">
                       <span className={`px-2 py-0.5 text-xs rounded font-bold ${t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'}`}>{t.priority}</span>
                       <span className="font-medium text-slate-900">{t.subject}</span>
                     </div>
                     <p className="text-sm text-slate-500 truncate max-w-md">{t.description}</p>
                     <p className="text-xs text-slate-400 mt-1">{t.createdAt}</p>
                  </div>
                  <span className={`px-3 py-1 text-xs rounded-full font-bold ${t.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {t.status}
                  </span>
               </div>
             ))
           )}
        </div>
      )}
    </div>
  );
};
