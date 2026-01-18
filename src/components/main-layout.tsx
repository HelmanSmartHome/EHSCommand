'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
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
  LogOut,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';
import { useUser, useAuth } from '@/firebase';
import { QuickCaptureForm } from './quick-capture-form';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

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
  const { user } = useUser();
  const auth = useAuth();
  
  const handleLogout = () => {
    if (auth) {
      auth.signOut();
    }
  };

  if (!user) {
    return null;
  }

  return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex w-full cursor-pointer items-center gap-3 rounded-md p-2 hover:bg-sidebar-accent">
          <Avatar className="h-10 w-10 border">
            {user.photoURL && <AvatarImage src={user.photoURL} alt={user.displayName || 'User'} />}
            <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col items-start truncate">
            <span className="truncate text-sm font-medium text-sidebar-foreground">
              {user.displayName}
            </span>
            <span className="truncate text-xs text-sidebar-foreground/70">
              {user.email}
            </span>
          </div>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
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
      <SidebarFooter className="w-full items-start gap-4">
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

const AppHeader = ({ onQuickCaptureClick }: { onQuickCaptureClick: () => void }) => {
  const { isMobile } = useSidebar();
  const pathname = usePathname();
  const pageTitle =
    navItems.find((item) => item.href === pathname)?.label || 'Dashboard';

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
       <div className="flex items-center gap-2">
        {isMobile && <SidebarTrigger />}
        <h1 className="font-headline text-xl font-semibold">{pageTitle}</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <Button onClick={onQuickCaptureClick}>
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
  const { user, isLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [isQuickCaptureOpen, setQuickCaptureOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user && pathname !== '/login') {
      router.replace('/login');
    }
  }, [user, isLoading, pathname, router]);

  if (isLoading && pathname !== '/login') {
     return <div className="flex h-screen w-screen items-center justify-center"><p>Loading...</p></div>;
  }
  
  if (!user && pathname !== '/login') {
    return null; // or a loading spinner
  }

  if (user && pathname === '/login') {
     return <div className="flex h-screen w-screen items-center justify-center"><p>Redirecting...</p></div>;
  }

  if (pathname === '/login') {
    return <>{children}</>;
  }


  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="flex flex-col">
        <AppHeader onQuickCaptureClick={() => setQuickCaptureOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </SidebarInset>
      <QuickCaptureForm open={isQuickCaptureOpen} onOpenChange={setQuickCaptureOpen} />
    </SidebarProvider>
  );
}
