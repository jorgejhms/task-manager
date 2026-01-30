import { createFileRoute } from '@tanstack/react-router';
import TaskDetail from '@/pages/task-detail';

export const Route = createFileRoute('/tasks/$id')({
  component: TaskDetail,
});
