import { Outlet } from '@tanstack/react-router';
import { Navigation } from '@/components/layout/navigation';
import { cn } from '@/lib/utils';

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-bg-primary text-fg-primary font-sans antialiased">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
