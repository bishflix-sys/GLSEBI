'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { employees as allEmployees } from '@/lib/data';
import type { Employee } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

type EmployeeWithStatus = Employee & { isActive: boolean };

export default function AgentTrackingPage() {
  const [employees, setEmployees] = useState<EmployeeWithStatus[]>(
    allEmployees.map((emp, index) => ({
      ...emp,
      // Let's set some initial statuses for demonstration
      isActive: index % 2 === 0,
    }))
  );

  const handleStatusChange = (employeeId: string, isActive: boolean) => {
    setEmployees(prevEmployees =>
      prevEmployees.map(emp =>
        emp.id === employeeId ? { ...emp, isActive } : emp
      )
    );
  };

  const activeAgents = employees.filter(emp => emp.isActive).length;
  const inactiveAgents = employees.length - activeAgents;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Suivi des Agents</h1>
        <p className="text-muted-foreground">
          Visualisez en temps réel le statut des employés municipaux.
        </p>
      </div>

       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Agents Actifs</CardTitle>
             <CardDescription>Employés actuellement en service.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{activeAgents}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Agents Inactifs</CardTitle>
            <CardDescription>Employés actuellement hors service.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{inactiveAgents}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Statut des Employés</CardTitle>
          <CardDescription>
            Activez ou désactivez le statut de travail de chaque agent.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {employees.map(employee => (
              <div
                key={employee.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={employee.avatarUrl} alt={employee.name} />
                    <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{employee.name}</p>
                    <p className="text-sm text-muted-foreground">{employee.position}</p>
                  </div>
                </div>
                 <div className="flex items-center gap-4 mt-4 sm:mt-0">
                    <Badge variant={employee.isActive ? 'default' : 'destructive'}>
                        {employee.isActive ? 'Actif' : 'Inactif'}
                    </Badge>
                    <Switch
                        id={`status-${employee.id}`}
                        checked={employee.isActive}
                        onCheckedChange={(checked) => handleStatusChange(employee.id, checked)}
                        aria-label={`Statut de ${employee.name}`}
                    />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
