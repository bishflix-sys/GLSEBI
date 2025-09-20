'use client'
import { useState } from "react";
import Link from "next/link";
import { PlusCircle, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { deliberations as allDeliberations } from "@/lib/data";

export default function DeliberationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredDeliberations = allDeliberations.filter(d => 
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Registre des Délibérations</h1>
          <p className="text-muted-foreground">Consultez et gérez les délibérations du conseil municipal.</p>
        </div>
        <Button asChild>
          <Link href="/deliberations/new">
            <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle Délibération
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rechercher une délibération</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Rechercher par mot-clé, titre..." 
              className="pl-8" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Titre</TableHead>
                <TableHead className="hidden md:table-cell">Résumé</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDeliberations.map((deliberation) => (
                <TableRow key={deliberation.id}>
                  <TableCell>{new Date(deliberation.date).toLocaleDateString('fr-FR')}</TableCell>
                  <TableCell className="font-medium max-w-xs truncate">{deliberation.title}</TableCell>
                  <TableCell className="hidden md:table-cell max-w-md truncate">{deliberation.summary}</TableCell>
                  <TableCell>
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/deliberations/${deliberation.id}`}>Consulter</Link>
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
