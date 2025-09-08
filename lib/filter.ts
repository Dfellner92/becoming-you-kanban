
import type { Task } from '@/types/task';
export function filterTasks(tasks: Task[], text: string, assignee: string, tag: string): Task[] {
  const t = (text || '').toLowerCase();
  return tasks.filter(task => {
    const matchText = !t || task.title.toLowerCase().includes(t) || task.description.toLowerCase().includes(t);
    const matchAssignee = !assignee || task.assignee === assignee;
    const matchTag = !tag || task.tags.includes(tag);
    return matchText && matchAssignee && matchTag;
  });
}
