import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: User | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

interface MenuItem {
  label: string;
  id: string;
  icon?: React.ReactNode;
}

interface MenuSection {
  category: string;
  items: MenuItem[];
}

// Icons
const Icons = {
  Dashboard: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Users: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Facility: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  Blood: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
  Report: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  Security: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
  Support: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Blockchain: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Notification: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>,
  Settings: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
};

// Menu Configurations
const MENU_CONFIG: Record<string, MenuSection[]> = {
  [UserRole.ADMIN]: [
    { category: 'ADMIN MENU', items: [{ label: 'Dashboard', id: 'admin-dashboard', icon: Icons.Dashboard }] },
    { category: 'User Management', items: [
      { label: 'View All Users', id: 'admin-users-all', icon: Icons.Users },
      { label: 'Add User', id: 'admin-users-add', icon: Icons.Users },
      { label: 'Edit User', id: 'admin-users-edit', icon: Icons.Users },
      { label: 'Deactivate/Activate', id: 'admin-users-status', icon: Icons.Security }
    ]},
    { category: 'Facility Management', items: [
      { label: 'All Facilities', id: 'admin-facilities-all', icon: Icons.Facility },
      { label: 'Register New Facility', id: 'admin-facilities-new', icon: Icons.Facility },
      { label: 'License & Compliance', id: 'admin-facilities-license', icon: Icons.Report },
      { label: 'Facility Activity Logs', id: 'admin-facilities-logs', icon: Icons.Report }
    ]},
    { category: 'Donor Management', items: [
      { label: 'Donor Registry', id: 'admin-donors-registry', icon: Icons.Users },
      { label: 'Pending Verifications', id: 'admin-donors-pending', icon: Icons.Users },
      { label: 'Donor Activity Logs', id: 'admin-donors-logs', icon: Icons.Report }
    ]},
    { category: 'Blood Inventory', items: [
      { label: 'National Inventory', id: 'admin-inventory-national', icon: Icons.Blood },
      { label: 'Facility Inventory', id: 'admin-inventory-facility', icon: Icons.Blood },
      { label: 'Blockchain Ledger', id: 'admin-inventory-blockchain', icon: Icons.Blockchain }
    ]},
    { category: 'Anomaly Detection', items: [
      { label: 'Flagged Activities', id: 'admin-anomaly-flagged', icon: Icons.Security },
      { label: 'Risk Score Center', id: 'admin-anomaly-risk', icon: Icons.Report },
    ]},
    { category: 'System Security', items: [
      { label: 'Admin Access Logs', id: 'admin-logs-access', icon: Icons.Security },
      { label: 'Break-glass Requests', id: 'admin-logs-breakglass', icon: Icons.Security },
      { label: 'Privileged Actions', id: 'admin-logs-privileged', icon: Icons.Security }
    ]},
    { category: 'General', items: [
      { label: 'Notifications Center', id: 'admin-notifications', icon: Icons.Notification },
      { label: 'Reports & Analytics', id: 'admin-reports', icon: Icons.Report },
      { label: 'Settings', id: 'admin-settings', icon: Icons.Settings },
      { label: 'Admin Profile', id: 'admin-profile', icon: Icons.Users }
    ]}
  ],
  [UserRole.FACILITY]: [
    { category: 'FACILITY MENU', items: [{ label: 'Dashboard', id: 'facility-dashboard', icon: Icons.Dashboard }] },
    { category: 'Donor Processing', items: [
      { label: 'Verify Donor Identity', id: 'facility-donor-verify', icon: Icons.Users },
      { label: 'Pre-Test Registration', id: 'facility-donor-pretest', icon: Icons.Report },
      { label: 'Enter Test Results', id: 'facility-donor-results', icon: Icons.Blood },
      { label: 'Upload Supporting Files', id: 'facility-donor-upload', icon: Icons.Report },
      { label: 'Update Confirmation', id: 'facility-donor-confirm', icon: Icons.Report }
    ]},
    { category: 'Blood Inventory', items: [
      { label: 'Facility Inventory', id: 'facility-inventory', icon: Icons.Blood },
      { label: 'Add New Blood Bag', id: 'facility-inventory-add', icon: Icons.Blood },
      { label: 'Bag Lifecycle (Chain)', id: 'facility-inventory-chain', icon: Icons.Blockchain }
    ]},
    { category: 'Appointments', items: [
      { label: 'Schedule Donor', id: 'facility-appts-schedule', icon: Icons.Users },
      { label: 'Upcoming Appointments', id: 'facility-appts-upcoming', icon: Icons.Dashboard },
      { label: 'Completed Visits', id: 'facility-appts-completed', icon: Icons.Report }
    ]},
    { category: 'Compliance', items: [
      { label: 'Licensing Status', id: 'facility-compliance-license', icon: Icons.Security },
      { label: 'Internal Audit Trail', id: 'facility-compliance-audit', icon: Icons.Report }
    ]},
    { category: 'General', items: [
       { label: 'Notifications', id: 'facility-notifications', icon: Icons.Notification },
       { label: 'Staff Accounts', id: 'facility-staff', icon: Icons.Users },
       { label: 'Support (Raise Ticket)', id: 'facility-support-ticket', icon: Icons.Support },
       { label: 'Facility Profile', id: 'facility-profile', icon: Icons.Settings }
    ]}
  ],
  [UserRole.PUBLIC]: [
    { category: 'DONOR MENU', items: [{ label: 'Dashboard', id: 'donor-dashboard', icon: Icons.Dashboard }] },
    { category: 'My Blood Profile', items: [
      { label: 'Blood Type', id: 'donor-profile-type', icon: Icons.Blood },
      { label: 'Test Results', id: 'donor-profile-results', icon: Icons.Report },
      { label: 'Donation History', id: 'donor-profile-history', icon: Icons.Report },
      { label: 'Blockchain Bag Viewer', id: 'donor-profile-chain', icon: Icons.Blockchain }
    ]},
    { category: 'Donation Planning', items: [
      { label: 'Find Nearby Facility', id: 'donor-plan-map', icon: Icons.Facility },
      { label: 'Book Appointment', id: 'donor-plan-book', icon: Icons.Dashboard },
      { label: 'Donation Reminders', id: 'donor-plan-remind', icon: Icons.Support },
      { label: 'Emergency Requests', id: 'donor-plan-emergency', icon: Icons.Security },
      { label: 'Request Blood', id: 'donor-plan-request', icon: Icons.Blood },
      { label: 'View Available Donors', id: 'donor-plan-available', icon: Icons.Users }
    ]},
    { category: 'Credibility', items: [
      { label: 'Confirm Test Results', id: 'donor-verify-results', icon: Icons.Security },
      { label: 'Confirm Donation', id: 'donor-verify-donation', icon: Icons.Security }
    ]},
    { category: 'General', items: [
      { label: 'Notifications', id: 'donor-notifications', icon: Icons.Notification },
      { label: 'Support (Raise Ticket)', id: 'donor-support', icon: Icons.Support },
      { label: 'My Account Settings', id: 'donor-settings', icon: Icons.Settings }
    ]}
  ],
  [UserRole.REGULATOR]: [
    { category: 'REGULATOR MENU', items: [{ label: 'Dashboard', id: 'regulator-dashboard', icon: Icons.Dashboard }] },
    { category: 'Facility Oversight', items: [
      { label: 'All Facilities', id: 'regulator-facility-all', icon: Icons.Facility },
      { label: 'Compliance Scores', id: 'regulator-facility-compliance', icon: Icons.Report },
      { label: 'Audit Readiness', id: 'regulator-facility-audit', icon: Icons.Security },
      { label: 'License Management', id: 'regulator-facility-license', icon: Icons.Report }
    ]},
    { category: 'Investigations', items: [
      { label: 'Active Investigations', id: 'regulator-investigation-active', icon: Icons.Security },
      { label: 'Suspicious Activity', id: 'regulator-investigation-suspicious', icon: Icons.Security },
      { label: 'Multi-Approval Requests', id: 'regulator-investigation-approval', icon: Icons.Users }
    ]},
    { category: 'National Inventory', items: [
      { label: 'Blood Stock Overview', id: 'regulator-inventory-stock', icon: Icons.Blood },
      { label: 'Trends & Forecasting', id: 'regulator-inventory-trends', icon: Icons.Dashboard },
      { label: 'Blockchain Ledger', id: 'regulator-inventory-chain', icon: Icons.Blockchain }
    ]},
    { category: 'General', items: [
      { label: 'Reports & Exports', id: 'regulator-reports', icon: Icons.Report },
      { label: 'Notifications', id: 'regulator-notifications', icon: Icons.Notification },
      { label: 'Regulator Team', id: 'regulator-team', icon: Icons.Users },
      { label: 'Regulator Profile', id: 'regulator-profile', icon: Icons.Settings }
    ]}
  ],
  [UserRole.SPONSOR]: [
    { category: 'SPONSOR MENU', items: [{ label: 'Dashboard', id: 'sponsor-dashboard', icon: Icons.Dashboard }] },
    { category: 'Campaign Management', items: [
      { label: 'Create Campaign', id: 'sponsor-campaign-create', icon: Icons.Dashboard },
      { label: 'View Campaigns', id: 'sponsor-campaign-view', icon: Icons.Dashboard },
      { label: 'Budget Allocation', id: 'sponsor-campaign-budget', icon: Icons.Report }
    ]},
    { category: 'Analytics', items: [
      { label: 'Donation Trends', id: 'sponsor-analytics-trends', icon: Icons.Dashboard },
      { label: 'Facility Impact', id: 'sponsor-analytics-impact', icon: Icons.Facility },
      { label: 'Anonymized Insights', id: 'sponsor-analytics-insights', icon: Icons.Users }
    ]},
    { category: 'Collaboration', items: [
      { label: 'Partner Facilities', id: 'sponsor-collab-facilities', icon: Icons.Facility },
      { label: 'Announcements', id: 'sponsor-collab-announce', icon: Icons.Support },
      { label: 'Documents & Reports', id: 'sponsor-collab-docs', icon: Icons.Report }
    ]},
    { category: 'General', items: [
      { label: 'Notifications', id: 'sponsor-notifications', icon: Icons.Notification },
      { label: 'Sponsor Team', id: 'sponsor-team', icon: Icons.Users },
      { label: 'Sponsor Profile', id: 'sponsor-profile', icon: Icons.Settings }
    ]}
  ],
  [UserRole.SUPPORT]: [
    { category: 'SUPPORT MENU', items: [{ label: 'Dashboard', id: 'support-dashboard', icon: Icons.Dashboard }] },
    { category: 'Tickets Management', items: [
      { label: 'All Tickets', id: 'support-tickets-all', icon: Icons.Support },
      { label: 'Pending Tickets', id: 'support-tickets-pending', icon: Icons.Support },
      { label: 'Escalated Cases', id: 'support-tickets-escalated', icon: Icons.Security }
    ]},
    { category: 'User Assistance', items: [
      { label: 'Search User', id: 'support-user-search', icon: Icons.Users },
      { label: 'Reset Account', id: 'support-user-reset', icon: Icons.Security },
      { label: 'Unlock User', id: 'support-user-unlock', icon: Icons.Security }
    ]},
    { category: 'Facility Diagnostics', items: [
      { label: 'System Errors', id: 'support-facility-errors', icon: Icons.Report },
      { label: 'Facility Status', id: 'support-facility-status', icon: Icons.Facility }
    ]},
    { category: 'Internal', items: [
      { label: 'Knowledge Base', id: 'support-kb', icon: Icons.Report },
      { label: 'Internal Comms', id: 'support-comms', icon: Icons.Support },
      { label: 'Support Staff', id: 'support-staff', icon: Icons.Users },
      { label: 'Audits & Logs', id: 'support-audits', icon: Icons.Security },
      { label: 'Support Profile', id: 'support-profile', icon: Icons.Settings }
    ]}
  ]
};

