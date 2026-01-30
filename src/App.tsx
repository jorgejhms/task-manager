import { useState, useEffect } from 'react';
import { Link, useNavigate, Outlet } from '@tanstack/react-router';
import {
  LayoutDashboard,
  CheckSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Github
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Simular autenticación - en producción esto vendría de una sesión real
    const mockUser = {
      id: 1,
      name: 'Jorge Meneses',
      username: 'jorgejhms',
      email: 'jorgejhms@gmail.com',
      avatar: null,
    };
    setUser(mockUser);
  }, []);

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Tareas', href: '/tasks', icon: CheckSquare },
    { name: 'Configuración', href: '/settings', icon: Settings },
  ];

  const handleLogout = () => {
    setUser(null);
    navigate({ to: '/login' });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary crt-scanline">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 neon-text">Cargando...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary text-fg-primary font-sans">
      {/* CRT overlay effect */}
      <div className="fixed inset-0 crt-scanline pointer-events-none z-50 opacity-10" />
      <div className="fixed inset-0 grid-bg pointer-events-none z-40" />

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-bg-secondary border-r border-fg-secondary/30 transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-fg-secondary/30">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent-primary rounded flex items-center justify-center neon-box">
                <CheckSquare className="w-5 h-5 text-bg-primary" />
              </div>
              <span className="text-xl font-bold glow-text">TaskManager</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg text-fg-secondary hover:text-fg-primary hover:bg-bg-tertiary transition-all duration-300 group"
                  activeProps={{ className: 'bg-accent-primary/10 text-accent-primary glow-text' }}
                >
                  <Icon className="w-5 h-5 group-hover:glow-text" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-fg-secondary/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-accent-primary/20 border-2 border-accent-primary flex items-center justify-center">
                <span className="text-sm font-bold text-accent-primary">
                  {user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-xs text-fg-secondary truncate">@{user.username}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="w-full">
              <Button variant="outline" className="w-full" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-bg-secondary/80 backdrop-blur-sm border-b border-fg-secondary/30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </Button>
              <h1 className="text-xl font-semibold glow-text">
                Task Manager <span className="text-accent-primary">Synthwave</span>
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/jorgejhms/task-manager"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon">
                  <Github className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
