import { Link, useLocation } from 'react-router-dom';
import {
  Building2,
  LogOut,
  Users,
  LayoutDashboard,
  CalendarDays,
  Settings,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Button } from '@/components/ui/button';
import { NotificationBell } from '@/components/notifications/NotificationBell';

type HospitalShellProps = {
  children: React.ReactNode;
};

function readUser() {
  try {
    const raw = localStorage.getItem('userData');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function HospitalShell({ children }: HospitalShellProps) {
  const location = useLocation();
  const user = readUser();
  const hospitalName = user.hospital?.name || 'Hospital';

  const links = [
    { name: 'Início', href: '/hospital', icon: LayoutDashboard },
    { name: 'Vagas', href: '/hospital/opportunities', icon: CalendarDays },
    { name: 'Equipe', href: '/hospital/staff', icon: Users },
    { name: 'Hospital', href: '/hospital/settings', icon: Settings },
  ];

  const isActive = (href: string) => {
    if (href === '/hospital') return location.pathname === '/hospital';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <Link to="/hospital" className="hidden border-r border-border pr-5 sm:block"><BrandLogo /></Link><Building2 className="h-6 w-6 text-primary sm:hidden" />
            <div>
              <p className="text-sm text-muted-foreground">Portal Hospitalar</p>
              <p className="font-semibold">{hospitalName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <NotificationBell variant="hospital" />
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {user.name}
              {user.staff_role ? ` · ${user.staff_role}` : ''}
            </span>
            <Button variant="outline" size="sm" asChild>
              <Link to="/logout">
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Link>
            </Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl flex-wrap gap-1 px-4 pb-3">
          {links.map((link) => {
            const active = isActive(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm ${active
                    ? 'bg-secondary text-primary'
                    : 'text-muted-foreground hover:bg-muted'
                  }`}
              >
                <Icon className="h-4 w-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
