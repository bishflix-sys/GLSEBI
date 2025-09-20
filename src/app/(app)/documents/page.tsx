import { Folder, File, Upload, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const fileSystem = [
  { name: "Finances", type: "folder", items: 5, size: "12.5 MB" },
  { name: "Ressources Humaines", type: "folder", items: 12, size: "25.2 MB" },
  { name: "Urbanisme", type: "folder", items: 8, size: "8.1 MB" },
  { name: "Conseil Municipal", type: "folder", items: 21, size: "45.8 MB" },
  { name: "rapport_annuel_2023.pdf", type: "file", size: "2.1 MB" },
  { name: "budget_previsionnel_2024.xlsx", type: "file", size: "780 KB" },
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Gestion Documentaire (GED)</h1>
          <p className="text-muted-foreground">Stockez et gérez tous les documents de la municipalité.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" /> Importer
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Nouveau
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Explorateur de Fichiers</CardTitle>
           <div className="relative mt-2">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher des documents..." className="pl-8" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {fileSystem.map((item, index) => (
              <div key={index} className="flex flex-col items-center justify-center p-4 border rounded-lg hover:bg-secondary cursor-pointer transition-colors">
                {item.type === "folder" ? (
                  <Folder className="h-12 w-12 text-primary" />
                ) : (
                  <File className="h-12 w-12 text-muted-foreground" />
                )}
                <span className="mt-2 text-sm font-medium text-center truncate w-full">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {item.type === "folder" ? `${item.items} éléments` : item.size}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
