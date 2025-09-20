'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Clock,
  Landmark,
  Map,
  FileText,
  Calendar,
  Wrench,
  Folder,
  Receipt,
  FilePlus2,
  Building2,
  Settings,
} from 'lucide-react';
import {
  Sidebar,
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
  { href: '/time-tracking', icon: Clock, label: 'Suivi du temps' },
  { href: '/tax-calculator', icon: Landmark, label: 'Calcul des impôts' },
  { href: '/land-management', icon: Map, label: 'Gestion foncière' },
  { href: '/document-generation', icon: FileText, label: 'Génération de documents' },
  { href: '/appointments', icon: Calendar, label: 'Rendez-vous' },
  { href: '/maintenance', icon: Wrench, label: 'Maintenance' },
  { href: '/documents', icon: Folder, label: 'Gestion documentaire' },
  { href: '/receipts', icon: Receipt, label: 'Quittances' },
  { href: '/forms', icon: FilePlus2, label: 'Formulaires' },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
      <div className='flex flex-col h-full'>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-8 w-8 text-sidebar-primary-foreground" />
            <span className="text-xl font-semibold text-sidebar-foreground font-headline">CityDesk</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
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
