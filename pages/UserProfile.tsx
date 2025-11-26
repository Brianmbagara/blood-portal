
import React, { useState } from 'react';
import { User, UserRole, DonorProfile } from '../types';

interface UserProfileProps {
  user: User;
  onToggleMfa: (enabled: boolean) => Promise<void>;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onToggleMfa }) => {
  const [showMfaModal, setShowMfaModal] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleMfaAction = async () => {
    // If enabling, show modal first
    if (!user.mfaEnabled) {
      setShowMfaModal(true);
      setError('');
      setVerificationCode('');
    } else {
      // If disabling, confirm and act
      if (window.confirm('Are you sure you want to disable Two-Factor Authentication? This will lower your account security.')) {
        setIsLoading(true);
        try {
          await onToggleMfa(false);
        } catch (e) {
          alert("Failed to disable MFA");
        } finally {
          setIsLoading(false);
        }
      }
    }
  };

  const verifyAndEnableMfa = async () => {
    if (verificationCode.length !== 6) {
      setError("Please enter a valid 6-digit code.");
      return;
    }
    
    setIsLoading(true);
    try {
      // Simulate verification check
      if (verificationCode === '123456') { // Mock valid code
         await onToggleMfa(true);
         setShowMfaModal(false);
      } else {
         setError("Invalid verification code. Try '123456' for demo.");
      }
    } catch (e) {
      setError("System error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800">Account Settings & Profile</h2>

      {/* Profile Details Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="font-bold text-slate-700">Personal Information</h3>
        </div>
        <div className="p-6 grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
            <p className="text-slate-900 font-medium text-lg">{user.name}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
            <p className="text-slate-900 font-medium text-lg">{user.email}</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">User Role</label>
            <span className="inline-block px-2 py-1 bg-slate-100 rounded text-sm font-semibold text-slate-700">{user.role}</span>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">System ID</label>
            <p className="text-slate-900 font-mono">{user.id}</p>
          </div>

          {/* Donor Specific Fields */}
          {user.role === UserRole.PUBLIC && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Donor ID</label>
                <p className="text-slate-900 font-mono text-lg">{(user as DonorProfile).donorId}</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Blood Type</label>
                <p className="text-red-600 font-bold text-lg">{(user as DonorProfile).bloodType || 'Pending Test'}</p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Location</label>
                <p className="text-slate-900">{(user as DonorProfile).location}</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Security Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
         <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            <h3 className="font-bold text-slate-700">Security Settings</h3>
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900">Two-Factor Authentication (MFA)</h4>
              <p className="text-sm text-slate-500 mt-1 max-w-lg">
                Secure your account by requiring a code from your authenticator app (Google Auth, Authy) when logging in.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className={`text-sm font-bold ${user.mfaEnabled ? 'text-green-600' : 'text-slate-400'}`}>
                {user.mfaEnabled ? 'Enabled' : 'Disabled'}
              </span>
              <button
                onClick={handleMfaAction}
                disabled={isLoading}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                  user.mfaEnabled ? 'bg-green-600' : 'bg-slate-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    user.mfaEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MFA Setup Modal */}
      {showMfaModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center">
               <h3 className="font-bold text-slate-800">Setup Authenticator</h3>
               <button onClick={() => setShowMfaModal(false)} className="text-slate-400 hover:text-slate-600">
                 <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
             </div>
             
             <div className="p-6 text-center space-y-6">
               <div className="mx-auto w-48 h-48 bg-slate-100 rounded-lg flex items-center justify-center border-2 border-slate-200">
                 <svg className="w-32 h-32 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                   <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 6a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zm0 6a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2z" clipRule="evenodd" />
                 </svg>
                 {/* In real app: <img src={qrCodeUrl} /> */}
               </div>
               
               <p className="text-sm text-slate-600">
                 Scan this QR code with your Authenticator App (like Google Authenticator).
                 <br/><span className="text-xs text-slate-400 mt-2 block">(Mock QR Code for Demo)</span>
               </p>

               <div className="text-left">
                 <label className="block text-sm font-bold text-slate-700 mb-1">Enter 6-digit Code</label>
                 <input 
                    type="text" 
                    maxLength={6}
                    placeholder="123456"
                    className="w-full text-center text-2xl tracking-widest border border-slate-300 rounded-lg py-2 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ''))}
                 />
                 {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
               </div>

               <button 
                 onClick={verifyAndEnableMfa}
                 disabled={isLoading || verificationCode.length !== 6}
                 className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors"
               >
                 {isLoading ? 'Verifying...' : 'Verify & Enable'}
               </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};