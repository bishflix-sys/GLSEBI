import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ReceiptsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Impression de Quittance</h1>
        <p className="text-muted-foreground">Générez une quittance pour un paiement effectué.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Détails du Paiement</CardTitle>
                <CardDescription>Remplissez les informations pour générer la quittance.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="payerName">Nom du payeur</Label>
                    <Input id="payerName" placeholder="Moussa Diop" />
                </div>
                 <div>
                    <Label htmlFor="amount">Montant payé (FCFA)</Label>
                    <Input id="amount" type="number" placeholder="50000" />
                </div>
                 <div>
                    <Label htmlFor="reason">Motif du paiement</Label>
                    <Textarea id="reason" placeholder="Taxe foncière 2023" />
                </div>
                 <Button className="w-full">
                    Générer l'aperçu
                </Button>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Aperçu de la Quittance</CardTitle>
                <CardDescription>Vérifiez les informations avant d'imprimer.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg p-6 space-y-6 bg-secondary/30 min-h-[300px]">
                    <div className="text-center">
                        <h2 className="text-xl font-bold font-headline">Quittance de Paiement</h2>
                        <p className="text-sm text-muted-foreground">Commune de Sebikotane</p>
                    </div>
                    <div className="text-sm space-y-2">
                        <p><strong>Reçu de :</strong> Moussa Diop</p>
                        <p><strong>La somme de :</strong> 50 000 FCFA</p>
                        <p><strong>Pour :</strong> Taxe foncière 2023</p>
                        <p><strong>Date :</strong> {new Date().toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div className="pt-4 text-xs text-center text-muted-foreground">
                        <p>Fait à Sebikotane, le {new Date().toLocaleDateString('fr-FR')}</p>
                        <p>Le Régisseur Municipal</p>
                    </div>
                </div>
                <Button className="w-full mt-4">
                    <Printer className="mr-2 h-4 w-4" />
                    Imprimer
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