export const Layout: React.FC<LayoutProps> = ({ children, currentUser, onLogout, onNavigate, currentPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If no user is logged in, show a minimal Landing Page Header
  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center cursor-pointer" onClick={() => onNavigate('landing')}>
                 <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold mr-2">🩸</div>
                 <span className="font-bold text-xl text-slate-800 tracking-tight">NBMTS Kenya</span>
              </div>
              {/* Removed top navigation buttons */}
            </div>
          </div>
        </nav>
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="bg-white border-t border-slate-200 py-6">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500">
            <p>© 2024 NBMTS Kenya. Govt of Kenya.</p>
          </div>
        </footer>
      </div>
    );
  }

  // Authenticated Layout: Sidebar + Content Area
  const menus = MENU_CONFIG[currentUser.role] || [];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-slate-900 text-slate-300 transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static flex-shrink-0
      `}>
        <div className="flex items-center h-16 px-6 bg-slate-950 text-white font-bold text-xl tracking-tight">
          <span className="text-red-500 mr-2">🩸</span> NBMTS
        </div>
        
        <div className="overflow-y-auto h-[calc(100vh-4rem)] pb-8 scrollbar-thin scrollbar-thumb-slate-700">
          <div className="px-4 py-4">
             <div className="mb-6 px-2 flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-200 font-bold border border-slate-700">
                 {currentUser.name.charAt(0)}
               </div>
               <div className="overflow-hidden">
                 <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
                 <p className="text-xs text-slate-500 uppercase truncate">{currentUser.role}</p>
               </div>
             </div>

             <nav className="space-y-6">
               {menus.map((section, idx) => (
                 <div key={idx}>
                   <h3 className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                     {section.category}
                   </h3>
                   <div className="space-y-1">
                     {section.items.map((item) => (
                       <button
                         key={item.id}
                         onClick={() => {
                           onNavigate(item.id);
                           setMobileMenuOpen(false);
                         }}
                         className={`w-full flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors group
                           ${currentPage === item.id 
                             ? 'bg-red-600 text-white' 
                             : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                           }`}
                       >
                         <span className={`mr-3 flex-shrink-0 ${currentPage === item.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                           {item.icon}
                         </span>
                         {item.label}
                       </button>
                     ))}
                   </div>
                 </div>
               ))}
               
               {/* Logout Button */}
               <div className="pt-4 mt-4 border-t border-slate-800">
                 <button
                   onClick={onLogout}
                   className="w-full flex items-center px-2 py-2 text-sm font-medium rounded-md text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors"
                 >
                   <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                   Sign Out
                 </button>
               </div>
             </nav>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Mobile Header */}
        <header className="bg-white border-b border-slate-200 lg:hidden flex items-center justify-between px-4 h-16 flex-shrink-0">
          <div className="flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="text-slate-500 hover:text-slate-700 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <span className="ml-3 font-bold text-slate-800">NBMTS Portal</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold text-xs">
            {currentUser.name.charAt(0)}
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};