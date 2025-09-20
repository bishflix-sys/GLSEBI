'use client'
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { appointments } from '@/lib/data';
import type { Appointment } from '@/lib/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import Link from 'next/link';


export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const getFilteredAppointments = () => {
        if (!date) return [];
        return appointments.filter(apt => 
            format(new Date(apt.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
        );
    };
    setFilteredAppointments(getFilteredAppointments());
  }, [date]);
  
  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold font-headline">Planification des Rendez-vous</h1>
                <p className="text-muted-foreground">Gérez les rendez-vous des citoyens et envoyez des rappels.</p>
            </div>
             <Button asChild>
                <Link href="/appointments/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Nouveau Rendez-vous
                </Link>
            </Button>
        </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-0">
               <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md w-full"
                locale={fr}
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                Rendez-vous pour le {date ? format(date, 'PPP', { locale: fr }) : '...'}
              </CardTitle>
              <CardDescription>
                Liste des rendez-vous prévus pour la date sélectionnée.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {filteredAppointments.length > 0 ? (
                <ul className="space-y-4">
                  {filteredAppointments.map((apt: Appointment) => (
                    <li key={apt.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 p-3 bg-secondary rounded-lg">
                      <div>
                        <p className="font-semibold">{apt.citizenName}</p>
                        <p className="text-sm text-muted-foreground">{apt.service}</p>
                      </div>
                      <Badge variant={apt.status === 'Confirmé' ? 'default' : apt.status === 'Annulé' ? 'destructive' : 'secondary'}>
                        {apt.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center text-muted-foreground py-10">
                  <p>Aucun rendez-vous prévu pour cette date.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
