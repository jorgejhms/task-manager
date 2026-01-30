import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/404')({
  component: function NotFound() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary text-fg-primary">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4 neon-text">404</h1>
          <p className="text-xl text-fg-secondary">Página no encontrada</p>
        </div>
      </div>
    );
  },
});
