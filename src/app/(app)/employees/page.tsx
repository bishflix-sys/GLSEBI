import Image from 'next/image';
import { PlusCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { employees } from '@/lib/data';
import Link from 'next/link';

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold font-headline">Liste des Employés</h1>
                <p className="text-muted-foreground">Gérez les employés de la municipalité.</p>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/employees/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Ajouter un employé
                </Link>
            </Button>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Employés</CardTitle>
          <CardDescription>
            Liste de tous les employés municipaux, avec leur type de contrat.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[100px] sm:table-cell">
                    <span className="sr-only">Avatar</span>
                  </TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Poste</TableHead>
                  <TableHead className="hidden md:table-cell">Département</TableHead>
                  <TableHead className="hidden lg:table-cell">Type de Contrat</TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id}>
                    <TableCell className="hidden sm:table-cell">
                      <Image
                        alt="Avatar de l'employé"
                        className="aspect-square rounded-full object-cover"
                        height="64"
                        src={employee.avatarUrl}
                        width="64"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.position}</TableCell>
                    <TableCell className="hidden md:table-cell">{employee.department}</TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Badge variant={employee.contractType === 'CDI' ? 'default' : 'secondary'}>
                        {employee.contractType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                        <Button size="sm" variant="outline">Modifier</Button>
                    </TableCell>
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
