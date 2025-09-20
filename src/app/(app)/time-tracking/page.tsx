'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { FileDown, PlusCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const timeEntries = [
    { date: "2023-10-27", hours: 8, status: "Approuvé" },
    { date: "2023-10-26", hours: 7.5, status: "Approuvé" },
    { date: "2023-10-25", hours: 8, status: "En attente" },
    { date: "2023-10-24", hours: 0, status: "Congé" },
];

export default function TimeTrackingPage() {
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold font-headline">Suivi du Temps de Travail</h1>
                <p className="text-muted-foreground">Enregistrez vos heures, suivez votre présence et demandez des congés.</p>
            </div>
        </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Feuille de Temps</CardTitle>
                    <CardDescription>Vos heures enregistrées pour la période en cours.</CardDescription>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Heures Travaillées</TableHead>
                            <TableHead>Statut</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {timeEntries.map(entry => (
                            <TableRow key={entry.date}>
                                <TableCell>{new Date(entry.date).toLocaleDateString('fr-FR')}</TableCell>
                                <TableCell>{entry.hours}</TableCell>
                                <TableCell>
                                    <Badge variant={entry.status === "Approuvé" ? "default" : "secondary"}>{entry.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Dialog>
                    <DialogTrigger asChild>
                        <Button className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Enregistrer les heures
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                         <DialogHeader>
                            <DialogTitle>Enregistrer les heures</DialogTitle>
                            <DialogDescription>
                                Saisissez vos heures pour un jour spécifique.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="date" className="text-right">Date</Label>
                                <Input id="date" type="date" className="col-span-3" defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="hours" className="text-right">Heures</Label>
                                <Input id="hours" type="number" step="0.5" className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Enregistrer</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
                
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">Demander un congé</Button>
                    </DialogTrigger>
                     <DialogContent>
                         <DialogHeader>
                            <DialogTitle>Demande de congé</DialogTitle>
                            <DialogDescription>
                                Remplissez les détails de votre demande de congé.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="startDate" className="text-right">Date de début</Label>
                                <Input id="startDate" type="date" className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="endDate" className="text-right">Date de fin</Label>
                                <Input id="endDate" type="date" className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="reason" className="text-right">Motif</Label>
                               <Textarea id="reason" className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Soumettre</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                 <Button variant="secondary" className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Exporter pour la paie
                </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
