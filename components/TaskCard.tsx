
'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import type { Task } from '@/types/task';

interface TaskCardProps { 
  task: Task;
  onDragStart?: (task: Task) => void;
  onDragEnd?: () => void;
}

export default function TaskCard({ task, onDragStart, onDragEnd }: TaskCardProps) {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(task);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    onDragEnd?.();
  };

  const handleCardClick = () => {
    if (!isDragging) {
      router.push(`/tasks/${task.id}`);
    }
  };

  return (
    <article
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleCardClick}
      className={`bg-white border rounded-md shadow p-3 cursor-move select-none hover:shadow-md transition-shadow ${
        isDragging ? 'opacity-50 shadow-lg' : ''
      }`}
    >
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-900">{task.title}</h3>
          <p className="text-xs text-gray-500">{task.assignee || 'Unassigned'}</p>
          {task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.map(tag => (
                <span key={tag} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="text-gray-400 text-xs cursor-move">
          ⋮⋮
        </div>
      </div>
    </article>
  );
}
