
import React, { useState } from 'react';
import { UserRole, DonorProfile } from '../types';

interface LandingProps {
  onLogin: (role: UserRole) => void;
  onRegister?: (data: Omit<DonorProfile, 'id' | 'role' | 'donorId' | 'bloodType' | 'location'>) => Promise<void>;
}

const KENYA_LOCATIONS: Record<string, string[]> = {
  "Mombasa": ["Changamwe", "Jomvu", "Kisauni", "Nyali", "Likoni", "Mvita"],
  "Kwale": ["Msambweni", "Lunga Lunga", "Matuga", "Kinango"],
  "Kilifi": ["Kilifi North", "Kilifi South", "Kaloleni", "Rabai", "Ganze", "Malindi", "Magarini"],
  "Tana River": ["Garsen", "Galole", "Bura"],
  "Lamu": ["Lamu East", "Lamu West"],
  "Taita Taveta": ["Taveta", "Wundanyi", "Mwatate", "Voi"],
  "Garissa": ["Garissa Township", "Balambala", "Lagdera", "Dadaab", "Fafi", "Ijara"],
  "Wajir": ["Wajir North", "Wajir East", "Tarbaj", "Wajir West", "Eldas", "Wajir South"],
  "Mandera": ["Mandera West", "Banissa", "Mandera North", "Mandera South", "Mandera East", "Lafey"],
  "Marsabit": ["Moyale", "North Horr", "Saku", "Laisamis"],
  "Isiolo": ["Isiolo North", "Isiolo South"],
  "Meru": ["Igembe South", "Igembe Central", "Igembe North", "Tigania West", "Tigania East", "North Imenti", "Buuri", "Central Imenti", "South Imenti"],
  "Tharaka-Nithi": ["Maara", "Chuka/Igambang'ombe", "Tharaka"],
  "Embu": ["Manyatta", "Runyenjes", "Mbeere North", "Mbeere South"],
  "Kitui": ["Mwingi North", "Mwingi West", "Mwingi Central", "Kitui West", "Kitui Rural", "Kitui Central", "Kitui East", "Kitui South"],
  "Machakos": ["Masinga", "Yatta", "Kangundo", "Matungulu", "Kathiani", "Mavoko", "Machakos Town", "Mwala"],
  "Makueni": ["Mbooni", "Kilome", "Kaiti", "Makueni", "Kibwezi West", "Kibwezi East"],
  "Nyandarua": ["Kinangop", "Kipipiri", "Ol Kalou", "Ol Jorok", "Ndaragwa"],
  "Nyeri": ["Tetu", "Kieni", "Mathira", "Othaya", "Mukurweini", "Nyeri Town"],
  "Kirinyaga": ["Mwea", "Gichugu", "Ndia", "Kirinyaga Central"],
  "Murang'a": ["Kangema", "Mathioya", "Kiharu", "Kigumo", "Maragwa", "Kandara", "Gatanga"],
  "Kiambu": ["Gatundu South", "Gatundu North", "Juja", "Thika Town", "Ruiru", "Githunguri", "Kiambu", "Kiambaa", "Kabete", "Kikuyu", "Limuru", "Lari"],
  "Turkana": ["Turkana North", "Turkana West", "Turkana Central", "Loima", "Turkana South", "Turkana East"],
  "West Pokot": ["Kapenguria", "Sigor", "Kacheliba", "Pokot South"],
  "Samburu": ["Samburu West", "Samburu North", "Samburu East"],
  "Trans Nzoia": ["Kwanza", "Endebess", "Saboti", "Kiminini", "Cherangany"],
  "Uasin Gishu": ["Soy", "Turbo", "Moiben", "Ainabkoi", "Kapseret", "Kesses"],
  "Elgeyo-Marakwet": ["Marakwet East", "Marakwet West", "Keiyo North", "Keiyo South"],
  "Nandi": ["Tinderet", "Aldai", "Nandi Hills", "Chesumei", "Emgwen", "Mosop"],
  "Baringo": ["Tiaty", "Baringo  North", "Baringo Central", "Baringo South", "Mogotio", "Eldama Ravine"],
  "Laikipia": ["Laikipia West", "Laikipia East", "Laikipia North"],
  "Nakuru": ["Molo", "Njoro", "Naivasha", "Gilgil", "Kuresoi South", "Kuresoi North", "Subukia", "Rongai", "Bahati", "Nakuru Town West", "Nakuru Town East"],
  "Narok": ["Kilgoris", "Emurua Dikirr", "Narok North", "Narok East", "Narok South", "Narok West"],
  "Kajiado": ["Kajiado North", "Kajiado Central", "Kajiado East", "Kajiado West", "Kajiado South"],
  "Kericho": ["Kipkelion East", "Kipkelion West", "Ainamoi", "Bureti", "Belgut", "Sigowet/Soin"],
  "Bomet": ["Sotik", "Chepalungu", "Bomet East", "Bomet Central", "Konoin"],
  "Kakamega": ["Lugari", "Likuyani", "Malava", "Lurambi", "Navakholo", "Mumias West", "Mumias East", "Matungu", "Butere", "Khwisero", "Shinyalu", "Ikolomani"],
  "Vihiga": ["Vihiga", "Sabatia", "Hamisi", "Luanda", "Emuhaya"],
  "Bungoma": ["Mt. Elgon", "Sirisia", "Kabuchai", "Bumula", "Kanduyi", "Webuye East", "Webuye West", "Kimilili", "Tongaren"],
  "Busia": ["Teso North", "Teso South", "Nambale", "Matayos", "Butula", "Funyula", "Budalangi"],
  "Siaya": ["Ugenya", "Ugunja", "Alego Usonga", "Gem", "Bondo", "Rarieda"],
  "Kisumu": ["Kisumu East", "Kisumu West", "Kisumu Central", "Seme", "Nyando", "Muhoroni", "Nyakach"],
  "Homa Bay": ["Kasipul", "Kabondo Kasipul", "Karachuonyo", "Rangwe", "Homa Bay Town", "Ndhiwa", "Suba North", "Suba South"],
  "Migori": ["Rongo", "Awendo", "Suna East", "Suna West", "Uriri", "Nyatike", "Kuria West", "Kuria East"],
  "Kisii": ["Bonchari", "South Mugirango", "Bomachoge Borabu", "Bobasi", "Bomachoge Chache", "Nyaribari Masaba", "Nyaribari Chache", "Kitutu Chache North", "Kitutu Chache South"],
  "Nyamira": ["Kitutu Masaba", "West Mugirango", "North Mugirango", "Borabu"],
  "Nairobi": ["Westlands", "Dagoretti North", "Dagoretti South", "Langata", "Kibra", "Roysambu", "Kasarani", "Ruaraka", "Embakasi South", "Embakasi North", "Embakasi Central", "Embakasi East", "Embakasi West", "Makadara", "Kamukunji", "Starehe", "Mathare"]
};

