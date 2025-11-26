
import { User, UserRole, DonationRecord, DonorProfile, Facility, Campaign, SupportTicket, RegulatoryLog, RecordStatus, BloodType, SystemLog, Appointment, BloodRequest, BlockchainData, Notification } from '../types';

// --- MOCK DATABASE (In-Memory Simulation) ---

// Initial Mutable Data
let USERS: User[] = [
  { id: 'admin1', name: 'Dr. Admin', email: 'admin@nbmts.go.ke', role: UserRole.ADMIN, mfaEnabled: true },
  { id: 'reg1', name: 'Gov. Regulator', email: 'audit@nbmts.go.ke', role: UserRole.REGULATOR, mfaEnabled: true },
  { id: 'spon1', name: 'Global Health NGO', email: 'contact@ngo.org', role: UserRole.SPONSOR, mfaEnabled: false },
  { id: 'sup1', name: 'Tech Support Agent', email: 'help@nbmts.go.ke', role: UserRole.SUPPORT, mfaEnabled: true },
  { id: 'f1', name: 'Kenyatta National Hospital', email: 'hospital@nbmts.go.ke', role: UserRole.FACILITY, facilityId: 'f1', mfaEnabled: false }
];

let DONORS: DonorProfile[] = [
  { 
    id: 'u1', 
    name: 'John Doe', 
    username: 'johndoe',
    email: 'john@example.com', 
    role: UserRole.PUBLIC, 
    donorId: 'DNR-KE-245671', 
    nationalId: '12345678', 
    dob: '1990-01-01', 
    gender: 'Male', 
    county: 'Nairobi',
    subCounty: 'Westlands',
    phone: '0700000000', 
    physicalAddress: '123 Moi Ave',
    location: 'Nairobi', 
    bloodType: BloodType.O_POS,
    bloodGroup: 'O',
    rhesusFactor: '+',
    healthConditions: 'None',
    pastSurgeries: 'Appendectomy 2010',
    medications: 'None',
    donationHistory: 'Regular donor',
    height: 175,
    weight: 70,
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Sister',
      phone: '0711000000'
    },
    consents: {
      dataPrivacy: true,
      medicalTesting: true,
      termsAccepted: true
    },
    mfaEnabled: false
  },
  { 
    id: 'u2', 
    name: 'Jane Smith', 
    username: 'janesmith',
    email: 'jane@example.com', 
    role: UserRole.PUBLIC, 
    donorId: 'DNR-KE-888444', 
    nationalId: '87654321', 
    dob: '1995-05-20', 
    gender: 'Female', 
    county: 'Mombasa',
    subCounty: 'Nyali',
    phone: '0711111111', 
    physicalAddress: '45 Beach Rd',
    location: 'Mombasa', 
    bloodType: BloodType.A_NEG,
    bloodGroup: 'A',
    rhesusFactor: '-',
    healthConditions: 'None',
    pastSurgeries: 'None',
    medications: 'None',
    donationHistory: 'First time',
    height: 165,
    weight: 60,
    emergencyContact: {
      name: 'Bob Smith',
      relationship: 'Father',
      phone: '0722000000'
    },
    consents: {
      dataPrivacy: true,
      medicalTesting: true,
      termsAccepted: true
    },
    mfaEnabled: true 
  },
];

let FACILITIES: Facility[] = [
  { 
    id: 'f1', 
    name: 'Kenyatta National Hospital', 
    location: 'Nairobi', 
    isVerified: true, 
    status: 'Active', 
    licenseExpiry: '2025-12-31', 
    rating: 4.8,
    coordinates: { lat: -1.3020, lng: 36.8070 }
  },
  { 
    id: 'f2', 
    name: 'Aga Khan University Hospital', 
    location: 'Nairobi', 
    isVerified: true, 
    status: 'Active', 
    licenseExpiry: '2025-10-15', 
    rating: 4.9,
    coordinates: { lat: -1.2610, lng: 36.8240 }
  },
  { 
    id: 'f3', 
    name: 'Coast General', 
    location: 'Mombasa', 
    isVerified: true, 
    status: 'Suspended', 
    licenseExpiry: '2024-05-20', 
    rating: 3.5,
    coordinates: { lat: -4.0435, lng: 39.6682 }
  },
  { 
    id: 'f4', 
    name: 'Moi Teaching Referral', 
    location: 'Eldoret', 
    isVerified: true, 
    status: 'Active', 
    licenseExpiry: '2025-11-20', 
    rating: 4.7,
    coordinates: { lat: 0.5143, lng: 35.2698 }
  },
];

