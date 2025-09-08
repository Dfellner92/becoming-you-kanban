
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskDetailPage from '@/app/tasks/[id]/page';
import type { Task } from '@/types/task';

const seed: Task[] = [{ id: 'xyz', title: 'Detail Task', description: 'original', status: 'Scheduled', assignee: 'Alice', tags: ['a'] }];

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useParams: () => ({ id: 'xyz' }),
  useRouter: () => ({ push: pushMock }),
}));

describe('TaskDetailPage (integration)', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('tasks', JSON.stringify(seed));
  });

  it('edits and saves a task', async () => {
    render(<TaskDetailPage />);
    fireEvent.click(await screen.findByText('Edit'));
    
    // Find the title input by its value instead of by label
    const titleInput = screen.getByDisplayValue('Detail Task');
    fireEvent.change(titleInput, { target: { value: 'Updated Title' } });
    fireEvent.click(screen.getByText('Save'));
    
    const tasks = JSON.parse(localStorage.getItem('tasks')!);
    expect(tasks[0].title).toBe('Updated Title');
  });

  it('deletes a task', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    render(<TaskDetailPage />);
    fireEvent.click(await screen.findByText('Delete'));
    const tasks = JSON.parse(localStorage.getItem('tasks')!);
    expect(tasks.length).toBe(0);
    expect(pushMock).toHaveBeenCalledWith('/tasks');
  });
});
