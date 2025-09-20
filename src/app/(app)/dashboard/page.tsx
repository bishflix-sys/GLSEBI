import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Wrench, Users, Calendar, Clock, BookText } from "lucide-react";
import { maintenanceTickets } from "@/lib/data";
import { appointments } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
    const openMaintenanceTickets = maintenanceTickets.filter(
        ticket => ticket.status === 'Ouvert' || ticket.status === 'En cours'
    ).slice(0, 5);

    const upcomingAppointments = appointments
        .filter(apt => apt.date >= new Date())
        .sort((a, b) => a.date.getTime() - b.date.getTime())
        .slice(0, 4);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Tableau de bord</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenus Quotidiens</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">750.000 FCFA</div>
            <p className="text-xs text-muted-foreground">+5.2% par rapport à hier</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Interventions en Cours</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openMaintenanceTickets.length}</div>
            <p className="text-xs text-muted-foreground">Tickets de maintenance ouverts</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Employés Actifs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">Total des employés municipaux</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rendez-vous Aujourd'hui</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Confirmés pour la journée</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
            <CardHeader>
                <CardTitle>Tickets de Maintenance Récents</CardTitle>
                <CardDescription>Aperçu des derniers tickets de maintenance nécessitant une attention.</CardDescription>
            </CardHeader>
            <CardContent>
                {openMaintenanceTickets.length > 0 ? (
                    <ul className="space-y-3">
                        {openMaintenanceTickets.map(ticket => (
                            <li key={ticket.id} className="flex items-center justify-between text-sm">
                                <div>
                                    <p className="font-medium">{ticket.service}: <span className="font-normal text-muted-foreground">{ticket.description}</span></p>
                                </div>
                                <Badge variant={ticket.priority === 'Haute' ? 'destructive' : 'secondary'}>{ticket.priority}</Badge>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">Aucun ticket de maintenance ouvert.</p>
                )}
                 <Button variant="outline" size="sm" className="mt-4" asChild>
                    <Link href="/maintenance">Voir tous les tickets</Link>
                </Button>
            </CardContent>
        </Card>
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle>Prochains Rendez-vous</CardTitle>
                 <CardDescription>Liste des rendez-vous à venir.</CardDescription>
            </CardHeader>
            <CardContent>
                 {upcomingAppointments.length > 0 ? (
                    <ul className="space-y-3">
                        {upcomingAppointments.map(apt => (
                             <li key={apt.id} className="flex items-start gap-4 text-sm">
                                <div className="text-center font-medium">
                                    <p className="text-lg">{apt.date.getDate()}</p>
                                    <p className="text-xs text-muted-foreground">{apt.date.toLocaleString('fr-FR', { month: 'short' })}</p>
                                </div>
                                <div>
                                    <p className="font-medium">{apt.citizenName}</p>
                                    <p className="text-muted-foreground">{apt.service}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 ) : (
                    <p className="text-sm text-muted-foreground">Aucun rendez-vous à venir.</p>
                 )}
                 <Button variant="outline" size="sm" className="mt-4" asChild>
                    <Link href="/appointments">Gérer les rendez-vous</Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
