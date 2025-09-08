
'use client';

import React, { FC, PropsWithChildren } from 'react';
import type { TaskStatus } from '@/types/task';

interface ColumnProps extends PropsWithChildren {
  status: TaskStatus;
  onAddTask?: () => void;
  onDrop?: (taskId: string, newStatus: TaskStatus) => void;
}

const Column: FC<ColumnProps> = ({ status, onAddTask, onDrop, children }) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && onDrop) {
      onDrop(taskId, status);
    }
  };

  return (
    <section
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="flex flex-col bg-gray-50 rounded-lg p-4 min-h-[320px] w-full shadow-sm border border-gray-200 hover:border-gray-300 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-700">{status}</h2>
        {onAddTask && (
          <button
            onClick={onAddTask}
            className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
          >
            + Add Task
          </button>
        )}
      </div>
      <div className="flex flex-col gap-2 flex-1">
        {children}
        {(!children || (Array.isArray(children) && children.length === 0)) && (
          <p className="text-sm italic text-gray-500 text-center py-8">No tasks</p>
        )}
      </div>
    </section>
  );
};

export default Column;