let RECORDS: DonationRecord[] = [
  { id: 'r1', donorId: 'DNR-KE-245671', donorName: 'John Doe', facilityId: 'f1', facilityName: 'Kenyatta National Hospital', date: '2023-10-15', type: 'Whole Blood', status: RecordStatus.VERIFIED, bagId: 'BAG-2023-X99', blockchainHash: '0x3a1...f9', bloodTypeResult: BloodType.O_POS, bloodPressure: '120/80', pulse: 72, weight: 70 },
  { id: 'r2', donorId: 'DNR-KE-245671', donorName: 'John Doe', facilityId: 'f2', facilityName: 'Aga Khan University Hospital', date: '2024-01-10', type: 'Whole Blood', status: RecordStatus.VERIFIED, bagId: 'BAG-2024-A12', blockchainHash: '0x8b2...c1', bloodTypeResult: BloodType.O_POS, bloodPressure: '118/78', pulse: 70, weight: 71 },
  { id: 'r3', donorId: 'DNR-KE-888444', donorName: 'Jane Smith', facilityId: 'f1', facilityName: 'Kenyatta National Hospital', date: '2024-02-20', type: 'Platelets', status: RecordStatus.PENDING, bloodPressure: '110/70', pulse: 75, weight: 60 },
];

let CAMPAIGNS: Campaign[] = [
  { id: 'c1', sponsorId: 'spon1', name: 'Nairobi Red Drive', budget: 5000000, startDate: '2024-03-01', endDate: '2024-03-31', status: 'Active', impact: 1240 },
  { id: 'c2', sponsorId: 'spon1', name: 'Coast Emergency Fund', budget: 2000000, startDate: '2024-01-01', endDate: '2024-01-15', status: 'Completed', impact: 850 },
];

let TICKETS: SupportTicket[] = [
  { id: 't1', userId: 'u1', userName: 'John Doe', subject: 'Cannot reset password', description: 'I have tried the link 3 times.', status: 'Open', priority: 'Medium', createdAt: '2024-03-10' },
  { id: 't2', userId: 'f1', userName: 'Kenyatta Admin', subject: 'Upload failure', description: 'Batch upload #442 failed.', status: 'Resolved', priority: 'High', createdAt: '2024-03-08' },
];

let NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'u1', title: 'Donation Verified', message: 'Your donation at KNH on 2023-10-15 has been verified.', date: '2023-10-16', read: false, type: 'SUCCESS' },
  { id: 'n2', userId: 'u1', title: 'Urgent Appeal', message: 'O+ blood needed at Coast General. Please donate if near.', date: '2024-03-10', read: false, type: 'ALERT' },
];

let REG_LOGS: RegulatoryLog[] = [
  { id: 'l1', regulatorId: 'reg1', facilityId: 'f3', action: 'Facility Suspension', timestamp: '2024-02-28 14:30', details: 'Suspended Coast General due to hygiene audit failure.' }
];

let SYSTEM_LOGS: SystemLog[] = [
  { id: 'log1', timestamp: '2024-03-12 09:15:22', actorId: 'admin1', actorName: 'Dr. Admin', actionType: 'AUTH', targetEntity: 'System', details: 'Admin login successful', status: 'SUCCESS' },
  { id: 'log2', timestamp: '2024-03-12 09:30:00', actorId: 'f1', actorName: 'Kenyatta National Hospital', actionType: 'CREATE', targetEntity: 'DonationRecord #r3', details: 'Uploaded new platelet donation record', status: 'SUCCESS' },
  { id: 'log3', timestamp: '2024-03-12 10:05:10', actorId: 'u2', actorName: 'Jane Smith', actionType: 'ALERT', targetEntity: 'Profile', details: 'Failed login attempt (3x)', status: 'WARNING' },
];

