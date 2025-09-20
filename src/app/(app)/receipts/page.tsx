'use client'
import { useState } from 'react';
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ReceiptsPage() {
  const [receipt, setReceipt] = useState({
    payerName: 'Moussa Diop',
    amount: '50000',
    reason: 'Taxe foncière 2023',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setReceipt(prev => ({ ...prev, [id]: value }));
  };

  const handleGenerate = () => {
    setSubmitted(true);
  };
  
  const handlePrint = () => {
    window.print();
  };

  const today = new Date().toLocaleDateString('fr-FR');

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
                    <Input id="payerName" placeholder="Moussa Diop" value={receipt.payerName} onChange={handleChange} />
                </div>
                 <div>
                    <Label htmlFor="amount">Montant payé (FCFA)</Label>
                    <Input id="amount" type="number" placeholder="50000" value={receipt.amount} onChange={handleChange} />
                </div>
                 <div>
                    <Label htmlFor="reason">Motif du paiement</Label>
                    <Textarea id="reason" placeholder="Taxe foncière 2023" value={receipt.reason} onChange={handleChange} />
                </div>
                 <Button className="w-full" onClick={handleGenerate}>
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
                     {submitted ? (
                        <>
                            <div className="text-sm space-y-2">
                                <p><strong>Reçu de :</strong> {receipt.payerName}</p>
                                <p><strong>La somme de :</strong> {Number(receipt.amount).toLocaleString('fr-FR')} FCFA</p>
                                <p><strong>Pour :</strong> {receipt.reason}</p>
                                <p><strong>Date :</strong> {today}</p>
                            </div>
                            <div className="pt-4 text-xs text-center text-muted-foreground">
                                <p>Fait à Sebikotane, le {today}</p>
                                <p>Le Régisseur Municipal</p>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            <p>Aperçu non généré.</p>
                        </div>
                    )}
                </div>
                <Button className="w-full mt-4" onClick={handlePrint} disabled={!submitted}>
                    <Printer className="mr-2 h-4 w-4" />
                    Imprimer
                </Button>
            </CardContent>
        </Card>
      </div>
       <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
