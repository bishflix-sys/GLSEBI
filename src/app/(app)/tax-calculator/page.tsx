'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Landmark, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { calculateTax } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Landmark className="mr-2 h-4 w-4" />}
      Calculer les Impôts
    </Button>
  );
}

export default function TaxCalculatorPage() {
  const initialState = { message: undefined, errors: {}, result: undefined };
  const [state, dispatch] = useFormState(calculateTax, initialState);

  return (
    <div className="space-y-6">
       <div>
            <h1 className="text-3xl font-bold font-headline">Outil de Calcul des Impôts</h1>
            <p className="text-muted-foreground">Calculez automatiquement les impôts et générez des rapports financiers.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Informations Fiscales</CardTitle>
            <CardDescription>
              Saisissez les informations nécessaires pour le calcul des impôts. L'IA ajustera les calculs si nécessaire.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={dispatch} className="space-y-4">
              <div>
                <Label htmlFor="taxCriteria">Critères Fiscaux Prédéfinis</Label>
                <Textarea
                  id="taxCriteria"
                  name="taxCriteria"
                  placeholder="Ex: Taux d'imposition de base de 20%, abattement de 10% pour les familles..."
                  rows={4}
                  aria-describedby="taxCriteria-error"
                />
                 {state.errors?.taxCriteria && <p id="taxCriteria-error" className="text-sm font-medium text-destructive">{state.errors.taxCriteria}</p>}
              </div>
              <div>
                <Label htmlFor="financialData">Données Financières</Label>
                <Textarea
                  id="financialData"
                  name="financialData"
                  placeholder="Ex: Revenu brut: 1.000.000 FCFA, Dépenses déductibles: 150.000 FCFA..."
                  rows={4}
                  aria-describedby="financialData-error"
                />
                 {state.errors?.financialData && <p id="financialData-error" className="text-sm font-medium text-destructive">{state.errors.financialData}</p>}
              </div>
              <div>
                <Label htmlFor="localParticularities">Particularités Locales (Optionnel)</Label>
                <Input
                  id="localParticularities"
                  name="localParticularities"
                  placeholder="Ex: Taxe municipale additionnelle de 1.5%"
                />
              </div>
              <div>
                <Label htmlFor="discountsCredits">Rabais/Crédits (Optionnel)</Label>
                <Input
                  id="discountsCredits"
                  name="discountsCredits"
                  placeholder="Ex: Crédit d'impôt pour rénovation: 200.000 FCFA"
                />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
            <Card className="flex-grow">
                <CardHeader>
                    <CardTitle>Résultats du Calcul</CardTitle>
                    <CardDescription>Les résultats du calcul des impôts apparaîtront ici.</CardDescription>
                </CardHeader>
                <CardContent>
                    {state.result ? (
                        <div className="space-y-4">
                            <div>
                                <h3 className="font-semibold">Impôt Calculé</h3>
                                <p className="text-2xl font-bold text-primary">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF' }).format(state.result.calculatedTax)}
                                </p>
                            </div>
                           
                            <Alert>
                                <Sparkles className="h-4 w-4" />
                                <AlertTitle>Explication des Ajustements (par IA)</AlertTitle>
                                <AlertDescription>
                                    <div className="prose prose-sm max-w-none">
                                        {state.result.adjustmentsExplanation}
                                    </div>
                                </AlertDescription>
                            </Alert>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-48 bg-muted/50 rounded-md">
                            <p className="text-muted-foreground">En attente de calcul...</p>
                        </div>
                    )}
                    {state.message && !state.errors && !state.result && (
                         <p className="text-sm font-medium text-destructive mt-4">{state.message}</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
