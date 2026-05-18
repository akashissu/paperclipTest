import type {
  Appointment,
  DoctorMessage,
  LabResult,
  MedicalRecord,
  Prescription,
  Profile
} from '../types/patient-portal';

export const appointments: Appointment[] = [
  {
    id: 'a1',
    doctorName: 'Dr. Maya Patel',
    specialty: 'Primary Care',
    dateTime: '2026-05-21T10:30:00',
    location: 'Northside Clinic, Room 204',
    visitType: 'In-person',
    status: 'Upcoming'
  },
  {
    id: 'a2',
    doctorName: 'Dr. Ethan Brooks',
    specialty: 'Dermatology',
    dateTime: '2026-05-29T15:00:00',
    location: 'Secure Video Visit',
    visitType: 'Telehealth',
    status: 'Upcoming'
  },
  {
    id: 'a3',
    doctorName: 'Dr. Lina Cho',
    specialty: 'Cardiology',
    dateTime: '2026-05-04T09:00:00',
    location: 'Heart Center Building A',
    visitType: 'In-person',
    status: 'Completed'
  }
];

export const medicalRecords: MedicalRecord[] = [
  { label: 'Blood Type', value: 'O+' },
  { label: 'Allergies', value: 'Penicillin' },
  { label: 'Conditions', value: 'Mild Asthma' },
  { label: 'Last Annual Exam', value: 'Apr 18, 2026' }
];

export const prescriptions: Prescription[] = [
  {
    id: 'p1',
    medication: 'Atorvastatin',
    dosage: '20mg · nightly',
    doctor: 'Dr. Lina Cho',
    refillsRemaining: 2,
    refillDue: 'Jun 02, 2026'
  },
  {
    id: 'p2',
    medication: 'Albuterol Inhaler',
    dosage: '90mcg · as needed',
    doctor: 'Dr. Maya Patel',
    refillsRemaining: 1,
    refillDue: 'May 26, 2026'
  }
];

export const doctorMessages: DoctorMessage[] = [
  {
    id: 'm1',
    sender: 'Dr. Maya Patel',
    preview: 'Your blood pressure log looks stable. Continue your current routine.',
    time: 'Today · 08:14',
    unread: true
  },
  {
    id: 'm2',
    sender: 'Nursing Team',
    preview: 'Reminder: please complete pre-visit questionnaire before Thursday.',
    time: 'Yesterday · 17:42',
    unread: false
  }
];

export const labResults: LabResult[] = [
  {
    id: 'l1',
    testName: 'Complete Blood Count',
    date: 'May 12, 2026',
    value: 'Within reference range',
    status: 'Normal',
    note: 'No action required'
  },
  {
    id: 'l2',
    testName: 'LDL Cholesterol',
    date: 'May 12, 2026',
    value: '138 mg/dL',
    status: 'Attention',
    note: 'Follow dietary plan and retest in 3 months'
  },
  {
    id: 'l3',
    testName: 'Vitamin D',
    date: 'May 13, 2026',
    value: 'Processing',
    status: 'Pending',
    note: 'Expected in 24–48 hours'
  }
];

export const profile: Profile = {
  name: 'Jordan Rivera',
  initials: 'JR',
  email: 'jordan.rivera@example.com',
  phone: '(555) 010-2451',
  preferredPharmacy: 'WellCare Pharmacy · Market St',
  insuranceProvider: 'Blue Horizon PPO'
};
