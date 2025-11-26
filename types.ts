export enum UserRole {
  PUBLIC = 'PUBLIC', // Donor
  FACILITY = 'FACILITY',
  ADMIN = 'ADMIN',
  REGULATOR = 'REGULATOR',
  SPONSOR = 'SPONSOR',
  SUPPORT = 'SUPPORT'
}

export enum BloodType {
  A_POS = 'A+',
  A_NEG = 'A-',
  B_POS = 'B+',
  B_NEG = 'B-',
  AB_POS = 'AB+',
  AB_NEG = 'AB-',
  O_POS = 'O+',
  O_NEG = 'O-'
}

export enum RecordStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  DISPUTED = 'DISPUTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  nationalId?: string; // For Donors
  facilityId?: string; // For Facilities
  sponsorId?: string; // For Sponsors
  mfaEnabled?: boolean; // New field for security status
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface DonorProfile extends User {
  // Identification
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  county: string;
  subCounty: string;
  profilePhoto?: string; // URL or base64 placeholder

  // Contact
  phone: string;
  physicalAddress: string;
  
  // Location for system matching
  location: string; 

  // Security
  username: string;
  pin?: string; // In real app, this is hashed

  // Health Profile
  bloodGroup: 'A' | 'B' | 'AB' | 'O' | 'Unknown';
  rhesusFactor: '+' | '-' | 'Unknown';
  bloodType?: BloodType; // System Verified Type
  healthConditions: string;
  pastSurgeries: string;
  medications: string;
  donationHistory: string;
  height: number; // cm
  weight: number; // kg

  // Emergency
  emergencyContact: EmergencyContact;

  // Consent
  consents: {
    dataPrivacy: boolean;
    medicalTesting: boolean;
    termsAccepted: boolean;
  };

  // NEW: Settings & Preferences
  privacySettings?: {
    profileVisibility: 'Public' | 'EmergencyOnly' | 'Private';
    dataSharing: {
      analytics: boolean;
      research: boolean;
    };
  };
  
  notificationPreferences?: {
    channels: {
      email: boolean;
      sms: boolean;
      app: boolean;
    };
    types: {
      testResults: boolean;
      appointments: boolean;
      bloodNeeds: boolean;
      systemAlerts: boolean;
    };
  };

  verificationStatus?: 'Verified' | 'Pending' | 'Rejected';

  donorId: string; // generated ID e.g., DNR-KE-245671
}

export interface DonationRecord {
  id: string;
  donorId: string;
  donorName: string;
  facilityId: string;
  facilityName: string;
  date: string;
  type: 'Whole Blood' | 'Platelets' | 'Plasma' | 'Test Only';
  amountMl?: number;
  testResults?: string; // e.g., "HIV-, HepB-"
  bloodTypeResult?: BloodType; // Clinical finding from facility
  
  // Vitals
  bloodPressure?: string; // e.g. "120/80"
  pulse?: number; // bpm
  weight?: number; // kg (measured at donation)

  status: RecordStatus;
  notes?: string;
  bagId?: string; // Linked to Blockchain
  blockchainHash?: string;
}

export interface Facility {
  id: string;
  name: string;
  location: string;
  isVerified: boolean;
  status: 'Active' | 'Suspended' | 'Probation' | 'Revoked';
  licenseExpiry?: string;
  coordinates?: { lat: number; lng: number }; // For map
  rating?: number;
}

export interface Campaign {
  id: string;
  sponsorId: string;
  name: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Completed' | 'Planned';
  impact: number; // lives impacted (mock metric)
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High';
  createdAt: string;
}

export interface RegulatoryLog {
  id: string;
  regulatorId: string;
  facilityId?: string;
  action: string;
  timestamp: string;
  details: string;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  actorId: string;
  actorName: string;
  actionType: 'AUTH' | 'CREATE' | 'UPDATE' | 'DELETE' | 'VERIFY' | 'DISPUTE' | 'ALERT';
  targetEntity: string; // e.g., "Donation Record #r1"
  details: string;
  status: 'SUCCESS' | 'FAILURE' | 'WARNING';
}

export interface Appointment {
  id: string;
  donorId: string;
  facilityId: string;
  facilityName: string;
  date: string;
  time: string;
  type: 'Donation' | 'Test';
  status: 'Scheduled' | 'Completed' | 'Cancelled';
}

export interface BloodRequest {
  id: string;
  requesterId: string; // donorId or patientId
  requesterName: string;
  facilityId: string; // Where blood is needed
  facilityName: string;
  bloodGroup: string;
  units: number;
  urgency: 'Emergency' | 'Standard';
  reason: string;
  status: 'Pending' | 'Approved' | 'Fulfilled' | 'Rejected';
  requestDate: string;
}

export interface BlockchainData {
  bagId: string;
  blockNumber: number;
  transactionHash: string;
  timestamp: string;
  facility: string;
  status: 'Collected' | 'Testing' | 'Stored' | 'In Transit' | 'Transfused';
  integrity: 'Verified' | 'Compromised';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'INFO' | 'ALERT' | 'SUCCESS';
}