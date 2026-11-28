import { LoginForm } from '@/components/auth/LoginForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';

const Login = () => (
  <div className="flex min-h-screen flex-col bg-background">
    <header className="flex items-center justify-between border-b border-border bg-card px-5 py-5 md:px-10"><Link to="/" aria-label="MedSinc — início"><BrandLogo /></Link><Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar</Link></Button></header>
    <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-6 py-12">
      <span className="mb-3 text-xs font-medium text-primary">BEM-VINDO À MEDSINC</span>
      <h1 className="text-3xl font-bold">Bom ter você de volta.</h1>
      <p className="mb-8 mt-3 text-sm text-muted-foreground">Entre na sua conta para continuar.</p>
      <LoginForm />
      <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm"><p className="text-muted-foreground">Ainda não tem uma conta? <Button variant="link" className="h-auto px-0 text-sm" asChild><Link to="/register">Cadastre-se <ArrowUpRight /></Link></Button></p><Button variant="link" className="h-auto px-0 text-xs text-muted-foreground" asChild><Link to="/hospital/register">Sou hospital ou empresa <ArrowUpRight /></Link></Button></div>
    </main>
    <footer className="flex justify-center gap-5 px-5 py-6 text-xs text-muted-foreground"><Link to="/privacy">Privacidade</Link><Link to="/terms">Termos de uso</Link></footer>
  </div>
);

export default Login;
