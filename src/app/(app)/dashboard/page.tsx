'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Landmark, Wrench, Users, Calendar } from "lucide-react";
import { maintenanceTickets } from "@/lib/data";
import { appointments } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Appointment, MaintenanceTicket } from '@/lib/types';

type Period = 'day' | 'month' | 'year';

const statsData = {
  day: {
    revenue: 750000,
    revenueComparison: "+5.2% par rapport à hier",
    appointments: 12,
    appointmentsLabel: "Confirmés pour la journée",
  },
  month: {
    revenue: 22500000,
    revenueComparison: "+8.1% par rapport au mois dernier",
    appointments: 360,
    appointmentsLabel: "Planifiés ce mois-ci",
  },
  year: {
    revenue: 270000000,
    revenueComparison: "+12.5% par rapport à l'année dernière",
    appointments: 4320,
    appointmentsLabel: "Planifiés cette année",
  },
};

export default function DashboardPage() {
    const [period, setPeriod] = useState<Period>('day');

    const openMaintenanceTickets: MaintenanceTicket[] = maintenanceTickets.filter(
        ticket => ticket.status === 'Ouvert' || ticket.status === 'En cours'
    ).slice(0, 5);

    const upcomingAppointments: Appointment[] = appointments
        .filter(apt => new Date(apt.date) >= new Date())
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 4);
    
    const currentStats = statsData[period];

  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold font-headline">Tableau de bord</h1>
            <Tabs value={period} onValueChange={(value) => setPeriod(value as Period)} className="w-full sm:w-auto">
              <TabsList className="grid w-full grid-cols-3 sm:w-auto">
                <TabsTrigger value="day">Jour</TabsTrigger>
                <TabsTrigger value="month">Mois</TabsTrigger>
                <TabsTrigger value="year">Année</TabsTrigger>
              </TabsList>
            </Tabs>
        </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
                {period === 'day' ? 'Revenus Quotidiens' : period === 'month' ? 'Revenus Mensuels' : 'Revenus Annuels'}
            </CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStats.revenue.toLocaleString('fr-FR')} FCFA</div>
            <p className="text-xs text-muted-foreground">{currentStats.revenueComparison}</p>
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
            <CardTitle className="text-sm font-medium">
                {period === 'day' ? 'Rendez-vous Aujourd\'hui' : period === 'month' ? 'Rendez-vous du Mois' : 'Rendez-vous de l\'Année'}
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentStats.appointments}</div>
            <p className="text-xs text-muted-foreground">{currentStats.appointmentsLabel}</p>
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
                                    <p className="text-lg">{new Date(apt.date).getDate()}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(apt.date).toLocaleString('fr-FR', { month: 'short' })}</p>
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
