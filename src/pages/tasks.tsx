import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Plus, Filter, Search, Github, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Mock data - en producción esto vendría de la base de datos
const mockTasks = [
  {
    id: 1,
    title: 'Implementar autenticación con GitHub',
    description: 'Agregar OAuth2 para login con cuenta de GitHub',
    status: 'in_progress',
    priority: 'high',
    assignee: { name: 'Jorge Meneses', avatar: null },
    tags: [{ name: 'feature', color: '#50fa7b' }, { name: 'auth', color: '#bd93f9' }],
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    githubIssue: { number: 42, repo: 'jorgejhms/task-manager', url: 'https://github.com/jorgejhms/task-manager/issues/42' },
  },
  {
    id: 2,
    title: 'Diseñar componente Kanban board',
    description: 'Crear componente reutilizable para tablero Kanban con drag & drop',
    status: 'todo',
    priority: 'medium',
    assignee: { name: 'Cosmo', avatar: null },
    tags: [{ name: 'ui', color: '#ff79c6' }],
    dueDate: new Date(Date.now() + 172800000).toISOString(),
  },
  {
    id: 3,
    title: 'Configurar Drizzle + D1 migrations',
    description: 'Setup de migrations con drizzle-kit y Cloudflare D1',
    status: 'done',
    priority: 'high',
    assignee: { name: 'Jorge Meneses', avatar: null },
    tags: [{ name: 'backend', color: '#8be9fd' }],
    dueDate: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 4,
    title: 'Crear layout base con estética Dracula',
    description: 'Implementar theme Dracula + verde lima con efectos synthwave',
    status: 'done',
    priority: 'urgent',
    assignee: { name: 'Cosmo', avatar: null },
    tags: [{ name: 'design', color: '#ff79c6' }, { name: 'css', color: '#50fa7b' }],
    dueDate: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 5,
    title: 'Implementar sistema de comentarios',
    description: 'Permitir comentarios en tareas estilo GitHub Issues',
    status: 'todo',
    priority: 'medium',
    assignee: { name: 'Jorge Meneses', avatar: null },
    tags: [{ name: 'feature', color: '#50fa7b' }],
    dueDate: new Date(Date.now() + 259200000).toISOString(),
    githubIssue: { number: 45, repo: 'jorgejhms/task-manager', url: 'https://github.com/jorgejhms/task-manager/issues/45' },
  },
  {
    id: 6,
    title: 'Deploy en Cloudflare Pages',
    description: 'Configurar build y deployment automático',
    status: 'cancelled',
    priority: 'low',
    assignee: { name: 'Cosmo', avatar: null },
    tags: [{ name: 'devops', color: '#ffb86c' }],
    dueDate: new Date(Date.now() - 259200000).toISOString(),
  },
];

const columns = [
  { id: 'todo', title: 'Por Hacer', color: 'dracula-yellow' },
  { id: 'in_progress', title: 'En Progreso', color: 'dracula-cyan' },
  { id: 'done', title: 'Completado', color: 'accent-primary' },
  { id: 'cancelled', title: 'Cancelado', color: 'dracula-red' },
];

const priorityColors = {
  low: 'border-fg-secondary/30',
  medium: 'border-dracula-yellow/50',
  high: 'border-dracula-orange/50',
  urgent: 'border-dracula-red/50',
};

export default function Tasks() {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredTasks = mockTasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getTasksByStatus = (status: string) => {
    return filteredTasks.filter(task => task.status === status);
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold glow-text mb-2">Tareas</h1>
          <p className="text-fg-secondary">Gestiona y organiza tu trabajo</p>
        </div>
        <Link to="/tasks/new">
          <Button variant="neon">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Tarea
          </Button>
        </Link>
      </div>
      
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-secondary" />
          <Input
            placeholder="Buscar tareas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'kanban' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('kanban')}
          >
            Kanban
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            Lista
          </Button>
        </div>
      </div>
      
      {/* Kanban View */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => {
            const tasks = getTasksByStatus(column.id);
            return (
              <div key={column.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-lg flex items-center gap-2">
                    <span className={`text-${column.color}`}>●</span>
                    {column.title}
                  </h2>
                  <span className="text-sm text-fg-secondary bg-bg-tertiary px-2 py-0.5 rounded">
                    {tasks.length}
                  </span>
                </div>
                <div className="space-y-3 min-h-[500px] p-2 bg-bg-secondary/50 rounded-lg border border-fg-secondary/10">
                  {tasks.map((task) => (
                    <Link key={task.id} to={`/tasks/${task.id}`}>
                      <Card 
                        className={cn(
                          'synthwave-card hover:cursor-grab active:cursor-grabbing',
                          'border-l-4',
                          priorityColors[task.priority as keyof typeof priorityColors]
                        )}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <GripVertical className="w-4 h-4 text-fg-secondary cursor-grab" />
                            {task.githubIssue && (
                              <a
                                href={task.githubIssue.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-1.5 py-0.5 bg-dracula-purple/20 text-dracula-purple text-xs rounded hover:bg-dracula-purple/30 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Github className="w-3 h-3" />
                                #{task.githubIssue.number}
                              </a>
                            )}
                          </div>
                          <h3 className="font-semibold mb-2 line-clamp-2 hover:text-accent-primary transition-colors">
                            {task.title}
                          </h3>
                          <p className="text-sm text-fg-secondary mb-3 line-clamp-2">
                            {task.description}
                          </p>
                          <div className="flex flex-wrap gap-1 mb-3">
                            {task.tags.map((tag) => (
                              <span
                                key={tag.name}
                                className="text-xs px-2 py-0.5 rounded"
                                style={{
                                  backgroundColor: `${tag.color}20`,
                                  color: tag.color,
                                  border: `1px solid ${tag.color}40`,
                                }}
                              >
                                {tag.name}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-xs text-fg-secondary">
                            <div className="flex items-center gap-1">
                              <div className="w-6 h-6 rounded-full bg-accent-primary/20 border border-accent-primary/50 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-accent-primary">
                                  {task.assignee.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </span>
                              </div>
                              <span>{task.assignee.name.split(' ')[0]}</span>
                            </div>
                            <span>
                              {new Date(task.dueDate).toLocaleDateString('es-PE', { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                  {tasks.length === 0 && (
                    <div className="text-center text-fg-secondary py-8 text-sm">
                      No hay tareas en esta columna
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Link key={task.id} to={`/tasks/${task.id}`}>
              <Card className="synthwave-card hover:cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1 hover:text-accent-primary transition-colors">
                        {task.title}
                      </h3>
                      <p className="text-sm text-fg-secondary">{task.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {task.githubIssue && (
                        <a
                          href={task.githubIssue.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 px-2 py-1 bg-dracula-purple/20 text-dracula-purple text-xs rounded hover:bg-dracula-purple/30 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github className="w-3 h-3" />
                          #{task.githubIssue.number}
                        </a>
                      )}
                      <span className="text-sm text-fg-secondary">
                        {new Date(task.dueDate).toLocaleDateString('es-PE')}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
