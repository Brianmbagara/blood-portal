
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { DonorDashboard } from './pages/DonorDashboard';
import { FacilityDashboard } from './pages/FacilityDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { RegulatorDashboard } from './pages/RegulatorDashboard';
import { SponsorDashboard } from './pages/SponsorDashboard';
import { SupportDashboard } from './pages/SupportDashboard';
import { UserProfile } from './pages/UserProfile';
// Import New Donor Pages
import { 
  DonorHistory, 
  BlockchainViewer, 
  FacilityLocator, 
  BookAppointment, 
  DonationReminders, 
  RequestBlood, 
  ConfirmPage,
  BloodProfile,
  TestResults,
  DonorNotifications,
  DonorSupport
} from './pages/DonorPortal';

import { User, UserRole, DonationRecord, DonorProfile, Facility, Campaign, SupportTicket, RegulatoryLog, SystemLog } from './types';
import { ApiService } from './services/api';

// Placeholder Component for New Routes
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="text-center py-20 animate-fade-in">
    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
      <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    </div>
    <h2 className="text-3xl font-bold text-slate-800 mb-3">{title}</h2>
    <p className="text-slate-500 max-w-md mx-auto mb-8">
      This module is part of the updated system specifications. The backend API is ready to be connected.
    </p>
    <div className="inline-block px-4 py-2 bg-slate-100 rounded text-slate-600 text-sm font-mono border border-slate-200">
      Status: PENDING_INTEGRATION
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoading, setIsLoading] = useState(false);
  
  // App State - now fetched from "Database"
  const [records, setRecords] = useState<DonationRecord[]>([]);
  const [donors, setDonors] = useState<DonorProfile[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [regLogs, setRegLogs] = useState<RegulatoryLog[]>([]);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([]);

  // Initial Data Load (Simulating App Initialization)
  useEffect(() => {
    // In a real app, check for session token here.
  }, []);

  const refreshData = async (role: UserRole, userId?: string) => {
    setIsLoading(true);
    try {
      if (role === UserRole.PUBLIC && userId) {
        // SECURE: Fetch only my records
        const myRecords = await ApiService.donor.getMyRecords((currentUser as any)?.donorId || 'DNR-KE-245671'); // fallback for mock
        setRecords(myRecords);
      } else if (role === UserRole.FACILITY) {
        const d = await ApiService.facility.getDonors();
        setDonors(d);
      } else if (role === UserRole.ADMIN) {
        const f = await ApiService.admin.getAllFacilities();
        const r = await ApiService.admin.getAllRecords();
        const logs = await ApiService.admin.getSystemLogs();
        setFacilities(f);
        setRecords(r);
        setSystemLogs(logs);
      } else if (role === UserRole.REGULATOR) {
        const f = await ApiService.admin.getAllFacilities(); // Re-use admin fetch for transparency
        const l = await ApiService.regulator.getLogs();
        setFacilities(f);
        setRegLogs(l);
      } else if (role === UserRole.SPONSOR) {
        const c = await ApiService.sponsor.getCampaigns();
        const r = await ApiService.admin.getAllRecords(); // Sponsors see anonymized aggregates
        setCampaigns(c);
        setRecords(r);
      } else if (role === UserRole.SUPPORT) {
        const t = await ApiService.support.getTickets();
        setTickets(t);
      }
    } catch (e) {
      console.error("Data fetch error", e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (role: UserRole) => {
    setIsLoading(true);
    try {
      const user = await ApiService.auth.login(role);
      setCurrentUser(user);
      
      // Route based on role to main dashboard
      switch(role) {
        case UserRole.PUBLIC:
          setCurrentPage('donor-dashboard');
          await refreshData(role, user.id);
          break;
        case UserRole.FACILITY:
          setCurrentPage('facility-dashboard');
          await refreshData(role);
          break;
        case UserRole.ADMIN:
          setCurrentPage('admin-dashboard');
          await refreshData(role);
          break;
        case UserRole.REGULATOR:
          setCurrentPage('regulator-dashboard');
          await refreshData(role);
          break;
        case UserRole.SPONSOR:
          setCurrentPage('sponsor-dashboard');
          await refreshData(role);
          break;
        case UserRole.SUPPORT:
          setCurrentPage('support-dashboard');
          await refreshData(role);
          break;
      }
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: Omit<DonorProfile, 'id' | 'role' | 'donorId' | 'bloodType' | 'location'>) => {
    try {
      const newUser = await ApiService.auth.register(data);
      setCurrentUser(newUser);
      setCurrentPage('donor-dashboard');
      await refreshData(UserRole.PUBLIC, newUser.id);
    } catch (e) {
      throw e; 
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
    setRecords([]); 
    setDonors([]);
  };

  // --- Handlers wrapping API Calls ---
  const handleAddRecord = async (newRecord: Omit<DonationRecord, 'id' | 'status'>) => {
    await ApiService.facility.createRecord(newRecord);
    alert("Record uploaded successfully.");
  };

  const handleVerifyRecord = async (recordId: string) => {
    await ApiService.donor.verifyRecord(recordId);
    if (currentUser) refreshData(currentUser.role, currentUser.id);
  };

  const handleDisputeRecord = async (recordId: string) => {
    await ApiService.donor.disputeRecord(recordId);
    if (currentUser) refreshData(currentUser.role, currentUser.id);
  };

  const handleCreateFacility = async (facility: Facility) => {
    await ApiService.admin.createFacility(facility);
    if (currentUser) refreshData(currentUser.role);
  };

  const handleUpdateFacilityStatus = async (id: string, status: Facility['status']) => {
    if (!currentUser) return;
    await ApiService.regulator.updateFacilityStatus(id, status, currentUser.id);
    refreshData(currentUser.role);
  };

  const handleAddCampaign = async (newCamp: Omit<Campaign, 'id' | 'status' | 'impact'>) => {
    await ApiService.sponsor.createCampaign(newCamp);
    refreshData(UserRole.SPONSOR);
  };

  const handleResolveTicket = async (id: string) => {
    await ApiService.support.resolveTicket(id);
    refreshData(UserRole.SUPPORT);
  };

  // MFA Handler
  const handleToggleMfa = async (enabled: boolean) => {
    if (!currentUser) return;
    try {
      const updatedUser = await ApiService.auth.toggleMfa(currentUser.id, enabled);
      setCurrentUser(updatedUser);
      alert(`Two-factor authentication ${enabled ? 'enabled' : 'disabled'} successfully.`);
    } catch (error) {
      console.error(error);
      alert("Failed to update security settings.");
    }
  };

  // Render logic with Placeholder for deep links
  const renderPage = () => {
    if (isLoading && !currentUser) return <div className="flex h-screen justify-center items-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div></div>;

    // Direct Mappings
    if (currentPage === 'landing') return <Landing onLogin={handleLogin} onRegister={handleRegister} />;
    
    if (!currentUser) return <Landing onLogin={handleLogin} onRegister={handleRegister} />;

    // Profile & Settings Routes (Shared)
    if (currentPage.includes('-profile') && !currentPage.includes('donor-profile-') || currentPage.includes('-settings')) {
      return <UserProfile user={currentUser} onToggleMfa={handleToggleMfa} />;
    }

    // --- DONOR PORTAL ROUTES ---
    if (currentUser.role === UserRole.PUBLIC) {
      const donor = currentUser as DonorProfile;
      if (currentPage === 'donor-dashboard') return <DonorDashboard user={donor} records={records} onVerify={handleVerifyRecord} onDispute={handleDisputeRecord} isLoading={isLoading} />;
      if (currentPage === 'donor-profile-history') return <DonorHistory user={donor} />;
      if (currentPage === 'donor-profile-chain') return <BlockchainViewer />;
      if (currentPage === 'donor-plan-map') return <FacilityLocator user={donor} />;
      if (currentPage === 'donor-plan-book') return <BookAppointment user={donor} />;
      if (currentPage === 'donor-plan-remind') return <DonationReminders user={donor} />;
      if (currentPage === 'donor-plan-emergency') return <RequestBlood user={donor} isEmergency={true} />;
      if (currentPage === 'donor-plan-request') return <RequestBlood user={donor} isEmergency={false} />;
      if (currentPage === 'donor-verify-results') return <ConfirmPage user={donor} type="Test" />;
      if (currentPage === 'donor-verify-donation') return <ConfirmPage user={donor} type="Donation" />;
      if (currentPage === 'donor-profile-type') return <BloodProfile user={donor} />;
      if (currentPage === 'donor-profile-results') return <TestResults user={donor} />;
      if (currentPage === 'donor-notifications') return <DonorNotifications user={donor} />;
      if (currentPage === 'donor-support') return <DonorSupport user={donor} />;
    }

    // Main Dashboards
    if (currentPage === 'facility-dashboard') return <FacilityDashboard user={currentUser} donors={donors} onAddRecord={handleAddRecord} />;
    if (currentPage === 'admin-dashboard') return <AdminDashboard records={records} facilities={facilities} logs={systemLogs} onCreateFacility={handleCreateFacility} />;
    if (currentPage === 'regulator-dashboard') return <RegulatorDashboard facilities={facilities} logs={regLogs} onUpdateFacilityStatus={handleUpdateFacilityStatus} />;
    if (currentPage === 'sponsor-dashboard') return <SponsorDashboard campaigns={campaigns} records={records} onAddCampaign={handleAddCampaign} />;
    if (currentPage === 'support-dashboard') return <SupportDashboard tickets={tickets} onResolveTicket={handleResolveTicket} />;

    // Fallback for new deep links from sidebar
    const title = currentPage.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return <PlaceholderPage title={title} />;
  };

  return (
    <Layout 
      currentUser={currentUser} 
      onLogout={handleLogout} 
      onNavigate={setCurrentPage}
      currentPage={currentPage}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;
