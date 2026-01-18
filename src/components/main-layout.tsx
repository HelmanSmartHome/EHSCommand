'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  ListChecks,
  GraduationCap,
  HeartHandshake,
  ShieldAlert,
  Megaphone,
  Sparkles,
  Download,
  Settings,
  PlusCircle,
  PanelLeft,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';

const navItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/actions', icon: ListChecks, label: 'Actions' },
  { href: '/training', icon: GraduationCap, label: 'Training' },
  { href: '/culture', icon: HeartHandshake, label: 'Culture' },
  { href: '/sifp', icon: ShieldAlert, label: 'SIFp' },
  { href: '/communications', icon: Megaphone, label: 'Comms' },
  { href: '/ai-assistant', icon: Sparkles, label: 'AI Assistant' },
  { href: '/export', icon: Download, label: 'Export' },
];

const AppLogo = () => (
  <div className="flex items-center gap-2.5 px-2">
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
      <ShieldAlert className="h-5 w-5 text-primary-foreground" />
    </div>
    <h1 className="font-headline text-xl font-semibold text-sidebar-foreground">
      EHS Command
    </h1>
  </div>
);

const UserProfile = () => {
  const avatar = PlaceHolderImages.find((img) => img.id === 'user-avatar-1');
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-10 w-10 border">
        {avatar && <AvatarImage src={avatar.imageUrl} alt="User" />}
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-sidebar-foreground">
          Jane Doe
        </span>
        <span className="text-xs text-sidebar-foreground/70">
          EHS Engineer
        </span>
      </div>
    </div>
  );
};

const AppSidebar = () => {
  const pathname = usePathname();

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader>
        <AppLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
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
      <SidebarFooter className="items-start gap-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              tooltip="Settings"
              isActive={pathname === '/settings'}
            >
              <Link href="/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="w-full px-2">
           <UserProfile />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

const AppHeader = () => {
  const { isMobile } = useSidebar();
  const pathname = usePathname();
  const pageTitle =
    navItems.find((item) => item.href === pathname)?.label || 'Dashboard';

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
       <div className="flex items-center gap-2">
        {isMobile && <SidebarTrigger asChild><PanelLeft /></SidebarTrigger>}
        <h1 className="font-headline text-xl font-semibold">{pageTitle}</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Quick Capture
        </Button>
      </div>
    </header>
  );
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col">
        <AppHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
