import { RegisterForm } from '@/components/auth/RegisterForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { ArrowLeft } from 'lucide-react';

const Register = () => {
    return (
        <div className="min-h-screen bg-background">
            <header className="flex items-center justify-between border-b border-border bg-card px-5 py-5 md:px-10"><Link to="/" aria-label="MedSinc — início"><BrandLogo /></Link><Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft />Voltar</Link></Button></header>
            <main className="mx-auto w-full max-w-[460px] px-6 py-12">
                <div>
                    <div className="mb-8">
                        <p className="mb-3 text-xs font-medium text-primary">SEU PRÓXIMO PASSO</p>
                        <h1 className="text-3xl font-bold mb-3">Crie sua conta.</h1>
                        <p className="text-muted-foreground text-sm">Bem-vindo à MedSinc.</p>
                    </div>
                    <RegisterForm />
                    <div className="mt-6 text-center">
                        <p className="text-muted-foreground text-sm">
                            Já tem uma conta?{" "}
                            <Button variant="link" className="p-0" asChild>
                                <Link to="/login">Entrar</Link>
                            </Button>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Register;