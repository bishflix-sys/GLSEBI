'use client';
import { useState } from 'react';
import {
  Folder,
  File,
  Upload,
  Plus,
  Search,
  FolderPlus,
  FilePlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const fileSystem = [
  { name: 'Finances', type: 'folder', items: 5, size: '12.5 MB' },
  { name: 'Ressources Humaines', type: 'folder', items: 12, size: '25.2 MB' },
  { name: 'Urbanisme', type: 'folder', items: 8, size: '8.1 MB' },
  { name: 'Conseil Municipal', type: 'folder', items: 21, size: '45.8 MB' },
  { name: 'rapport_annuel_2023.pdf', type: 'file', size: '2.1 MB' },
  { name: 'budget_previsionnel_2024.xlsx', type: 'file', size: '780 KB' },
];

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFileSystem = fileSystem.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">
            Gestion Documentaire (GED)
          </h1>
          <p className="text-muted-foreground">
            Stockez et gérez tous les documents de la municipalité.
          </p>
        </div>
        <div className="flex gap-2 self-start sm:self-center">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" /> Importer
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Importer des documents</DialogTitle>
                <DialogDescription>
                  Sélectionnez les fichiers à importer dans le système.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Label htmlFor="files">Fichiers</Label>
                <Input id="files" type="file" multiple />
              </div>
              <DialogFooter>
                <Button type="submit">Importer</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Nouveau
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <FolderPlus className="mr-2 h-4 w-4" />
                Nouveau dossier
              </DropdownMenuItem>
              <DropdownMenuItem>
                <FilePlus className="mr-2 h-4 w-4" />
                Nouveau document
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Explorateur de Fichiers</CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher des documents..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredFileSystem.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-secondary cursor-pointer transition-colors"
              >
                {item.type === 'folder' ? (
                  <Folder className="h-12 w-12 text-primary" />
                ) : (
                  <File className="h-12 w-12 text-muted-foreground" />
                )}
                <span className="mt-2 text-sm font-medium text-center truncate w-full">
                  {item.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.type === 'folder'
                    ? `${item.items} éléments`
                    : item.size}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
