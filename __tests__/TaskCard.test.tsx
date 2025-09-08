import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskCard from '@/components/TaskCard';
import type { Task } from '@/types/task';

const task: Task = { id: 'task-123', title: 'Go to details', description: '', status: 'Scheduled', assignee: 'Alice', tags: [] };

const pushMock = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: pushMock }) }));

describe('TaskCard', () => {
  it('navigates to detail page on click', () => {
    render(<TaskCard task={task} />);
    fireEvent.click(screen.getByText('Go to details'));
    expect(pushMock).toHaveBeenCalledWith('/tasks/task-123');
  });
});
