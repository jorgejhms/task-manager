import { useState } from 'react';
import { 
  User, 
  Bell, 
  Palette, 
  Github, 
  Database, 
  Save,
  Moon,
  Sun
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function Settings() {
  const [isSaving, setIsSaving] = useState(false);
  
  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };
  
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 glow-text">Configuración</h1>
        <p className="text-fg-secondary">Personaliza tu experiencia</p>
      </div>
      
      <div className="space-y-6">
        {/* Profile Settings */}
        <Card className="synthwave-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Perfil
            </CardTitle>
            <CardDescription>
              Actualiza tu información personal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-full bg-accent-primary/20 border-2 border-accent-primary flex items-center justify-center">
                <span className="text-2xl font-bold text-accent-primary">JM</span>
              </div>
              <div>
                <Button variant="outline" size="sm">Cambiar Avatar</Button>
                <p className="text-xs text-fg-secondary mt-2">JPG, GIF o PNG. Máx 1MB.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre completo</label>
                <Input defaultValue="Jorge Meneses" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Nombre de usuario</label>
                <Input defaultValue="jorgejhms" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input defaultValue="jorgejhms@gmail.com" type="email" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Ubicación</label>
                <Input defaultValue="Cusco, Perú" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Appearance */}
        <Card className="synthwave-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Apariencia
            </CardTitle>
            <CardDescription>
              Personaliza el tema y colores
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Modo oscuro</p>
                <p className="text-sm text-fg-secondary">Dracula theme siempre activo</p>
              </div>
              <div className="flex items-center gap-2 text-accent-primary">
                <Moon className="w-5 h-5" />
                <span className="text-sm">Activo</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-medium">Color de acento</label>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Verde Lima', color: '#50fa7b', default: true },
                  { name: 'Cyan', color: '#8be9fd' },
                  { name: 'Púrpura', color: '#bd93f9' },
                  { name: 'Rosa', color: '#ff79c6' },
                  { name: 'Amarillo', color: '#f1fa8c' },
                ].map((accent) => (
                  <button
                    key={accent.color}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-all',
                      accent.default
                        ? 'border-accent-primary bg-accent-primary/10'
                        : 'border-fg-secondary/30 hover:border-fg-secondary/50'
                    )}
                  >
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: accent.color }}
                    />
                    <span className="text-sm">{accent.name}</span>
                    {accent.default && (
                      <span className="text-xs text-accent-primary ml-1">•</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-sm font-medium">Efectos Synthwave</label>
              <div className="space-y-2">
                <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
                  <span className="text-sm">CRT Scanlines</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </label>
                <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
                  <span className="text-sm">Grid Background</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </label>
                <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
                  <span className="text-sm">Neon Glow Effects</span>
                  <input type="checkbox" defaultChecked className="rounded" />
                </label>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Notifications */}
        <Card className="synthwave-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notificaciones
            </CardTitle>
            <CardDescription>
              Configura tus preferencias de notificación
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Tareas asignadas</p>
                <p className="text-sm text-fg-secondary">Recibe notificaciones al asignarte una tarea</p>
              </div>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
            
            <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Comentarios</p>
                <p className="text-sm text-fg-secondary">Notificaciones de nuevos comentarios</p>
              </div>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
            
            <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Recordatorios de vencimiento</p>
                <p className="text-sm text-fg-secondary">Alertas de tareas próximas a vencer</p>
              </div>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
            
            <label className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Actualizaciones de GitHub</p>
                <p className="text-sm text-fg-secondary">Sincronización con issues de GitHub</p>
              </div>
              <input type="checkbox" defaultChecked className="rounded" />
            </label>
          </CardContent>
        </Card>
        
        {/* Integrations */}
        <Card className="synthwave-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Github className="w-5 h-5" />
              Integraciones
            </CardTitle>
            <CardDescription>
              Conecta con servicios externos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-dracula-purple/20 rounded-lg flex items-center justify-center">
                  <Github className="w-5 h-5 text-dracula-purple" />
                </div>
                <div>
                  <p className="font-medium">GitHub</p>
                  <p className="text-sm text-fg-secondary">Conectado como @jorgejhms</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Configurar
              </Button>
            </div>
            
            <div className="p-4 rounded-lg bg-bg-secondary/50 border border-dashed border-fg-secondary/30 text-center">
              <p className="text-sm text-fg-secondary">Más integraciones próximamente</p>
            </div>
          </CardContent>
        </Card>
        
        {/* Data */}
        <Card className="synthwave-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Datos y Almacenamiento
            </CardTitle>
            <CardDescription>
              Gestiona tus datos y base de datos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Base de datos D1</p>
                <p className="text-sm text-fg-secondary">Cloudflare D1 (SQLite)</p>
              </div>
              <Button variant="outline" size="sm">
                Gestionar
              </Button>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-lg bg-bg-secondary/50 border border-fg-secondary/10">
              <div>
                <p className="font-medium">Exportar datos</p>
                <p className="text-sm text-fg-secondary">Descarga todas tus tareas en JSON</p>
              </div>
              <Button variant="outline" size="sm">
                Exportar
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Save button */}
        <div className="flex justify-end gap-3">
          <Button variant="outline">
            Cancelar
          </Button>
          <Button variant="neon" onClick={handleSave} disabled={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </div>
      </div>
    </div>
  );
}
