import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

const templates = [
  { id: 'TPL001', name: 'Lettre d\'arrivée', description: 'Génère une lettre standard pour un nouvel arrivant.' },
  { id: 'TPL002', name: 'Lettre de départ', description: 'Génère une lettre de départ pour un employé.' },
  { id: 'TPL003', name: 'Contrat de travail (CDI)', description: 'Modèle de contrat à durée indéterminée.' },
  { id: 'TPL004', name: 'Rapport financier mensuel', description: 'Génère le rapport financier du mois.' },
  { id: 'TPL005', name: 'Permis de construire', description: 'Modèle officiel de permis de construire.' },
];

export default function DocumentGenerationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Génération de Documents</h1>
        <p className="text-muted-foreground">
          Créez des documents et rapports à partir de modèles préconçus.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((template) => (
          <Card key={template.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                {template.name}
              </CardTitle>
              <CardDescription>{template.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Générer
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
