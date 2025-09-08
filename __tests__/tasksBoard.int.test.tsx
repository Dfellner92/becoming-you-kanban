import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TasksBoardPage from '@/app/tasks/page';

const mockData = [
  { id: 'a', title: 'Alpha', description: 'first', status: 'Scheduled', assignee: 'Alice', tags: ['x'] },
  { id: 'b', title: 'Beta', description: 'second', status: 'In Progress', assignee: 'Bob', tags: ['y'] },
];

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ json: async () => mockData }) as any));
  localStorage.clear();
});

describe('TasksBoardPage (integration)', () => {
  it('loads and renders tasks, allows adding a task', async () => {
    vi.stubGlobal('prompt', () => 'New Task');
    Object.defineProperty(window, 'prompt', { value: () => 'New Task' });

    render(<TasksBoardPage />);

    await screen.findByText('Alpha');
    await screen.findByText('Beta');

    const addButtons = screen.getAllByText('+ Add Task');
    fireEvent.click(addButtons[0]);

    await waitFor(() => {
      const tasks = JSON.parse(localStorage.getItem('tasks')!);
      expect(tasks.some((t: any) => t.title === 'New Task' && t.status === 'Scheduled')).toBe(true);
    });
  });
});
