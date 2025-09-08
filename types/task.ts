
export type TaskStatus = 'Scheduled' | 'In Progress' | 'Done';
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assignee: string;
  tags: string[];
}
