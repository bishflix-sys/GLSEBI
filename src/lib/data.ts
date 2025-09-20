import type { Employee, MaintenanceTicket, LandParcel, Appointment, Deliberation } from './types';
import employeesData from './employees.json';
import maintenanceTicketsData from './maintenance-tickets.json';
import landParcelsData from './land-parcels.json';
import appointmentsData from './appointments.json';
import deliberationsData from './deliberations.json';

export const employees: Employee[] = employeesData;
export const maintenanceTickets: MaintenanceTicket[] = maintenanceTicketsData;
export const landParcels: LandParcel[] = landParcelsData;
export const deliberations: Deliberation[] = deliberationsData;

export const appointments: Appointment[] = appointmentsData.map(apt => ({
    ...apt,
    date: new Date(apt.date),
}));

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
