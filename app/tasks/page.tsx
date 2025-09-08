
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Column from '@/components/Column';
import TaskCard from '@/components/TaskCard';
import type { Task, TaskStatus } from '@/types/task';

const STATUSES: TaskStatus[] = ['Scheduled', 'In Progress', 'Done'];

export default function TasksBoardPage() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filterText, setFilterText] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  // Init from localStorage or public/tasks.json
  useEffect(() => {
    (async () => {
      try {
        const stored = typeof window !== 'undefined' ? localStorage.getItem('tasks') : null;
        if (stored) {
          setTasks(JSON.parse(stored));
        } else {
          const res = await fetch('/tasks.json');
          const data: Task[] = await res.json();
          setTasks(data);
          localStorage.setItem('tasks', JSON.stringify(data));
        }
      } catch (e) {
        console.error(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // persist
  useEffect(() => {
    if (tasks) localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const assignees = useMemo(() => 
    tasks?.reduce((acc, task) => 
      task.assignee && !acc.includes(task.assignee) 
        ? [...acc, task.assignee] 
        : acc, 
      [] as string[]
    ) ?? [], 
    [tasks]
  );

  const tags = useMemo(() => 
    tasks?.reduce((acc, task) => 
      task.tags.reduce((tagAcc, tag) => 
        !tagAcc.includes(tag) ? [...tagAcc, tag] : tagAcc, 
        acc
      ), 
      [] as string[]
    ) ?? [], 
    [tasks]
  );

  const filtered = useMemo(() => (tasks ?? []).filter(task => {
    const matchesText = !filterText || 
      task.title.toLowerCase().includes(filterText.toLowerCase()) || 
      task.description.toLowerCase().includes(filterText.toLowerCase());
    
    const matchesAssignee = !filterAssignee || 
      task.assignee === filterAssignee;
    
    const matchesTag = !filterTag || 
      task.tags.includes(filterTag);
    
    return matchesText && matchesAssignee && matchesTag;
  }), [tasks, filterText, filterAssignee, filterTag]);

  const addTask = (status: TaskStatus) => {
    // not a fan of this, if I had more time I would use a modal
    const title = window.prompt(`New "${status}" task title:`);
    if (!title) return;
    const newTask: Task = { id: crypto.randomUUID(), title, description: '', status, assignee: 'Unassigned', tags: [] };
    setTasks(prev => (prev ?? []).concat(newTask));
  };

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDrop = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => {
      if (!prev) return prev;
      return prev.map(task => 
        task.id === taskId && task.status !== newStatus
          ? { ...task, status: newStatus }
          : task
      );
    });
  };

  if (loading) return <p className="p-6 text-gray-600">Loading tasks…</p>;
  if (error || tasks === null) return <p className="p-6 text-red-600">Failed to load tasks.</p>;

  return (
    <main className="p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input 
          value={filterText} 
          onChange={e=>setFilterText(e.target.value)} 
          placeholder="Filter text…" 
          className="px-2 py-1 border rounded" 
        />
        <select 
          value={filterAssignee} 
          onChange={e=>setFilterAssignee(e.target.value)} 
          className="px-2 py-1 border rounded"
        >
          <option value="">All Assignees</option>
          {assignees.map(assignee => <option key={assignee} value={assignee}>{assignee}</option>)}
        </select>
        <select 
          value={filterTag} 
          onChange={e=>setFilterTag(e.target.value)} 
          className="px-2 py-1 border rounded"
        >
          <option value="">All Tags</option>
          {tags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STATUSES.map(status => (
          <Column 
            key={status} 
            status={status} 
            onAddTask={() => addTask(status)}
            onDrop={handleDrop}
          >
            {filtered.filter(task => task.status === status).map(task => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
              />
            ))}
          </Column>
        ))}
      </div>
    </main>
  );
}
