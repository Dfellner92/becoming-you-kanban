
'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Task, TaskStatus } from '@/types/task';

export default function TaskDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [editing, setEditing] = useState<boolean>(false);

  // get task from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tasks');
      if (!raw) throw new Error('No storage');
      const list: Task[] = JSON.parse(raw);
      const found = list.find(t => t.id === id);
      if (!found) setError(true);
      setTask(found ?? null);
    } catch (e) {
      console.error(e);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // save task to localStorage
  const save = () => {
    if (!task) return;
    const raw = localStorage.getItem('tasks');
    if (!raw) return;
    const list: Task[] = JSON.parse(raw);
    const indexOfTask = list.findIndex(_task => _task.id === task.id);
    if (indexOfTask >= 0) {
      list[indexOfTask] = task;
      localStorage.setItem('tasks', JSON.stringify(list));
      setEditing(false);
    }
  };

  const remove = () => {
    if (!task) return;
    if (!confirm('Delete this task?')) return;
    const raw = localStorage.getItem('tasks');
    if (!raw) return;
    const list: Task[] = JSON.parse(raw).filter((_task: Task) => _task.id !== task.id);
    localStorage.setItem('tasks', JSON.stringify(list));
    router.push('/tasks');
  };

  if (loading) return <p className="p-6 text-gray-600">Loading task…</p>;
  if (error || !task) return <p className="p-6 text-red-600">Task not found.</p>;

  return (
    <main className="p-6 max-w-2xl">
      <Link href="/tasks" className="text-blue-600 hover:underline">&larr; Back</Link>
      {!editing ? (
        <section className="mt-4 bg-white rounded-lg p-4 shadow">
          <h1 className="text-2xl font-semibold">{task.title}</h1>
          <p className="mt-2 text-gray-700">{task.description || <em>No description.</em>}</p>
          <div className="mt-3 space-y-1">
            <p><strong>Status:</strong> {task.status}</p>
            <p><strong>Assignee:</strong> {task.assignee || 'Unassigned'}</p>
            <p><strong>Tags:</strong> {task.tags.length ? task.tags.join(', ') : 'None'}</p>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={() => setEditing(true)} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded">Edit</button>
            <button onClick={remove} className="px-3 py-1 bg-red-100 text-red-800 rounded">Delete</button>
          </div>
        </section>
      ) : (
        <section className="mt-4 bg-white rounded-lg p-4 shadow space-y-3">
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input className="w-full px-2 py-1 border rounded" value={task.title} onChange={e=>setTask({ ...task, title: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea className="w-full px-2 py-1 border rounded" value={task.description} onChange={e=>setTask({ ...task, description: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium">Status</label>
            <select className="px-2 py-1 border rounded" value={task.status} onChange={e=>setTask({ ...task, status: e.target.value as TaskStatus })}>
              <option>Scheduled</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Assignee</label>
            <input className="w-full px-2 py-1 border rounded" value={task.assignee} onChange={e=>setTask({ ...task, assignee: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-medium">Tags (comma-separated)</label>
            <input
              className="w-full px-2 py-1 border rounded"
              value={task.tags.join(', ')}
              onChange={e => setTask({ ...task, tags: e.target.value.split(',').map(s=>s.trim()).filter(Boolean) })}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="px-3 py-1 bg-green-100 text-green-800 rounded">Save</button>
            <button onClick={()=>setEditing(false)} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </section>
      )}
    </main>
  );
}
