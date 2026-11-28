import { useEffect, useState } from 'react';
import { Moon, Sun, ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { NotificationBell } from '@/components/notifications/NotificationBell';

const Header = ({ preview = false }: { preview?: boolean }) => {
  const location = useLocation();
  const titles: Record<string, string> = { dashboard: 'Visão geral', shifts: 'Plantões', finance: 'Financeiro', expenses: 'Despesas', patients: 'Pacientes', attendances: 'Atendimentos', marketplace: 'Oportunidades', 'doctor-profile': 'Meu perfil', 'doctor-registration': 'Editar perfil', settings: 'Configurações' };
  const title = preview ? 'Seu espaço' : titles[location.pathname.split('/')[1]] || 'Seu espaço';
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <header className="flex h-[76px] shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 md:px-9 sticky top-0 z-10">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="text-muted-foreground" aria-label="Abrir ou fechar menu" />
        <span className="hidden text-xs text-muted-foreground sm:inline">Espaço do médico</span>
        <ChevronRight className="hidden h-3 w-3 text-muted-foreground sm:block" />
        <span className="truncate text-sm font-medium">{title}</span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {preview && <span className="hidden text-xs text-muted-foreground lg:inline">Prévia · dados de exemplo</span>}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-muted-foreground hover:text-foreground"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
        >
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          <span className="sr-only">
            {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          </span>
        </Button>
        {preview ? <Button size="sm" asChild><Link to="/login">Entrar <ArrowUpRight /></Link></Button> : <NotificationBell />}
      </div>
    </header>
  );
};

export default Header;
