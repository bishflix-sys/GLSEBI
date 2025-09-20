import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilePlus2, Award } from "lucide-react";

const forms = [
  { 
    id: 'FORM001', 
    name: 'Demande d\'emploi RH', 
    description: 'Remplissez ce formulaire pour postuler à un poste au sein de la municipalité.',
    icon: FilePlus2
  },
  { 
    id: 'FORM002', 
    name: 'Demande de bourse', 
    description: 'Formulaire de demande d\'une bourse municipale pour les étudiants.',
    icon: Award
  },
];

export default function FormsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Formulaires RH et Bourses</h1>
        <p className="text-muted-foreground">
          Accédez aux formulaires de demande d'emploi et de bourse.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {forms.map((form) => (
          <Card key={form.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <form.icon className="h-5 w-5 text-primary" />
                {form.name}
              </CardTitle>
              <CardDescription>{form.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">
                Remplir le formulaire
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
