import { Link } from '@tanstack/react-router';
import { Home, CheckSquare, Settings, LogIn } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navigation() {
  return (
    <nav className="bg-bg-secondary border-b border-fg-secondary/30 p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Home className="w-5 h-5 text-accent-primary" />
          <span className="text-xl font-bold neon-text">TaskManager</span>
        </Link>
        
        <div className="flex items-center gap-2">
          <Link to="/">
            <NavItem icon={Home} label="Dashboard" />
          </Link>
          <Link to="/tasks">
            <NavItem icon={CheckSquare} label="Tareas" />
          </Link>
          <Link to="/settings">
            <NavItem icon={Settings} label="Configuración" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/login">
            <NavItem icon={LogIn} label="Iniciar Sesión" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

function NavItem({ icon: Icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-bg-tertiary/50 transition-colors cursor-pointer">
      <Icon className="w-4 h-4 text-fg-secondary" />
      <span className="text-sm font-medium text-fg-secondary hover:text-accent-primary transition-colors">
        {label}
      </span>
    </div>
  );
}
