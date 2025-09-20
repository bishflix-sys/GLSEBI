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
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 xl:min-h-screen">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
             <div className="mx-auto bg-primary text-primary-foreground p-3 rounded-full w-fit mb-4">
                <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_commune_de_s%C3%A9bikotane.jpg/220px-Logo_commune_de_s%C3%A9bikotane.jpg"
                alt="Logo GLSEBI"
                width={80}
                height={80}
                className="rounded-full"
                />
            </div>
            <h1 className="text-3xl font-bold">GLSEBI</h1>
            <p className="text-balance text-muted-foreground">
              Connectez-vous à votre espace municipal
            </p>
          </div>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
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
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="maire@glsebi.fr"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Mot de passe</Label>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              Se connecter
            </Button>
          </form>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        <Image
          src="https://picsum.photos/seed/senegal/1920/1080"
          alt="Image"
          width="1920"
          height="1080"
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
          data-ai-hint="city hall senegal"
        />
      </div>
    </div>
  );
}
