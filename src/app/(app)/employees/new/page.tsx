'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { municipalRoles } from "@/lib/data";
import { useRouter } from "next/navigation";

export default function NewEmployeePage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send data to an API
        console.log("Form submitted");
        toast({
            title: "Employé ajouté",
            description: "Le nouvel employé a été enregistré avec succès.",
        });
        // For now, we'll just navigate back to the employees list
        router.push('/employees');
    }

  return (
    <div className="space-y-6">
       <div>
            <h1 className="text-3xl font-bold font-headline">Ajouter un nouvel employé</h1>
            <p className="text-muted-foreground">Remplissez les informations ci-dessous pour créer un nouveau profil employé.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Détails de l'employé</CardTitle>
                <CardDescription>Veuillez fournir toutes les informations requises.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nom complet</Label>
                            <Input id="name" name="name" placeholder="Amadou Diallo" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Adresse e-mail</Label>
                            <Input id="email" name="email" type="email" placeholder="amadou.diallo@glsebi.fr" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="position">Poste</Label>
                             <Select name="position" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionnez un poste" />
                                </SelectTrigger>
                                <SelectContent>
                                    {municipalRoles.map(role => (
                                        <SelectItem key={role} value={role}>{role}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="department">Département</Label>
                            <Input id="department" name="department" placeholder="Administration" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="contractType">Type de Contrat</Label>
                            <Select name="contractType" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Sélectionnez un type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="CDI">CDI</SelectItem>
                                    <SelectItem value="CDD">CDD</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => router.back()}>Annuler</Button>
                        <Button type="submit">Enregistrer l'employé</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
