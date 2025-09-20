'use client';

import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { deliberations } from '@/lib/data';
import { Printer, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DeliberationDetailPage() {
  const params = useParams();
  const { id } = params;

  const deliberation = deliberations.find((d) => d.id === id);

  if (!deliberation) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Délibération non trouvée.</p>
      </div>
    );
  }
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
                <Link href="/deliberations">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div>
                <p className="text-sm text-muted-foreground">
                    Séance du {new Date(deliberation.date).toLocaleDateString('fr-FR')}
                </p>
                <h1 className="text-3xl font-bold font-headline">
                    {deliberation.title}
                </h1>
            </div>
        </div>
        <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Imprimer
        </Button>
      </div>

        <Card>
            <CardHeader>
                <CardTitle>Résumé de la délibération</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground italic">{deliberation.summary}</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Contenu de la délibération</CardTitle>
                <CardDescription>
                    Texte intégral de la décision du conseil municipal.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="prose prose-sm max-w-none">
                   <pre className="whitespace-pre-wrap font-body bg-secondary/30 p-4 rounded-md">{deliberation.content}</pre>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