let APPOINTMENTS: Appointment[] = [
  { id: 'apt1', donorId: 'u1', facilityId: 'f1', facilityName: 'Kenyatta National Hospital', date: '2024-04-10', time: '10:00', type: 'Donation', status: 'Scheduled' }
];

let BLOOD_REQUESTS: BloodRequest[] = [];

// Helper to simulate network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to add system log
const logAction = (actorId: string, actorName: string, actionType: SystemLog['actionType'], target: string, details: string, status: SystemLog['status'] = 'SUCCESS') => {
  SYSTEM_LOGS.unshift({
    id: `log-${Date.now()}`,
    timestamp: new Date().toLocaleString('en-KE'), // Kenyan time simulation
    actorId,
    actorName,
    actionType,
    targetEntity: target,
    details,
    status
  });
};

// --- API EXPORTS ---

export const ApiService = {
  auth: {
    login: async (role: UserRole): Promise<User | DonorProfile> => {
      await delay(400); // Simulate network
      let user: User | DonorProfile | undefined;
      
      if (role === UserRole.PUBLIC) user = DONORS[0];
      else if (role === UserRole.FACILITY) user = USERS.find(u => u.role === UserRole.FACILITY)!;
      else user = USERS.find(u => u.role === role);

      if (!user) user = USERS[0];
      
      logAction(user.id, user.name, 'AUTH', 'Session', `User logged in as ${role}`);
      return user;
    },
    
    register: async (data: Omit<DonorProfile, 'id' | 'role' | 'donorId' | 'bloodType' | 'location'>): Promise<DonorProfile> => {
      await delay(800);
      
      // Validation
      if (!data.nationalId || data.nationalId.length < 5) throw new Error("Invalid National ID.");
      if (!data.email.includes('@')) throw new Error("Invalid Email.");
      if (!data.consents.termsAccepted) throw new Error("You must accept the Terms & Conditions.");
      
      // Check ID Uniqueness (Strict check)
      const normalizedId = data.nationalId.trim();
      if (DONORS.some(d => d.nationalId === normalizedId)) {
        throw new Error("National ID already registered.");
      }
      if (DONORS.some(d => d.email.toLowerCase() === data.email.toLowerCase())) {
        throw new Error("Email already registered.");
      }
      if (DONORS.some(d => d.username.toLowerCase() === data.username.toLowerCase())) {
        throw new Error("Username already taken.");
      }

      const newDonor: DonorProfile = {
        ...data,
        nationalId: normalizedId,
        id: `u${Date.now()}`, // Internal ID
        role: UserRole.PUBLIC,
        donorId: `DNR-KE-${Math.floor(100000 + Math.random() * 900000)}`, // Generate Public Donor ID
        bloodType: undefined, // Verified type is unknown until tested
        location: `${data.subCounty}, ${data.county}` // Derived location
      };

      DONORS.push(newDonor);
      logAction(newDonor.id, newDonor.name, 'CREATE', 'Donor Profile', 'New donor self-registration');
      return newDonor;
    },

    getCurrentUser: async (id: string) => {
      await delay(200);
      return USERS.find(u => u.id === id) || DONORS.find(d => d.id === id);
    },

    toggleMfa: async (userId: string, enabled: boolean) => {
      await delay(500);
      // Find in both lists
      const user = USERS.find(u => u.id === userId) || DONORS.find(d => d.id === userId);
      if (user) {
        user.mfaEnabled = enabled;
        logAction(user.id, user.name, 'UPDATE', 'Security Settings', `MFA ${enabled ? 'Enabled' : 'Disabled'}`);
        return user;
      }
      throw new Error("User not found");
    }
  },

  donor: {
    // SECURE: Only fetches records for the specific donor ID
    getMyRecords: async (donorId: string): Promise<DonationRecord[]> => {
      await delay(600);
      return RECORDS.filter(r => r.donorId === donorId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
    verifyRecord: async (recordId: string): Promise<DonationRecord> => {
      await delay(500);
      const recordIndex = RECORDS.findIndex(r => r.id === recordId);
      if (recordIndex !== -1) {
        const record = RECORDS[recordIndex];
        RECORDS[recordIndex] = { ...record, status: RecordStatus.VERIFIED };
        
        // AUTO-UPDATE LOGIC: If record has a blood type result, update donor profile
        if (record.bloodTypeResult) {
             const donorIndex = DONORS.findIndex(d => d.donorId === record.donorId);
             if (donorIndex !== -1) {
                 DONORS[donorIndex] = { ...DONORS[donorIndex], bloodType: record.bloodTypeResult };
                 logAction(record.facilityId, 'System', 'UPDATE', `Donor Profile ${record.donorName}`, `Auto-updated blood type to ${record.bloodTypeResult}`);
             }
        }

        // Log the verification
        logAction(record.donorId, record.donorName, 'VERIFY', `Record #${recordId}`, `Donor verified donation at ${record.facilityName}`);
        
        return RECORDS[recordIndex];
      }
      throw new Error("Record not found");
    },
    disputeRecord: async (recordId: string): Promise<DonationRecord> => {
      await delay(500);
      const recordIndex = RECORDS.findIndex(r => r.id === recordId);
      if (recordIndex !== -1) {
        RECORDS[recordIndex] = { ...RECORDS[recordIndex], status: RecordStatus.DISPUTED };
        
        // Log the dispute
        const rec = RECORDS[recordIndex];
        logAction(rec.donorId, rec.donorName, 'DISPUTE', `Record #${recordId}`, `Donor disputed record from ${rec.facilityName}`, 'WARNING');

        return RECORDS[recordIndex];
      }
      throw new Error("Record not found");
    },
    getAppointments: async (donorId: string): Promise<Appointment[]> => {
      await delay(400);
      return APPOINTMENTS.filter(a => a.donorId === donorId);
    },
    bookAppointment: async (appointment: Omit<Appointment, 'id' | 'status' | 'facilityName'>) => {
      await delay(600);
      const facility = FACILITIES.find(f => f.id === appointment.facilityId);
      if (!facility) throw new Error("Facility not found");
      
      const newAppt: Appointment = {
        ...appointment,
        facilityName: facility.name,
        id: `apt${Date.now()}`,
        status: 'Scheduled'
      };
      APPOINTMENTS.push(newAppt);
      logAction(appointment.donorId, 'Donor', 'CREATE', `Appointment #${newAppt.id}`, `Booked ${newAppt.type} at ${facility.name}`);
      return newAppt;
    },
    getNearbyFacilities: async (): Promise<Facility[]> => {
      await delay(400);
      // Simulate proximity search
      return FACILITIES.filter(f => f.status === 'Active');
    },
    getRequests: async (userId: string): Promise<BloodRequest[]> => {
      await delay(300);
      return BLOOD_REQUESTS.filter(r => r.requesterId === userId);
    },
    createRequest: async (request: Omit<BloodRequest, 'id' | 'status' | 'requestDate' | 'facilityName'>) => {
      await delay(600);
      const facility = FACILITIES.find(f => f.id === request.facilityId);
      if (!facility) throw new Error("Facility not found");

      const newReq: BloodRequest = {
        ...request,
        id: `req${Date.now()}`,
        status: 'Pending',
        requestDate: new Date().toISOString().split('T')[0],
        facilityName: facility.name
      };
      BLOOD_REQUESTS.push(newReq);
      
      const priority = request.urgency === 'Emergency' ? 'ALERT' : 'CREATE';
      logAction(request.requesterId, request.requesterName, priority, `Blood Request #${newReq.id}`, `${request.urgency} Request: ${request.units} units of ${request.bloodGroup}`);
      return newReq;
    },
    getBlockchainData: async (bagId: string): Promise<BlockchainData | null> => {
      await delay(800);
      // Mock Blockchain Query
      if (bagId.startsWith('BAG-')) {
        return {
          bagId,
          blockNumber: Math.floor(1000000 + Math.random() * 500000),
          transactionHash: '0x' + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join(''),
          timestamp: new Date().toISOString(),
          facility: 'Kenyatta National Hospital',
          status: 'Stored',
          integrity: 'Verified'
        };
      }
      return null;
    },
    getNotifications: async (userId: string): Promise<Notification[]> => {
        await delay(300);
        // Return all notifications for demo, filtering by user ID in real app
        return NOTIFICATIONS.filter(n => n.userId === userId);
    },
    markNotificationRead: async (id: string): Promise<void> => {
        await delay(200);
        const n = NOTIFICATIONS.find(n => n.id === id);
        if (n) n.read = true;
    },
    createTicket: async (ticket: Omit<SupportTicket, 'id' | 'status' | 'createdAt'>): Promise<SupportTicket> => {
        await delay(500);
        const newTicket: SupportTicket = {
            ...ticket,
            id: `t-${Date.now()}`,
            status: 'Open',
            createdAt: new Date().toISOString().split('T')[0]
        };
        TICKETS.push(newTicket);
        logAction(ticket.userId, ticket.userName, 'CREATE', `Ticket #${newTicket.id}`, `Created support ticket: ${ticket.subject}`);
        return newTicket;
    }
  },

  facility: {
    getDonors: async () => {
      await delay(300);
      return DONORS;
    },
    createRecord: async (record: Omit<DonationRecord, 'id' | 'status'>) => {
      await delay(600);
      const newRecord: DonationRecord = {
        ...record,
        id: `r${Date.now()}`,
        status: RecordStatus.PENDING,
        bagId: `BAG-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000)}`
      };
      RECORDS.push(newRecord);
      
      logAction(record.facilityId, record.facilityName, 'CREATE', `Donation Record #${newRecord.id}`, `Uploaded ${record.type} record for ${record.donorName}`);
      
      return newRecord;
    }
  },

  admin: {
    getAllFacilities: async () => {
      await delay(300);
      return FACILITIES;
    },
    getAllRecords: async () => {
      await delay(300);
      return RECORDS;
    },
    getSystemLogs: async () => {
      await delay(300);
      return SYSTEM_LOGS;
    },
    createFacility: async (facility: Facility) => {
      await delay(500);
      FACILITIES.push(facility);
      logAction('admin1', 'Dr. Admin', 'CREATE', `Facility ${facility.name}`, 'Created new facility account');
      return facility;
    }
  },

  regulator: {
    updateFacilityStatus: async (id: string, status: Facility['status'], regulatorId: string) => {
      await delay(400);
      const index = FACILITIES.findIndex(f => f.id === id);
      if (index !== -1) {
        FACILITIES[index] = { ...FACILITIES[index], status };
        
        // Add Log
        const newLog: RegulatoryLog = {
          id: `l${Date.now()}`,
          regulatorId: regulatorId,
          facilityId: id,
          action: status === 'Active' ? 'Reinstatement' : 'Suspension',
          timestamp: new Date().toLocaleString(),
          details: `Facility ${status === 'Active' ? 'reinstated' : 'suspended'} by regulator.`
        };
        REG_LOGS.unshift(newLog);
        
        logAction(regulatorId, 'Gov. Regulator', 'UPDATE', `Facility ${FACILITIES[index].name}`, `Status changed to ${status}`, 'WARNING');
      }
      return FACILITIES;
    },
    getLogs: async () => {
      await delay(300);
      return REG_LOGS;
    }
  },

  sponsor: {
    getCampaigns: async () => {
      await delay(300);
      return CAMPAIGNS;
    },
    createCampaign: async (campaign: Omit<Campaign, 'id' | 'status' | 'impact'>) => {
      await delay(500);
      const newCampaign: Campaign = {
        ...campaign,
        id: `c${Date.now()}`,
        status: 'Planned',
        impact: 0
      };
      CAMPAIGNS.push(newCampaign);
      return newCampaign;
    }
  },

  support: {
    getTickets: async () => {
      await delay(300);
      return TICKETS;
    },
    resolveTicket: async (id: string) => {
      await delay(400);
      const index = TICKETS.findIndex(t => t.id === id);
      if (index !== -1) {
        TICKETS[index] = { ...TICKETS[index], status: 'Resolved' };
        logAction('sup1', 'Support Agent', 'UPDATE', `Ticket #${id}`, 'Marked ticket as resolved');
      }
      return TICKETS;
    }
  }
};
