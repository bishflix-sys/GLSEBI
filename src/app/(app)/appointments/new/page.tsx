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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function NewAppointmentPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Rendez-vous enregistré',
      description: 'Le nouveau rendez-vous a été ajouté avec succès.',
    });
    router.push('/appointments');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Nouveau Rendez-vous</h1>
        <p className="text-muted-foreground">
          Planifiez un nouveau rendez-vous pour un citoyen.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Détails du rendez-vous</CardTitle>
          <CardDescription>
            Veuillez fournir toutes les informations requises.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="citizenName">Nom du citoyen</Label>
                <Input
                  id="citizenName"
                  name="citizenName"
                  placeholder="Ex: Mariama Ba"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Service demandé</Label>
                <Input
                  id="service"
                  name="service"
                  placeholder="Ex: État-Civil"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date du rendez-vous</Label>
                <Input id="date" name="date" type="date" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Heure du rendez-vous</Label>
                <Input id="time" name="time" type="time" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Statut</Label>
                <Select name="status" defaultValue="Confirmé">
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Confirmé">Confirmé</SelectItem>
                    <SelectItem value="En attente">En attente</SelectItem>
                    <SelectItem value="Annulé">Annulé</SelectItem>
                  </SelectContent>
                </Select>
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
              <Button type="submit">Enregistrer</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
