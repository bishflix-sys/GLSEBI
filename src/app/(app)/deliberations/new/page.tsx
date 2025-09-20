'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function NewDeliberationPage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission
        console.log("New deliberation submitted");
        toast({
            title: "Délibération enregistrée",
            description: "La nouvelle délibération a été ajoutée avec succès.",
        });
        router.push('/deliberations');
    }

  return (
    <div className="space-y-6">
       <div>
            <h1 className="text-3xl font-bold font-headline">Saisir une nouvelle délibération</h1>
            <p className="text-muted-foreground">Remplissez les informations ci-dessous pour enregistrer une délibération.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Détails de la délibération</CardTitle>
                <CardDescription>Veuillez fournir toutes les informations requises.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Titre</Label>
                        <Input id="title" name="title" placeholder="Ex: Approbation du budget..." required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="date">Date de la séance</Label>
                        <Input id="date" name="date" type="date" required />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="summary">Résumé</Label>
                        <Textarea id="summary" name="summary" placeholder="Un bref résumé de la décision prise." rows={3} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="content">Contenu complet</Label>
                        <Textarea id="content" name="content" placeholder="Le contenu textuel intégral de la délibération." rows={10} required />
                    </div>
                     <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
                        <Button type="submit">Enregistrer</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
