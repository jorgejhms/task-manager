import { Link } from '@tanstack/react-router';
import { CheckSquare, Clock, AlertCircle, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Mock data - en producción esto vendría de la base de datos
const stats = [
  {
    title: 'Tareas Pendientes',
    value: '12',
    description: '+3 desde ayer',
    icon: CheckSquare,
    color: 'text-dracula-yellow',
    bgColor: 'bg-dracula-yellow/10',
  },
  {
    title: 'En Progreso',
    value: '5',
    description: '2 por completarse',
    icon: Clock,
    color: 'text-dracula-cyan',
    bgColor: 'bg-dracula-cyan/10',
  },
  {
    title: 'Urgentes',
    value: '3',
    description: 'Requieren atención',
    icon: AlertCircle,
    color: 'text-dracula-red',
    bgColor: 'bg-dracula-red/10',
  },
];

const recentTasks = [
  {
    id: 1,
    title: 'Implementar autenticación con GitHub',
    status: 'in_progress',
    priority: 'high',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    githubIssue: {
      number: 42,
      repo: 'jorgejhms/task-manager',
      url: 'https://github.com/jorgejhms/task-manager/issues/42',
    },
  },
  {
    id: 2,
    title: 'Diseñar componente Kanban board',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date(Date.now() + 172800000).toISOString(),
  },
  {
    id: 3,
    title: 'Configurar Drizzle + D1 migrations',
    status: 'done',
    priority: 'high',
    dueDate: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 4,
    title: 'Crear layout base con estética Dracula',
    status: 'done',
    priority: 'urgent',
    dueDate: new Date(Date.now() - 172800000).toISOString(),
  },
];

const statusColors = {
  todo: 'bg-dracula-yellow/20 text-dracula-yellow border-dracula-yellow/30',
  in_progress: 'bg-dracula-cyan/20 text-dracula-cyan border-dracula-cyan/30',
  done: 'bg-accent-primary/20 text-accent-primary border-accent-primary/30',
  cancelled: 'bg-dracula-red/20 text-dracula-red border-dracula-red/30',
};

const priorityColors = {
  low: 'text-fg-secondary',
  medium: 'text-dracula-yellow',
  high: 'text-dracula-orange',
  urgent: 'text-dracula-red',
};

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-4xl font-bold mb-2 glow-text">Bienvenido, Jorge 👋</h1>
        <p className="text-fg-secondary">Aquí está tu resumen de tareas hoy.</p>
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="synthwave-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-fg-secondary">
                  {stat.title}
                </CardTitle>
                <div className={cn('p-2 rounded-lg', stat.bgColor)}>
                  <Icon className={cn('w-4 h-4', stat.color)} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold neon-text">{stat.value}</div>
                <p className="text-xs text-fg-secondary mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Recent Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold glow-text">Tareas Recientes</h2>
            <Link to="/tasks">
              <Button variant="outline" size="sm">
                Ver Todas
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <Link key={task.id} to={`/tasks/${task.id}`}>
                <Card className="synthwave-card hover:cursor-pointer group">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold group-hover:text-accent-primary transition-colors truncate">
                            {task.title}
                          </h3>
                          {task.githubIssue && (
                            <a
                              href={task.githubIssue.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1 px-2 py-0.5 bg-dracula-purple/20 text-dracula-purple text-xs rounded border border-dracula-purple/30 hover:bg-dracula-purple/30 transition-colors"
                              onClick={(e) => e.stopPropagation()}
                            >
                              #{task.githubIssue.number}
                              <span className="opacity-70">{task.githubIssue.repo}</span>
                            </a>
                          )}
                        </div>
                        <p className="text-sm text-fg-secondary">
                          Due: {new Date(task.dueDate).toLocaleDateString('es-PE', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={cn(
                          'text-xs px-2 py-1 rounded border',
                          statusColors[task.status as keyof typeof statusColors]
                        )}>
                          {task.status.replace('_', ' ')}
                        </span>
                        <span className={cn('text-xs font-medium', priorityColors[task.priority as keyof typeof priorityColors])}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold mb-4 glow-text">Acciones Rápidas</h2>
          <Card className="synthwave-card">
            <CardContent className="p-4 space-y-2">
              <Link to="/tasks/new" className="block">
                <Button variant="neon" className="w-full justify-start">
                  <Plus className="w-4 h-4 mr-2" />
                  Nueva Tarea
                </Button>
              </Link>
              <Link to="/tasks" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <CheckSquare className="w-4 h-4 mr-2" />
                  Ver Kanban Board
                </Button>
              </Link>
            </CardContent>
          </Card>
          
          {/* GitHub Integration Status */}
          <Card className="synthwave-card mt-4">
            <CardHeader>
              <CardTitle className="text-lg">GitHub Integration</CardTitle>
              <CardDescription>Conectado como jorgejhms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-accent-primary text-sm">
                <div className="w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
                Activo y sincronizando
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
