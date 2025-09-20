'use client'
import { PlusCircle, Filter } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from "@/components/ui/badge";
import { maintenanceTickets } from "@/lib/data";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function MaintenancePage() {
  return (
    <div className="space-y-6">
       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold font-headline">Gestion des Tickets de Maintenance</h1>
                <p className="text-muted-foreground">Suivez les interventions pour les services municipaux.</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-center">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filtre
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filtrer par statut</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuCheckboxItem checked>Ouvert</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>En cours</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Résolu</DropdownMenuCheckboxItem>
                        <DropdownMenuCheckboxItem>Fermé</DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button asChild>
                    <Link href="/maintenance/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Nouveau Ticket
                    </Link>
                </Button>
            </div>
        </div>

      <Card>
        <CardHeader>
          <CardTitle>Tickets de Maintenance</CardTitle>
          <CardDescription>
            Liste de toutes les interventions de maintenance en cours et passées.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead className="hidden md:table-cell">Description</TableHead>
                  <TableHead>Priorité</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="hidden sm:table-cell">Date d'ouverture</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {maintenanceTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell className="font-mono">{ticket.id}</TableCell>
                    <TableCell>{ticket.service}</TableCell>
                    <TableCell className="hidden md:table-cell max-w-xs truncate">{ticket.description}</TableCell>
                    <TableCell>
                       <Badge variant={ticket.priority === 'Haute' ? 'destructive' : 'secondary'}>
                          {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={ticket.status === 'Ouvert' || ticket.status === 'En cours' ? 'default' : 'outline'}>
                          {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{new Date(ticket.dateOpened).toLocaleDateString('fr-FR')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
