import { useEffect, useState } from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter, SidebarRail, SidebarInset, SidebarGroup, SidebarGroupLabel, SidebarGroupContent } from '@/components/ui/sidebar';
import { useSidebar } from '@/components/ui/sidebar-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { LayoutDashboard, CalendarDays, ChartNoAxesCombined, Settings, LogOut, BriefcaseBusiness, Wallet, Users, Stethoscope, UserRound, ChevronRight, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from './Header';
import { BrandLogo } from './BrandLogo';

type ShellUser = { name: string; specialty: string; photo_url?: string; is_admin?: boolean };

function Navigation({ preview, user }: { preview: boolean; user: ShellUser }) {
  const location = useLocation();
  const { setOpenMobile, state } = useSidebar();
  const previewView = new URLSearchParams(location.search).get('view') || 'overview';
  const groups = [
    { title: 'DIA A DIA', links: [
      { name: 'Visão geral', href: '/dashboard', icon: LayoutDashboard, view: 'overview' },
      { name: 'Meus plantões', href: '/shifts', icon: CalendarDays, view: 'shifts' },
      { name: 'Financeiro', href: '/finance', icon: ChartNoAxesCombined, view: 'finance' },
      { name: 'Despesas', href: '/expenses', icon: Wallet },
      { name: 'Atendimentos', href: '/attendances', icon: Stethoscope },
      { name: 'Pacientes', href: '/patients', icon: Users },
    ] },
    { title: 'MINHA CARREIRA', links: [
      { name: 'Oportunidades', href: '/marketplace', icon: BriefcaseBusiness },
      { name: 'Meu perfil', href: '/doctor-profile', icon: UserRound, view: 'profile' },
    ] },
    { title: 'CONTA', links: [
      { name: 'Configurações', href: '/settings', icon: Settings },
      ...(user.is_admin ? [{ name: 'Usuários', href: '/admin/users', icon: Users }, { name: 'Hospitais', href: '/admin/hospitals', icon: Heart }, { name: 'Vagas', href: '/admin/opportunities', icon: BriefcaseBusiness }] : []),
    ] },
  ];
  return <>
    <SidebarHeader className="h-[100px] justify-center px-7 group-data-[collapsible=icon]:px-2">
      <Link to={preview ? '/' : '/dashboard'} aria-label="MedSinc — início"><BrandLogo compact={state === 'collapsed'} /></Link>
    </SidebarHeader>
    <SidebarContent className="gap-2 px-3">
      {groups.map(group => <SidebarGroup key={group.title} className="py-2">
        <SidebarGroupLabel className="mb-3 text-[10px] font-semibold text-muted-foreground">{group.title}</SidebarGroupLabel>
        <SidebarGroupContent><SidebarMenu className="gap-1.5">{group.links.map(link => {
          const href = preview && 'view' in link && link.view ? `/?view=${link.view}` : link.href;
          const active = preview ? 'view' in link && link.view === previewView : location.pathname === link.href || location.pathname.startsWith(`${link.href}/`);
          return <SidebarMenuItem key={link.href}><SidebarMenuButton asChild isActive={active} tooltip={link.name} className="h-11 px-3 font-medium data-[active=true]:bg-sidebar-accent data-[active=true]:text-primary data-[active=true]:font-semibold">
            <Link to={href} onClick={() => setOpenMobile(false)}><link.icon className="h-[18px] w-[18px]" /><span>{link.name}</span>{active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary group-data-[collapsible=icon]:hidden" />}</Link>
          </SidebarMenuButton></SidebarMenuItem>;
        })}</SidebarMenu></SidebarGroupContent>
      </SidebarGroup>)}
    </SidebarContent>
    <SidebarFooter className="gap-4 border-t border-border p-4">
      <Button variant="ghost" asChild className="h-auto justify-start gap-3 px-1 py-2 group-data-[collapsible=icon]:justify-center">
        <Link to={preview ? '/?view=profile' : '/doctor-profile'}>
          <Avatar className="h-10 w-10 shrink-0"><AvatarImage src={user.photo_url} alt={user.name} /><AvatarFallback className="bg-secondary text-primary text-sm font-semibold">{user.name.split(' ').filter(p => !['Dr.', 'Dra.'].includes(p)).map(p => p[0]).slice(0, 2).join('')}</AvatarFallback></Avatar>
          <span className="min-w-0 flex-1 text-left group-data-[collapsible=icon]:hidden"><span className="block truncate text-xs font-semibold">{user.name}</span><span className="mt-1 block truncate text-[11px] text-muted-foreground">{user.specialty}</span></span><ChevronRight className="text-muted-foreground group-data-[collapsible=icon]:hidden" />
        </Link>
      </Button>
      <div className="flex items-center justify-between text-[10px] text-muted-foreground group-data-[collapsible=icon]:hidden"><span>{preview ? 'Ambiente de demonstração' : 'Cuidar de você também importa.'}</span>{!preview && <Button asChild size="icon" variant="ghost" className="h-7 w-7" title="Sair"><Link to="/logout"><LogOut /></Link></Button>}</div>
    </SidebarFooter>
    <SidebarRail />
  </>;
}

export const AppShell = ({ children, preview = false }: { children: React.ReactNode; preview?: boolean }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [user, setUser] = useState<ShellUser>(preview ? { name: 'Dra. Mariana Costa', specialty: 'Clínica médica' } : { name: 'Meu perfil', specialty: 'Profissional de saúde' });
  useEffect(() => {
    if (preview) return;
    try {
      const raw = localStorage.getItem('userData');
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setUser({ name: parsed.name || 'Meu perfil', specialty: (Array.isArray(parsed.specialties) && parsed.specialties.length ? parsed.specialties.join(', ') : parsed.main_specialty) || 'Profissional de saúde', photo_url: parsed.photo_url, is_admin: parsed.is_admin || false });
    } catch { /* Invalid cached data never prevents navigation. */ }
  }, [preview]);
  return <SidebarProvider open={sidebarOpen} onOpenChange={setSidebarOpen} className="app-workspace">
    <Sidebar collapsible="icon"><Navigation preview={preview} user={user} /></Sidebar>
    <SidebarInset className="min-w-0 bg-background">
      <Header preview={preview} />
      <main className="workspace-main flex-1 px-4 py-7 md:px-9 md:py-8"><div className="mx-auto w-full max-w-[1440px]">{children}</div></main>
    </SidebarInset>
  </SidebarProvider>;
};