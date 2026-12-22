export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  ownerName: string;
  phone: string;
  petSpecies: string;
  service: string;
  preferredDate: string;
  status: AppointmentStatus;
  notes?: string;
}