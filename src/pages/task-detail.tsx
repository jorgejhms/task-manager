import { useState } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  MessageSquare, 
  Paperclip,
  Clock,
  User,
  Tag,
  CheckCircle,
  Github
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn, getRelativeTime, getInitials } from '@/lib/utils';

// Mock task data - en producción esto vendría de la API
const mockTask = {
  id: 1,
  title: 'Implementar autenticación con GitHub',
  description: `## Objetivo
Agregar autenticación OAuth2 para permitir a los usuarios iniciar sesión con su cuenta de GitHub.

## Requisitos
- [x] Instalar dependencias necesarias (arctic, etc.)
- [ ] Configurar OAuth app en GitHub
- [ ] Implementar callback handler
- [ ] Crear tabla de usuarios en D1
- [ ] Integrar con sesión actual

## Notas
Usar Cloudflare Workers para el manejo de OAuth. Referencia: https://github.com/arctic-js/arctic`,
  status: 'in_progress',
  priority: 'high',
  assignee: { id: 1, name: 'Jorge Meneses', username: 'jorgejhms', avatar: null },
  creator: { id: 1, name: 'Jorge Meneses', username: 'jorgejhms' },
  createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  updatedAt: new Date(Date.now() - 3600000).toISOString(),
  dueDate: new Date(Date.now() + 86400000).toISOString(),
  tags: [
    { id: 1, name: 'feature', color: '#50fa7b' },
    { id: 2, name: 'auth', color: '#bd93f9' },
    { id: 3, name: 'github', color: '#8be9fd' },
  ],
  subtasks: [
    { id: 1, title: 'Investigar Arctic.js', completed: true },
    { id: 2, title: 'Crear GitHub OAuth App', completed: true },
    { id: 3, title: 'Implementar login flow', completed: false },
    { id: 4, title: 'Test y debug', completed: false },
  ],
  githubIssue: {
    number: 42,
    repo: 'jorgejhms/task-manager',
    url: 'https://github.com/jorgejhms/task-manager/issues/42',
    state: 'open',
  },
};

