import type { Employee, MaintenanceTicket, LandParcel, Appointment } from './types';

export const employees: Employee[] = [
  { id: 'EMP001', name: 'Jean Dupont', position: 'Maire', department: 'Administration', contractType: 'CDI', email: 'jean.dupont@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP001` },
  { id: 'EMP002', name: 'Marie Curie', position: 'Secrétaire Générale', department: 'Secrétariat', contractType: 'CDI', email: 'marie.curie@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP002` },
  { id: 'EMP003', name: 'Pierre Martin', position: 'Directeur Financier', department: 'Affaires Financières', contractType: 'CDI', email: 'pierre.martin@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP003` },
  { id: 'EMP004', name: 'Sophie Bernard', position: 'Ingénieur en Chef', department: 'Services Techniques', contractType: 'CDI', email: 'sophie.bernard@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP004` },
  { id: 'EMP005', name: 'Lucas Petit', position: 'Urbaniste', department: 'Planification', contractType: 'CDD', email: 'lucas.petit@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP005` },
  { id: 'EMP006', name: 'Camille Dubois', position: 'Officier d\'État-Civil', department: 'État-Civil', contractType: 'CDI', email: 'camille.dubois@citydesk.fr', avatarUrl: `https://i.pravatar.cc/150?u=EMP006` },
];

export const maintenanceTickets: MaintenanceTicket[] = [
  { id: 'TKT001', service: 'Voirie', description: 'Nid-de-poule dangereux Rue de la République', status: 'Ouvert', priority: 'Haute', assignedTo: 'Services Techniques', dateOpened: '2023-10-26' },
  { id: 'TKT002', service: 'Espaces Verts', description: 'Élagage arbre menaçant Parc Monceau', status: 'En cours', priority: 'Moyenne', assignedTo: 'Services Techniques', dateOpened: '2023-10-25' },
  { id: 'TKT003', service: 'Éclairage Public', description: 'Lampadaire en panne Place de la Concorde', status: 'Résolu', priority: 'Basse', assignedTo: 'Services Techniques', dateOpened: '2023-10-24' },
  { id: 'TKT004', service: 'Bâtiments', description: 'Fuite d\'eau à la Mairie', status: 'Fermé', priority: 'Haute', assignedTo: 'Services Techniques', dateOpened: '2023-10-20' },
];

export const landParcels: LandParcel[] = [
  { id: 'PAR001', owner: 'Famille Martin', area: 1200, address: '15 Rue du Chêne', lastUpdated: '2023-08-15' },
  { id: 'PAR002', owner: 'SCI Immo Invest', area: 3500, address: 'Zone Industrielle Nord', lastUpdated: '2023-09-01' },
  { id: 'PAR003', owner: 'Municipalité', area: 15000, address: 'Parc Central', lastUpdated: '2022-05-20' },
  { id: 'PAR004', owner: 'Jean Lefebvre', area: 850, address: '22 Avenue des Lilas', lastUpdated: '2023-10-10' },
];

export const appointments: Appointment[] = [
    { id: 'APT001', citizenName: 'Hélène Duval', service: 'État-Civil', date: new Date(new Date().setDate(new Date().getDate() + 2)), status: 'Confirmé' },
    { id: 'APT002', citizenName: 'Bernard Arnault', service: 'Urbanisme', date: new Date(new Date().setDate(new Date().getDate() + 3)), status: 'Confirmé' },
    { id: 'APT003', citizenName: 'Claire Simon', service: 'Demande de bourse', date: new Date(new Date().setDate(new Date().getDate() + 3)), status: 'En attente' },
    { id: 'APT004', citizenName: 'Michel Platini', service: 'Paiement des taxes', date: new Date(new Date().setDate(new Date().getDate() + 5)), status: 'Annulé' },
];

export const municipalRoles = [
  "MAIRE",
  "BUREAU MUNICIPAL",
  "SECRETARIAT",
  "DIVISION DES AFFAIRES FINANCIER",
  "DIVISION DES SERVICES TECHNIQUES",
  "DIVISION DE LA PLANIFICATION ET DES COMPETENCES TRANSFERE",
  "ETAT-CIVIL",
  "FOYER DES JEUNES"
];
