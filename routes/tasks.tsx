import { createFileRoute } from '@tanstack/react-router';
import Tasks from '../src/pages/tasks';

export const Route = createFileRoute('/tasks')({
  component: Tasks,
});
