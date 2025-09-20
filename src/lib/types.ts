export type Employee = {
  id: string;
  name: string;
  position: string;
  department: string;
  contractType: 'CDD' | 'CDI';
  email: string;
  avatarUrl: string;
};

export type MaintenanceTicket = {
  id: string;
  service: string;
  description: string;
  status: 'Ouvert' | 'En cours' | 'Résolu' | 'Fermé';
  priority: 'Basse' | 'Moyenne' | 'Haute';
  assignedTo?: string;
  dateOpened: string;
};

export type LandParcel = {
  id: string;
  owner: string;
  area: number; // in square meters
  address: string;
  lastUpdated: string;
};

export type Appointment = {
  id: string;
  citizenName: string;
  service: string;
  date: string; // Changed to string to match JSON data
  status: 'Confirmé' | 'En attente' | 'Annulé';
};

export type Deliberation = {
  id: string;
  title: string;
  date: string;
  summary: string;
  content: string;
};
