'use client';

import { useRouter } from 'next/navigation';
import { Briefcase } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { municipalRoles } from '@/lib/data';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary text-primary-foreground p-3 rounded-full w-fit mb-4">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_commune_de_s%C3%A9bikotane.jpg/220px-Logo_commune_de_s%C3%A9bikotane.jpg"
              alt="Logo GLSEBI"
              width={80}
              height={80}
              className="rounded-full"
            />
          </div>
          <CardTitle className="text-3xl font-headline">GLSEBI</CardTitle>
          <CardDescription>Connectez-vous à votre espace municipal</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="role">
                <Briefcase className="inline-block mr-2 h-4 w-4" />
                Votre poste
              </Label>
              <Select required>
                <SelectTrigger id="role" className="w-full">
                  <SelectValue placeholder="Sélectionnez votre poste" />
                </SelectTrigger>
                <SelectContent>
                  {municipalRoles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="maire@glsebi.fr" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Se connecter
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
