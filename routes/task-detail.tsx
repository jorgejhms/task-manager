import { createFileRoute } from '@tanstack/react-router';
import TaskDetail from '../src/pages/task-detail';

export const Route = createFileRoute('/tasks/$id')({
  component: TaskDetail,
});
