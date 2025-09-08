
import { describe, it, expect } from 'vitest';
import { filterTasks } from '@/lib/filter';
import type { Task } from '@/types/task';

const sample: Task[] = [
  { id: '1', title: 'Fix login bug', description: 'Auth fails on 500', status: 'Scheduled', assignee: 'Alice', tags: ['bug','auth'] },
  { id: '2', title: 'Add signup', description: 'Basic email flow', status: 'In Progress', assignee: 'Bob', tags: ['feature'] },
  { id: '3', title: 'Polish UI', description: 'Spacing and colors', status: 'Done', assignee: 'Alice', tags: ['ui'] },
];

describe('filterTasks', () => {
  it('filters by text', () => {
    expect(filterTasks(sample, 'login', '', '').map(t => t.id)).toEqual(['1']);
  });
  it('filters by assignee', () => {
    expect(filterTasks(sample, '', 'Alice', '').map(t => t.id)).toEqual(['1','3']);
  });
  it('filters by tag', () => {
    expect(filterTasks(sample, '', '', 'feature').map(t => t.id)).toEqual(['2']);
  });
  it('ANDs all filters', () => {
    expect(filterTasks(sample, 'ui', 'Alice', 'ui').map(t => t.id)).toEqual(['3']);
  });
});
