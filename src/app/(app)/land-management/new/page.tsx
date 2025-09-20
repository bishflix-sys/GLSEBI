'use client';

import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function NewParcelPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Parcelle ajoutée',
      description: 'La nouvelle parcelle a été enregistrée avec succès.',
    });
    router.push('/land-management');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">
          Ajouter une nouvelle parcelle
        </h1>
        <p className="text-muted-foreground">
          Remplissez les informations ci-dessous pour enregistrer une nouvelle
          parcelle cadastrale.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Détails de la parcelle</CardTitle>
          <CardDescription>
            Veuillez fournir toutes les informations requises.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="id">Identifiant de la parcelle</Label>
                <Input
                  id="id"
                  name="id"
                  placeholder="Ex: PAR005"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="owner">Nom du propriétaire</Label>
                <Input
                  id="owner"
                  name="owner"
                  placeholder="Ex: Awa Cissé"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="area">Superficie (m²)</Label>
                <Input
                  id="area"
                  name="area"
                  type="number"
                  placeholder="Ex: 1500"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="Ex: 33, Rue de la Paix"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Annuler
              </Button>
              <Button type="submit">Enregistrer la parcelle</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
