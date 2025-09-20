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

const timeEntries = [
    { date: "2023-10-27", hours: 8, status: "Approuvé" },
    { date: "2023-10-26", hours: 7.5, status: "Approuvé" },
    { date: "2023-10-25", hours: 8, status: "En attente" },
    { date: "2023-10-24", hours: 0, status: "Congé" },
];

export default function TimeTrackingPage() {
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
                                <TableCell>{entry.date}</TableCell>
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
                <Button className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Enregistrer les heures
                </Button>
                <Button variant="outline" className="w-full">Demander un congé</Button>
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
                selected={new Date()}
                className="rounded-md border"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
