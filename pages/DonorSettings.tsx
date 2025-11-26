import React, { useState } from 'react';
import { DonorProfile } from '../types';
import { ApiService } from '../services/api';

export const DonorSettings: React.FC<{ user: DonorProfile }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<string>('account');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<DonorProfile>(user);

  const tabs = [
    { id: 'account', label: 'Account Info', icon: '👤' },
    { id: 'security', label: 'Security', icon: '🛡️' },
    { id: 'identity', label: 'Identity Verification', icon: '🔐' },
    { id: 'health', label: 'Health & Donation', icon: '🩺' },
    { id: 'privacy', label: 'Privacy Controls', icon: '🖥️' },
    { id: 'notifications', label: 'Notifications', icon: '📣' },
    { id: 'system', label: 'System Support', icon: '🧾' },
  ];

  const handleSave = async () => {
    setLoading(true);
    try {
      await ApiService.donor.updateSettings(user.id, formData);
      alert("Settings updated successfully.");
    } catch (e) {
      alert("Failed to update settings.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof DonorProfile, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  // Helper for nested changes (e.g. privacySettings.dataSharing.analytics)
  const handleNestedChange = (section: keyof DonorProfile, subKey: string, value: any) => {
      // Logic would go here for deep updates
      // For simplicity in this demo, we'll assume direct updates or use a spread for specific sections below
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 animate-fade-in">
      {/* Sidebar Navigation */}
      <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-fit">
        <div className="p-4 bg-slate-50 border-b border-slate-200">
          <h3 className="font-bold text-slate-800">Settings Menu</h3>
        </div>
        <nav className="flex flex-col">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-left px-4 py-3 text-sm font-medium border-l-4 transition-all flex items-center gap-3
                ${activeTab === tab.id 
                  ? 'border-red-600 bg-red-50 text-red-700' 
                  : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <span className="text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="lg:col-span-3 space-y-6">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          
          {/* 1. ACCOUNT INFO */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Account Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <input type="tel" value={formData.phone} onChange={e => handleChange('phone', e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth</label>
                  <input type="date" value={formData.dob} onChange={e => handleChange('dob', e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2" />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                 <h4 className="text-sm font-bold text-slate-700 mb-3">Emergency Contact</h4>
                 <div className="grid md:grid-cols-3 gap-4">
                    <input placeholder="Name" value={formData.emergencyContact?.name} className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    <input placeholder="Relationship" value={formData.emergencyContact?.relationship} className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                    <input placeholder="Phone" value={formData.emergencyContact?.phone} className="border border-slate-300 rounded-lg px-3 py-2 text-sm" />
                 </div>
              </div>
            </div>
          )}

          {/* 2. SECURITY */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Security & Login</h3>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex justify-between items-center">
                 <div>
                   <h4 className="font-bold text-blue-900">Two-Factor Authentication (2FA)</h4>
                   <p className="text-sm text-blue-700">Secure your account with a code from your app or SMS.</p>
                 </div>
                 <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={formData.mfaEnabled} onChange={e => handleChange('mfaEnabled', e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                 </label>
              </div>
              <div className="space-y-4">
                 <button className="w-full text-left px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 flex justify-between items-center">
                    <span>Change Password</span>
                    <span className="text-xs text-slate-400">Last updated 3 months ago</span>
                 </button>
                 <button className="w-full text-left px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50 flex justify-between items-center">
                    <span>Change 4-Digit PIN</span>
                    <span className="text-xs text-slate-400">Used for quick confirmations</span>
                 </button>
                 <div className="pt-4">
                    <h4 className="text-sm font-bold text-slate-700 mb-2">Active Sessions</h4>
                    <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm flex justify-between">
                       <span>Chrome on Windows (Current)</span>
                       <button className="text-red-600 text-xs font-bold">Revoke</button>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {/* 3. IDENTITY */}
          {activeTab === 'identity' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Identity Verification</h3>
              <div className="flex items-center gap-4 mb-6">
                 <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                   formData.verificationStatus === 'Verified' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                 }`}>
                   Status: {formData.verificationStatus || 'Pending'}
                 </span>
                 {formData.verificationStatus !== 'Verified' && (
                   <button className="text-sm text-blue-600 hover:underline">Verify Now</button>
                 )}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 cursor-pointer">
                    <span className="text-3xl">🆔</span>
                    <p className="text-sm font-medium text-slate-700 mt-2">Upload National ID (Front)</p>
                 </div>
                 <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-50 cursor-pointer">
                    <span className="text-3xl">🤳</span>
                    <p className="text-sm font-medium text-slate-700 mt-2">Take Live Selfie</p>
                 </div>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded">
                Identity verification is required to prevent fraud and ensure the safety of the national blood supply chain.
              </p>
            </div>
          )}

          {/* 4. HEALTH */}
          {activeTab === 'health' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Health & Donation</h3>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Donation Facility</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2">
                       <option>Kenyatta National Hospital</option>
                       <option>Aga Khan University Hospital</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Medical Conditions</label>
                    <textarea 
                      value={formData.healthConditions}
                      onChange={e => handleChange('healthConditions', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 h-24" 
                    />
                 </div>
                 <div className="flex items-center justify-between p-3 bg-slate-50 rounded border border-slate-200">
                    <span className="text-sm text-slate-700">Organ Donation Opt-In (Optional)</span>
                    <input type="checkbox" className="w-4 h-4 text-red-600" />
                 </div>
              </div>
            </div>
          )}

          {/* 5. PRIVACY */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Privacy Controls</h3>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Profile Visibility</label>
                    <select 
                      value={formData.privacySettings?.profileVisibility}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2"
                    >
                       <option value="Public">Public (Allow blood requests)</option>
                       <option value="EmergencyOnly">Emergency Only (Recommended)</option>
                       <option value="Private">Private (Hidden)</option>
                    </select>
                 </div>
                 <div className="space-y-3 pt-2">
                    <label className="flex items-center gap-3">
                       <input type="checkbox" checked={formData.privacySettings?.dataSharing.analytics} className="w-4 h-4 text-blue-600" />
                       <span className="text-sm text-slate-700">Allow anonymized data for national health analytics</span>
                    </label>
                    <label className="flex items-center gap-3">
                       <input type="checkbox" checked={formData.privacySettings?.dataSharing.research} className="w-4 h-4 text-blue-600" />
                       <span className="text-sm text-slate-700">Allow sharing with medical research organizations</span>
                    </label>
                 </div>
                 <button className="text-red-600 text-sm font-bold hover:underline mt-4">Download My Data (GDPR/DPA Compliant)</button>
              </div>
            </div>
          )}

          {/* 6. NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Notification Preferences</h3>
              <div className="grid md:grid-cols-2 gap-8">
                 <div>
                    <h4 className="text-sm font-bold text-slate-700 mb-3 uppercase">Channels</h4>
                    <div className="space-y-2">
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Email Alerts</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.channels.email} className="w-4 h-4" />
                       </label>
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">SMS Alerts</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.channels.sms} className="w-4 h-4" />
                       </label>
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Push Notifications</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.channels.app} className="w-4 h-4" />
                       </label>
                    </div>
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-slate-700 mb-3 uppercase">Alert Types</h4>
                    <div className="space-y-2">
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Test Results</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.types.testResults} className="w-4 h-4" />
                       </label>
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Appointments</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.types.appointments} className="w-4 h-4" />
                       </label>
                       <label className="flex items-center justify-between">
                          <span className="text-sm text-slate-600">Emergency Appeals</span>
                          <input type="checkbox" checked={formData.notificationPreferences?.types.bloodNeeds} className="w-4 h-4" />
                       </label>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {/* 7. SYSTEM */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">System & Support</h3>
              <div className="space-y-3">
                 <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded border border-slate-200 text-sm font-medium text-slate-700">
                    View Terms & Conditions
                 </button>
                 <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded border border-slate-200 text-sm font-medium text-slate-700">
                    Data Privacy Policy
                 </button>
                 <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded border border-slate-200 text-sm font-medium text-slate-700">
                    Report a Technical Problem
                 </button>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6">
                 <button className="text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-2 rounded text-sm font-bold w-full sm:w-auto">
                    Delete My Account
                 </button>
                 <p className="text-xs text-slate-400 mt-2">Permanently deletes your profile. Medical records will be retained anonymously for auditing.</p>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
             <button 
               onClick={handleSave}
               disabled={loading}
               className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 disabled:opacity-50 shadow-lg"
             >
               {loading ? 'Saving Changes...' : 'Save Changes'}
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};