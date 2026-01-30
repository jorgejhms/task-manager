import { createFileRoute } from '@tanstack/react-router';
import Dashboard from '../src/pages/dashboard';

export const Route = createFileRoute('/')({
  component: Dashboard,
});
