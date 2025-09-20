'use client';
import { PlusCircle, Upload } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { landParcels } from '@/lib/data';

export default function LandManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Gestion Foncière</h1>
          <p className="text-muted-foreground">
            Gérez les données parcellaires et les permis de construire.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Importer des données
          </Button>
          <Button asChild>
            <Link href="/land-management/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter une parcelle
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Parcelles Cadastrales</CardTitle>
          <CardDescription>
            Liste des parcelles, propriétaires, et informations associées.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Identifiant</TableHead>
                <TableHead>Propriétaire</TableHead>
                <TableHead>Superficie (m²)</TableHead>
                <TableHead>Adresse</TableHead>
                <TableHead>Dernière Mise à Jour</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {landParcels.map((parcel) => (
                <TableRow key={parcel.id}>
                  <TableCell className="font-medium">{parcel.id}</TableCell>
                  <TableCell>{parcel.owner}</TableCell>
                  <TableCell>{parcel.area.toLocaleString('fr-FR')}</TableCell>
                  <TableCell>{parcel.address}</TableCell>
                  <TableCell>
                    {new Date(parcel.lastUpdated).toLocaleDateString('fr-FR')}
                  </TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/land-management/${parcel.id}`}>
                        Consulter
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
