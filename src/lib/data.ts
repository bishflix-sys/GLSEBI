import type { Employee, MaintenanceTicket, LandParcel, Appointment } from './types';

export const employees: Employee[] = [
  { id: 'EMP001', name: 'Abdoulaye Faye', position: 'Maire', department: 'Administration', contractType: 'CDI', email: 'abdoulaye.faye@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP001` },
  { id: 'EMP002', name: 'Aïssatou Diop', position: 'Secrétaire Générale', department: 'Secrétariat', contractType: 'CDI', email: 'aissatou.diop@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP002` },
  { id: 'EMP003', name: 'Mamadou Sow', position: 'Directeur Financier', department: 'Affaires Financières', contractType: 'CDI', email: 'mamadou.sow@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP003` },
  { id: 'EMP004', name: 'Fatima Ndiaye', position: 'Ingénieur en Chef', department: 'Services Techniques', contractType: 'CDI', email: 'fatima.ndiaye@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP004` },
  { id: 'EMP005', name: 'Ousmane Ba', position: 'Urbaniste', department: 'Planification', contractType: 'CDD', email: 'ousmane.ba@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP005` },
  { id: 'EMP006', name: 'Mariama Gueye', position: 'Officier d\'État-Civil', department: 'État-Civil', contractType: 'CDI', email: 'mariama.gueye@glsebi.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP006` },
];

export const maintenanceTickets: MaintenanceTicket[] = [
  { id: 'TKT001', service: 'Voirie', description: 'Nid-de-poule dangereux sur la route principale', status: 'Ouvert', priority: 'Haute', assignedTo: 'Services Techniques', dateOpened: '2023-10-26' },
  { id: 'TKT002', service: 'Espaces Verts', description: 'Élagage arbre menaçant près de l\'école', status: 'En cours', priority: 'Moyenne', assignedTo: 'Services Techniques', dateOpened: '2023-10-25' },
  { id: 'TKT003', service: 'Éclairage Public', description: 'Lampadaire en panne quartier Darou Salam', status: 'Résolu', priority: 'Basse', assignedTo: 'Services Techniques', dateOpened: '2023-10-24' },
  { id: 'TKT004', service: 'Bâtiments', description: 'Fuite d\'eau au niveau de la Mairie', status: 'Fermé', priority: 'Haute', assignedTo: 'Services Techniques', dateOpened: '2023-10-20' },
];

export const landParcels: LandParcel[] = [
  { id: 'PAR001', owner: 'Famille Ndiaye', area: 1200, address: '15, Cité Keur Gorgui', lastUpdated: '2023-08-15' },
  { id: 'PAR002', owner: 'SCI Jamm Invest', area: 3500, address: 'Zone Industrielle', lastUpdated: '2023-09-01' },
  { id: 'PAR003', owner: 'Commune de Sebikotane', area: 15000, address: 'Place de l\'indépendance', lastUpdated: '2022-05-20' },
  { id: 'PAR004', owner: 'Moussa Fall', area: 850, address: '22, Sicap Baobab', lastUpdated: '2023-10-10' },
];

export const appointments: Appointment[] = [
    { id: 'APT001', citizenName: 'Khadim Dieng', service: 'État-Civil', date: new Date(new Date().setDate(new Date().getDate() + 2)), status: 'Confirmé' },
    { id: 'APT002', citizenName: 'Aminata Sow', service: 'Urbanisme', date: new Date(new Date().setDate(new Date().getDate() + 3)), status: 'Confirmé' },
    { id: 'APT003', citizenName: 'Cheikh Bamba', service: 'Demande de bourse', date: new Date(new Date().setDate(new Date().getDate() + 3)), status: 'En attente' },
    { id: 'APT004', citizenName: 'Pape Diouf', service: 'Paiement des taxes', date: new Date(new Date().setDate(new Date().getDate() + 5)), status: 'Annulé' },
];

export const municipalRoles = [
  "Maire",
  "Adjoint au Maire",
  "Secrétaire Général",
  "Chef de service financier",
  "Chef de service technique",
  "Urbaniste",
  "Officier d'état-civil",
  "Agent communautaire"
];
