import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Github, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simular autenticación - en producción esto iría a la API
    setTimeout(() => {
      // Mock login success
      navigate({ to: '/' });
    }, 1000);
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-primary crt-scanline relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-secondary/50" />
      
      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-primary rounded-full animate-flicker"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-bg-secondary rounded-2xl neon-box mb-4">
            <Sparkles className="w-10 h-10 text-accent-primary glow-text" />
          </div>
          <h1 className="text-4xl font-bold mb-2 neon-text">TaskManager</h1>
          <p className="text-fg-secondary">Sinthwave Edition</p>
        </div>
        
        {/* Login card */}
        <Card className="synthwave-card border-2">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl glow-text">Bienvenido de nuevo</CardTitle>
            <CardDescription>
              Inicia sesión para gestionar tus tareas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-fg-secondary">
                  Usuario
                </label>
                <Input
                  placeholder="tu_usuario"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  className="h-11"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-fg-secondary">
                  Contraseña
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="h-11"
                />
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <span className="text-fg-secondary">Recordarme</span>
                </label>
                <Link to="/forgot-password" className="text-accent-primary hover:underline">
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              
              <Button 
                type="submit" 
                className="w-full h-11 text-lg"
                variant="neon"
                disabled={isLoading}
              >
                {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </Button>
            </form>
            
            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-fg-secondary/30" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-bg-secondary text-fg-secondary">O continúa con</span>
              </div>
            </div>
            
            {/* GitHub OAuth */}
            <Button variant="outline" className="w-full h-11" type="button">
              <Github className="w-5 h-5 mr-2" />
              Continuar con GitHub
            </Button>
            
            {/* Demo account hint */}
            <div className="mt-6 p-4 bg-bg-tertiary/50 rounded-lg border border-fg-secondary/20">
              <p className="text-sm text-fg-secondary text-center">
                <span className="font-semibold text-accent-primary">Demo:</span> Usa cualquier usuario/contraseña para probar
              </p>
            </div>
          </CardContent>
        </Card>
        
        {/* Footer */}
        <p className="text-center text-sm text-fg-secondary mt-6">
          ¿No tienes cuenta?{' '}
          <Link to="/register" className="text-accent-primary hover:underline font-medium">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  );
}
