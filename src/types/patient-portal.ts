export type AppointmentStatus = 'Upcoming' | 'Completed';
export type VisitType = 'In-person' | 'Telehealth';
export type LabStatus = 'Normal' | 'Attention' | 'Pending';

export type Appointment = {
  id: string;
  doctorName: string;
  specialty: string;
  dateTime: string;
  location: string;
  visitType: VisitType;
  status: AppointmentStatus;
};

export type MedicalRecord = {
  label: string;
  value: string;
};

export type Prescription = {
  id: string;
  medication: string;
  dosage: string;
  doctor: string;
  refillsRemaining: number;
  refillDue: string;
};

export type DoctorMessage = {
  id: string;
  sender: string;
  preview: string;
  time: string;
  unread: boolean;
};

export type LabResult = {
  id: string;
  testName: string;
  date: string;
  value: string;
  status: LabStatus;
  note: string;
};

export type Profile = {
  name: string;
  initials: string;
  email: string;
  phone: string;
  preferredPharmacy: string;
  insuranceProvider: string;
};
