'use client';
import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Loader2, Wand2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { generateDocument } from './actions';
import { useFormState, useFormStatus } from 'react-dom';

const templates = [
  { id: 'TPL001', name: 'Certificat de résidence', description: 'Génère un certificat de résidence pour un citoyen.' },
  { id: 'TPL002', name: 'Lettre de recommandation', description: 'Génère une lettre de recommandation standard.' },
  { id: 'TPL003', name: 'Contrat de travail (CDD)', description: 'Modèle de contrat à durée déterminée.' },
  { id: 'TPL004', name: 'Rapport d\'activité mensuel', description: 'Génère le rapport d\'activité du mois.' },
  { id: 'TPL005', name: 'Autorisation de construire', description: 'Modèle officiel d\'autorisation de construire.' },
];

type Template = typeof templates[0];

function GenerateButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Générer le document
        </Button>
    )
}

export default function DocumentGenerationPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const initialState = { documentContent: undefined, error: undefined };
  const [state, dispatch] = useFormState(generateDocument, initialState);
  
  const handleOpenDialog = (template: Template) => {
    setSelectedTemplate(template);
    // Reset form state when opening a new dialog
    dispatch({ type: 'reset' });
    formRef.current?.reset();
    setIsOpen(true);
  }

  useEffect(() => {
    if (state?.documentContent) {
        // The content is now part of the state, no need for separate state management
    }
  }, [state]);

  const handleFormAction = (formData: FormData) => {
    dispatch(formData);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Génération de Documents</h1>
        <p className="text-muted-foreground">
          Créez des documents et rapports à partir de modèles préconçus.
        </p>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
                <Button className="w-full" onClick={() => handleOpenDialog(template)}>
                  <Download className="mr-2 h-4 w-4" />
                  Générer
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedTemplate && (
          <DialogContent className="sm:max-w-[600px]">
             <form action={handleFormAction} ref={formRef}>
                 <DialogHeader>
                    <DialogTitle>Générer: {selectedTemplate.name}</DialogTitle>
                    <DialogDescription>
                        Fournissez les détails nécessaires et l'IA rédigera le document pour vous.
                    </DialogDescription>
                </DialogHeader>
                
                <div className="py-4 space-y-4">
                     <input type="hidden" name="templateName" value={selectedTemplate.name} />
                    <div>
                        <Label htmlFor="details">Détails pertinents</Label>
                        <Textarea id="details" name="details" placeholder="Ex: Nom du citoyen: Ousmane Sembène, Adresse: Villa 12, Cité Soleil..." rows={5} required />
                    </div>

                    {state.documentContent && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Document Généré</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="prose prose-sm max-w-none border rounded-md p-4 bg-secondary/30 max-h-60 overflow-y-auto">
                                    <pre className="whitespace-pre-wrap font-body">{state.documentContent}</pre>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                     {state.error && (
                        <p className="text-sm text-destructive">{state.error}</p>
                    )}

                </div>

                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => setIsOpen(false)}>Fermer</Button>
                    <GenerateButton />
                </DialogFooter>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