export const Landing: React.FC<LandingProps> = ({ onLogin, onRegister }) => {
  const [showRegister, setShowRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Registration Form State
  const [formData, setFormData] = useState({
    // Identity
    name: '',
    nationalId: '',
    dob: '',
    gender: 'Male',
    county: '',
    subCounty: '',
    // Contact
    phone: '',
    email: '',
    physicalAddress: '',
    // Security
    username: '',
    password: '',
    pin: '',
    mfaEnabled: false,
    // Health
    bloodGroup: 'Unknown',
    rhesusFactor: 'Unknown',
    healthConditions: '',
    pastSurgeries: '',
    medications: '',
    donationHistory: '',
    height: 0,
    weight: 0,
    // Emergency
    emergencyName: '',
    emergencyRel: '',
    emergencyPhone: '',
    // Consent
    consentPrivacy: false,
    consentTesting: false,
    consentTerms: false
  });

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onRegister) return;
    setLoading(true);
    setError('');

    try {
      if (!formData.consentTerms || !formData.consentPrivacy || !formData.consentTesting) {
        throw new Error("You must accept all consent forms to proceed.");
      }
      if (formData.password.length < 8) {
         throw new Error("Password must be at least 8 characters.");
      }
      if (formData.pin.length !== 4) {
         throw new Error("PIN must be exactly 4 digits.");
      }
      if (!formData.county || !formData.subCounty) {
        throw new Error("Please select your County and Sub-County.");
      }

      await onRegister({
        name: formData.name,
        nationalId: formData.nationalId,
        dob: formData.dob,
        gender: formData.gender as any,
        county: formData.county,
        subCounty: formData.subCounty,
        phone: formData.phone,
        email: formData.email,
        physicalAddress: formData.physicalAddress,
        username: formData.username,
        pin: formData.pin,
        mfaEnabled: formData.mfaEnabled,
        bloodGroup: formData.bloodGroup as any,
        rhesusFactor: formData.rhesusFactor as any,
        healthConditions: formData.healthConditions || 'None',
        pastSurgeries: formData.pastSurgeries || 'None',
        medications: formData.medications || 'None',
        donationHistory: formData.donationHistory,
        height: Number(formData.height),
        weight: Number(formData.weight),
        emergencyContact: {
          name: formData.emergencyName,
          relationship: formData.emergencyRel,
          phone: formData.emergencyPhone
        },
        consents: {
          dataPrivacy: formData.consentPrivacy,
          medicalTesting: formData.consentTesting,
          termsAccepted: formData.consentTerms
        }
      });
      // Success is handled by parent (auto-login or redirect)
    } catch (err: any) {
      if (err.message === "National ID already registered.") {
        setError("This National ID is already registered. Please Login.");
      } else {
        setError(err.message || "Registration failed. Please try again.");
      }
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      // Reset sub-county when county changes
      if (field === 'county') {
        newData.subCounty = '';
      }
      return newData;
    });
  };

  const PortalCard = ({ role, title, desc, icon, color, buttonLabel, isDonor }: any) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center h-full">
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mb-6`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-500 mb-6 text-sm flex-grow">{desc}</p>
      
      {isDonor ? (
        <div className="flex gap-3 w-full">
           <button 
            onClick={() => onLogin(role)}
            className="flex-1 py-2.5 rounded-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
           >
             Login
           </button>
           <button 
             onClick={() => setShowRegister(true)}
             className="flex-1 py-2.5 rounded-lg font-semibold border-2 border-red-600 text-red-600 hover:bg-red-50 transition-colors"
           >
             Register
           </button>
        </div>
      ) : (
        <button 
          onClick={() => onLogin(role)}
          className="w-full py-2.5 rounded-lg font-medium bg-slate-800 text-white hover:bg-slate-900 transition-colors shadow-sm"
        >
          {buttonLabel || 'Access Portal'}
        </button>
      )}
    </div>
  );

  const SectionHeader = ({ title }: { title: string }) => (
    <div className="col-span-full mt-4 mb-2">
      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2">{title}</h4>
    </div>
  );

  return (
    <div className="space-y-16 relative">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight">
          Safe Blood. Saved Lives. <br />
          <span className="text-red-600">Secure Kenya.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-xl text-slate-600">
          The National Blood Management & Tracking System (NBMTS) provides a unified digital ecosystem to eliminate shortages and ensure transparency.
        </p>
      </div>

      {/* Portals Grid */}
      <div>
        <div className="flex items-center gap-4 mb-8 justify-center">
           <div className="h-px bg-slate-200 w-24"></div>
           <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Select Your Portal</h2>
           <div className="h-px bg-slate-200 w-24"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. DONOR PORTAL */}
          <PortalCard 
            role={UserRole.PUBLIC}
            title="Donor & Patient Portal"
            desc="Register as a donor, view your blood type, track donations, and verify test results securely."
            color="bg-red-100 text-red-600"
            isDonor={true}
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>}
          />

          {/* 2. FACILITY PORTAL */}
          <PortalCard 
            role={UserRole.FACILITY}
            title="Medical Facility Portal"
            desc="For hospitals and clinics to register donors, log donations, and manage blood inventory."
            color="bg-blue-100 text-blue-600"
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
          />

          {/* 3. ADMIN PORTAL */}
          <PortalCard 
            role={UserRole.ADMIN}
            title="System Administrator"
            desc="Central control for user management, security oversight, and system configuration."
            color="bg-slate-100 text-slate-700"
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
          />

          {/* 4. REGULATOR PORTAL */}
          <PortalCard 
            role={UserRole.REGULATOR}
            title="Regulatory Authority"
            desc="For government auditors to monitor compliance, track licenses, and investigate anomalies."
            color="bg-purple-100 text-purple-600"
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
          />

          {/* 5. SPONSOR PORTAL */}
          <PortalCard 
            role={UserRole.SPONSOR}
            title="Sponsor & Partner"
            desc="For NGOs and funding partners to track campaign impact and blood donation drives."
            color="bg-green-100 text-green-600"
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          />

          {/* 6. SUPPORT PORTAL */}
          <PortalCard 
            role={UserRole.SUPPORT}
            title="Helpdesk & Support"
            desc="For technical support staff to manage tickets, assist users, and resolve system issues."
            color="bg-amber-100 text-amber-600"
            icon={<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
          />
        </div>
      </div>

      {/* About & Contact Section */}
      <div className="grid md:grid-cols-2 gap-12 pt-12 border-t border-slate-200">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900">About NBMTS</h3>
          <p className="text-slate-600 leading-relaxed">
            The National Blood Management & Tracking System (NBMTS) is a state-of-the-art digital platform mandated by the Ministry of Health. 
            Our mission is to ensure every drop of blood donated in Kenya is tracked, tested, and safely transfused to save lives. 
            By leveraging blockchain technology and AI, we eliminate shortages, prevent fraud, and ensure total transparency from donor to recipient.
          </p>
          <div className="flex gap-4">
             <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-red-600">47+</p>
                <p className="text-sm text-slate-600">Counties Connected</p>
             </div>
             <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">24/7</p>
                <p className="text-sm text-slate-600">Real-time Monitoring</p>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900">Contact & Location</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="bg-slate-100 p-2 rounded-full">
                <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Headquarters</p>
                <p className="text-slate-600">KNH Grounds, Upper Hill</p>
                <p className="text-slate-600">P.O. Box 12345 - 00100, Nairobi, Kenya</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-slate-100 p-2 rounded-full">
                <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Helpline</p>
                <p className="text-slate-600">+254 700 000 000 / 999 (Emergency)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-slate-100 p-2 rounded-full">
                <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Email</p>
                <p className="text-slate-600">info@nbmts.go.ke</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
             <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">Connect With Us</h4>
             <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                  {/* Twitter Icon */}
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center hover:bg-blue-200 transition-colors">
                  {/* Facebook Icon */}
                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center hover:bg-pink-200 transition-colors">
                  {/* Instagram Icon */}
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c-5 0-9-4-9-9s4-9 9-9 9 4 9 9-4 9-9 9zm4.5-12.5a.5.5 0 110-1 .5.5 0 010 1zm-4.5 4.5a3 3 0 100-6 3 3 0 000 6z" /></svg>
                </a>
             </div>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8 flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white rounded-t-2xl z-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">New Donor Registration</h2>
                <p className="text-sm text-slate-500">All fields marked with <span className="text-red-600">*</span> are mandatory.</p>
              </div>
              <button onClick={() => setShowRegister(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto">
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* --- Identification --- */}
                  <SectionHeader title="1. Identification" />
                  
                  <div className="col-span-full md:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">National ID / Passport <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.nationalId} onChange={e => handleInputChange('nationalId', e.target.value)} />
                    <p className="text-xs text-slate-400 mt-1">This will be your unique identifier in the system.</p>
                  </div>
                  <div className="col-span-full md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.name} onChange={e => handleInputChange('name', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth <span className="text-red-600">*</span></label>
                    <input required type="date" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.dob} onChange={e => handleInputChange('dob', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Gender <span className="text-red-600">*</span></label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.gender} onChange={e => handleInputChange('gender', e.target.value)}>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">County <span className="text-red-600">*</span></label>
                    <select 
                      required
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.county} 
                      onChange={e => handleInputChange('county', e.target.value)}
                    >
                      <option value="">Select County</option>
                      {Object.keys(KENYA_LOCATIONS).sort().map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Sub-County <span className="text-red-600">*</span></label>
                    <select 
                      required
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none disabled:bg-slate-100 disabled:text-slate-400"
                      value={formData.subCounty} 
                      onChange={e => handleInputChange('subCounty', e.target.value)}
                      disabled={!formData.county}
                    >
                      <option value="">Select Sub-County</option>
                      {formData.county && KENYA_LOCATIONS[formData.county]?.map(sc => (
                        <option key={sc} value={sc}>{sc}</option>
                      ))}
                    </select>
                  </div>

                  {/* --- Contact --- */}
                  <SectionHeader title="2. Contact Details" />

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number <span className="text-red-600">*</span></label>
                    <input required type="tel" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.phone} onChange={e => handleInputChange('phone', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address <span className="text-red-600">*</span></label>
                    <input required type="email" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.email} onChange={e => handleInputChange('email', e.target.value)} />
                  </div>
                  <div className="col-span-full lg:col-span-1">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Physical Address <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.physicalAddress} onChange={e => handleInputChange('physicalAddress', e.target.value)} />
                  </div>

                  {/* --- Security --- */}
                  <SectionHeader title="3. Security Setup" />

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Username <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.username} onChange={e => handleInputChange('username', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password <span className="text-red-600">*</span></label>
                    <input required type="password" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.password} onChange={e => handleInputChange('password', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">4-Digit PIN <span className="text-red-600">*</span></label>
                    <input required type="password" maxLength={4} className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none font-mono tracking-widest"
                      value={formData.pin} onChange={e => handleInputChange('pin', e.target.value.replace(/[^0-9]/g, ''))} />
                  </div>
                  <div className="col-span-full flex items-center gap-3 p-3 border rounded-lg bg-slate-50">
                    <input type="checkbox" className="w-4 h-4 text-red-600"
                      checked={formData.mfaEnabled} onChange={e => handleInputChange('mfaEnabled', e.target.checked)} />
                    <div>
                       <span className="text-sm font-medium text-slate-700">Enable Two-Factor Authentication (2FA)</span>
                       <p className="text-xs text-slate-500">Recommended for enhanced account security.</p>
                    </div>
                  </div>

                  {/* --- Health Profile --- */}
                  <SectionHeader title="4. Health Profile" />

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group (if known)</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.bloodGroup} onChange={e => handleInputChange('bloodGroup', e.target.value)}>
                      <option value="Unknown">Unknown</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="AB">AB</option>
                      <option value="O">O</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Rhesus Factor</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.rhesusFactor} onChange={e => handleInputChange('rhesusFactor', e.target.value)}>
                      <option value="Unknown">Unknown</option>
                      <option value="+">Positive (+)</option>
                      <option value="-">Negative (-)</option>
                    </select>
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Donation History</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.donationHistory} onChange={e => handleInputChange('donationHistory', e.target.value)}>
                      <option value="">Select...</option>
                      <option value="First Time">First Time Donor</option>
                      <option value="Occasional">Occasional Donor</option>
                      <option value="Regular">Regular Donor</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Height (cm)</label>
                    <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.height} onChange={e => handleInputChange('height', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Weight (kg)</label>
                    <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.weight} onChange={e => handleInputChange('weight', e.target.value)} />
                  </div>
                  <div className="col-span-full">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Health Conditions / Past Surgeries / Medications</label>
                    <textarea className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none h-20"
                      placeholder="List any chronic conditions, recent surgeries, or current medications..."
                      value={formData.healthConditions} 
                      onChange={e => {
                          handleInputChange('healthConditions', e.target.value);
                          // For simplicity in this demo, syncing all text fields to one or keeping robust
                      }}
                    ></textarea>
                  </div>

                  {/* --- Emergency Contact --- */}
                  <SectionHeader title="5. Emergency Contact" />
                  
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Name <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.emergencyName} onChange={e => handleInputChange('emergencyName', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Relationship <span className="text-red-600">*</span></label>
                    <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.emergencyRel} onChange={e => handleInputChange('emergencyRel', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number <span className="text-red-600">*</span></label>
                    <input required type="tel" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                      value={formData.emergencyPhone} onChange={e => handleInputChange('emergencyPhone', e.target.value)} />
                  </div>

                  {/* --- Consent --- */}
                  <SectionHeader title="6. Consent & Declarations" />
                  
                  <div className="col-span-full space-y-3 bg-red-50 p-4 rounded-lg border border-red-100">
                     <label className="flex items-start gap-3 cursor-pointer">
                      <input required type="checkbox" className="mt-1 w-4 h-4 text-red-600"
                        checked={formData.consentPrivacy} onChange={e => handleInputChange('consentPrivacy', e.target.checked)} />
                      <span className="text-sm text-slate-700">
                        I agree to the <strong>Data Privacy Policy</strong>. I understand my data is encrypted and used solely for the NBMTS ecosystem.
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input required type="checkbox" className="mt-1 w-4 h-4 text-red-600"
                        checked={formData.consentTesting} onChange={e => handleInputChange('consentTesting', e.target.checked)} />
                      <span className="text-sm text-slate-700">
                        I consent to <strong>medical testing</strong> of my donated blood for safety purposes (HIV, Hepatitis, Syphilis, etc.).
                      </span>
                    </label>
                     <label className="flex items-start gap-3 cursor-pointer">
                      <input required type="checkbox" className="mt-1 w-4 h-4 text-red-600"
                        checked={formData.consentTerms} onChange={e => handleInputChange('consentTerms', e.target.checked)} />
                      <span className="text-sm text-slate-700">
                        I accept the <strong>Terms & Conditions</strong> of the National Blood Management & Tracking System.
                      </span>
                    </label>
                  </div>

                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-200 flex justify-between items-center">
                    <span>{error}</span>
                    {error.includes("already registered") && (
                      <button 
                        type="button"
                        onClick={() => setShowRegister(false)}
                        className="ml-4 text-xs bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded font-bold text-red-800 transition-colors border border-red-200 shadow-sm"
                      >
                        Go to Login
                      </button>
                    )}
                  </div>
                )}

                <div className="pt-4 flex gap-4 sticky bottom-0 bg-white pb-2 border-t border-slate-100 mt-6">
                   <button 
                    type="button" 
                    onClick={() => setShowRegister(false)}
                    className="flex-1 py-3 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="flex-1 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center shadow-lg shadow-red-200"
                  >
                    {loading ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : 'Complete Registration'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