const mockComments = [
  {
    id: 1,
    userId: 1,
    userName: 'Jorge Meneses',
    userUsername: 'jorgejhms',
    content: 'He estado revisando Arctic.js y parece bastante sencillo. Voy a empezar con la configuración.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 2,
    userId: 2,
    userName: 'Cosmo',
    userUsername: 'cosmo',
    content: '¡Perfecto! Cuando tengas la OAuth app creada en GitHub, avísame para configurar las env vars.',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
];

const statusColors = {
  todo: 'bg-dracula-yellow/20 text-dracula-yellow border-dracula-yellow/30',
  in_progress: 'bg-dracula-cyan/20 text-dracula-cyan border-dracula-cyan/30',
  done: 'bg-accent-primary/20 text-accent-primary border-accent-primary/30',
  cancelled: 'bg-dracula-red/20 text-dracula-red border-dracula-red/30',
};

export default function TaskDetail() {
  const { id } = useParams({ from: '/tasks/$id' });
  const [newComment, setNewComment] = useState('');
  const [task] = useState(mockTask);
  const [comments] = useState(mockComments);
  
  const handleSubmitComment = () => {
    if (!newComment.trim()) return;
    // En producción, aquí enviarías el comentario a la API
    console.log('Submitting comment:', newComment);
    setNewComment('');
  };
  
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back button */}
      <Link to="/tasks">
        <Button variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a tareas
        </Button>
      </Link>
      
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold glow-text">{task.title}</h1>
            {task.githubIssue && (
              <a
                href={task.githubIssue.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1 bg-dracula-purple/20 text-dracula-purple rounded border border-dracula-purple/30 hover:bg-dracula-purple/30 transition-colors"
              >
                <Github className="w-4 h-4" />
                #{task.githubIssue.number}
                <span className="opacity-70">{task.githubIssue.repo}</span>
              </a>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-fg-secondary">
            <span className={cn('px-2 py-1 rounded border', statusColors[task.status as keyof typeof statusColors])}>
              {task.status.replace('_', ' ')}
            </span>
            <span className={cn('font-medium', {
              'text-dracula-red': task.priority === 'urgent',
              'text-dracula-orange': task.priority === 'high',
              'text-dracula-yellow': task.priority === 'medium',
              'text-fg-secondary': task.priority === 'low',
            })}>
              {task.priority}
            </span>
            <span>•</span>
            <span>Creada {getRelativeTime(task.createdAt)}</span>
            <span>•</span>
            <span>Actualizada {getRelativeTime(task.updatedAt)}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="destructive" size="sm">
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar
          </Button>
        </div>
      </div>
      
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Task details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <Card className="synthwave-card">
            <CardHeader>
              <CardTitle className="text-xl">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-fg-primary">
                  {task.description.split('\n').map((line, i) => {
                    if (line.startsWith('##')) {
                      return <h3 key={i} className="text-lg font-bold mt-4 mb-2 text-accent-primary">{line.replace('## ', '')}</h3>;
                    }
                    if (line.startsWith('- [')) {
                      const checked = line.includes('[x]');
                      return (
                        <div key={i} className="flex items-start gap-2 ml-4">
                          <input type="checkbox" checked={checked} readOnly className="mt-1" />
                          <span className={cn(checked && 'line-through text-fg-secondary')}>{line.replace(/- \[x?\] /, '')}</span>
                        </div>
                      );
                    }
                    if (line.startsWith('- ')) {
                      return <li key={i} className="ml-4">{line.replace('- ', '')}</li>;
                    }
                    return <p key={i}>{line}</p>;
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Subtasks */}
          {task.subtasks.length > 0 && (
            <Card className="synthwave-card">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Subtareas
                  <span className="text-sm font-normal text-fg-secondary">
                    {task.subtasks.filter(s => s.completed).length} / {task.subtasks.length}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {task.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-3 p-2 rounded hover:bg-bg-tertiary transition-colors">
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        className="w-4 h-4"
                      />
                      <span className={cn('flex-1', subtask.completed && 'line-through text-fg-secondary')}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          
          {/* Comments */}
          <Card className="synthwave-card">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Comentarios
                <span className="text-sm font-normal text-fg-secondary">{comments.length}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3 p-4 rounded bg-bg-secondary/50 border border-fg-secondary/10">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-primary/20 border border-accent-primary/50 flex items-center justify-center">
                    <span className="text-sm font-bold text-accent-primary">
                      {getInitials(comment.userName)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold">{comment.userName}</span>
                      <span className="text-sm text-fg-secondary">@{comment.userUsername}</span>
                      <span className="text-xs text-fg-secondary">
                        {getRelativeTime(comment.createdAt)}
                      </span>
                    </div>
                    <p className="text-sm text-fg-primary whitespace-pre-wrap">{comment.content}</p>
                  </div>
                </div>
              ))}
              
              {/* New comment */}
              <div className="pt-4 border-t border-fg-secondary/20">
                <Textarea
                  placeholder="Escribe un comentario..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[100px] mb-3"
                />
                <div className="flex justify-between items-center">
                  <Button variant="ghost" size="sm">
                    <Paperclip className="w-4 h-4 mr-2" />
                    Adjuntar
                  </Button>
                  <Button variant="neon" onClick={handleSubmitComment} disabled={!newComment.trim()}>
                    Comentar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Right column - Metadata */}
        <div className="space-y-6">
          {/* Assignees */}
          <Card className="synthwave-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <User className="w-4 h-4" />
                Asignado a
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent-primary/20 border border-accent-primary/50 flex items-center justify-center">
                  <span className="text-sm font-bold text-accent-primary">
                    {getInitials(task.assignee.name)}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{task.assignee.name}</p>
                  <p className="text-sm text-fg-secondary">@{task.assignee.username}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Due date */}
          <Card className="synthwave-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Fecha límite
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-fg-primary">
                {new Date(task.dueDate).toLocaleDateString('es-PE', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
              <p className="text-sm text-fg-secondary mt-1">
                {getRelativeTime(task.dueDate)}
              </p>
            </CardContent>
          </Card>
          
          {/* Tags */}
          <Card className="synthwave-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Etiquetas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="px-3 py-1 rounded-full text-sm font-medium"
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
