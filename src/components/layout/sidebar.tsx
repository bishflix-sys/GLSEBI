'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  Users,
  Landmark,
  Map,
  FileText,
  Calendar,
  Wrench,
  Folder,
  Receipt,
  FilePlus2,
  Settings,
  BookText,
  UserCheck,
} from 'lucide-react';
import {
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from '@/components/ui/sidebar';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  { href: '/employees', icon: Users, label: 'Employés' },
  { href: '/agent-tracking', icon: UserCheck, label: 'Suivi des Agents' },
  { href: '/tax-calculator', icon: Landmark, label: 'Calcul des impôts' },
  { href: '/land-management', icon: Map, label: 'Gestion foncière' },
  { href: '/document-generation', icon: FileText, label: 'Génération de documents' },
  { href: '/appointments', icon: Calendar, label: 'Rendez-vous' },
  { href: '/maintenance', icon: Wrench, label: 'Maintenance' },
  { href: '/documents', icon: Folder, label: 'Gestion documentaire' },
  { href: '/receipts', icon: Receipt, label: 'Quittances' },
  { href: '/forms', icon: FilePlus2, label: 'Formulaires' },
  { href: '/deliberations', icon: BookText, label: 'Délibérations' },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
      <div className='flex flex-col h-full'>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Logo_commune_de_s%C3%A9bikotane.jpg/220px-Logo_commune_de_s%C3%A9bikotane.jpg"
              alt="Logo GLSEBI"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-xl font-semibold text-sidebar-foreground font-headline">GLSEBI</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={{ children: item.label }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            <SidebarSeparator />
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton tooltip={{children: "Paramètres"}}>
                        <Settings />
                        <span>Paramètres</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </div>
  );
}
