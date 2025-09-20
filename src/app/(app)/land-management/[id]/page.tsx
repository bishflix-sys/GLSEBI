'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { landParcels } from '@/lib/data';
import { Printer, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ParcelDetailPage() {
  const params = useParams();
  const { id } = params;

  const parcel = landParcels.find((p) => p.id === id);

  if (!parcel) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Parcelle non trouvée.</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
            <Link href="/land-management">
                <ArrowLeft className="h-4 w-4" />
            </Link>
        </Button>
        <div>
            <h1 className="text-xl sm:text-3xl font-bold font-headline">
                Détails de la Parcelle: {parcel.id}
            </h1>
            <p className="text-muted-foreground">
                Consultez les informations et le plan de la parcelle.
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informations Détaillées</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold">Propriétaire</p>
                <p className="text-muted-foreground">{parcel.owner}</p>
              </div>
              <div>
                <p className="font-semibold">Adresse</p>
                <p className="text-muted-foreground">{parcel.address}</p>
              </div>
              <div>
                <p className="font-semibold">Superficie</p>
                <p className="text-muted-foreground">
                  {parcel.area.toLocaleString('fr-FR')} m²
                </p>
              </div>
              <div>
                <p className="font-semibold">Dernière Mise à Jour</p>
                <p className="text-muted-foreground">
                  {new Date(parcel.lastUpdated).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </CardContent>
          </Card>
           <Button onClick={handlePrint} className="w-full">
            <Printer className="mr-2 h-4 w-4" />
            Imprimer le Plan
          </Button>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Plan Cadastral</CardTitle>
              <CardDescription>
                Visualisation du plan de la parcelle.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden aspect-video">
                <Image
                  alt={`Plan de la parcelle ${parcel.id}`}
                  src={`https://picsum.photos/seed/${parcel.id}/800/600`}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                  data-ai-hint="map blueprint"
                />
              </div>
            </CardContent>
          </Card>
        </div>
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
              height: 100%;
            }
          }
        `}</style>
    </div>
  );
}
