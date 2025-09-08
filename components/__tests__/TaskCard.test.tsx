import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { useRouter } from 'next/navigation'
import TaskCard from '../TaskCard'
import type { Task } from '@/types/task'

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(),
}))

const mockPush = vi.fn()
;(useRouter as any).mockReturnValue({
  push: mockPush,
})

const mockTask: Task = {
  id: '1',
  title: 'Test Task',
  description: 'Test Description',
  status: 'Scheduled',
  assignee: 'John Doe',
  tags: ['urgent', 'frontend'],
}

describe('TaskCard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders task information correctly', () => {
    render(<TaskCard task={mockTask} />)
    
    expect(screen.getByText('Test Task')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('urgent')).toBeInTheDocument()
    expect(screen.getByText('frontend')).toBeInTheDocument()
  })

  it('handles drag start correctly', () => {
    const onDragStart = vi.fn()
    render(<TaskCard task={mockTask} onDragStart={onDragStart} />)
    
    const card = screen.getByText('Test Task').closest('article')
    
    // Mock dataTransfer for drag events
    const mockDataTransfer = {
      setData: vi.fn(),
      effectAllowed: 'move'
    }
    
    fireEvent.dragStart(card!, {
      dataTransfer: mockDataTransfer
    })
    
    expect(onDragStart).toHaveBeenCalledWith(mockTask)
    expect(mockDataTransfer.setData).toHaveBeenCalledWith('text/plain', '1')
  })

  it('navigates to task detail on click', () => {
    render(<TaskCard task={mockTask} />)
    
    const card = screen.getByText('Test Task').closest('article')
    fireEvent.click(card!)
    
    expect(mockPush).toHaveBeenCalledWith('/tasks/1')
  })

  it('does not navigate when dragging', () => {
    const onDragStart = vi.fn()
    render(<TaskCard task={mockTask} onDragStart={onDragStart} />)
    
    const card = screen.getByText('Test Task').closest('article')
    
    // Mock dataTransfer for drag events
    const mockDataTransfer = {
      setData: vi.fn(),
      effectAllowed: 'move'
    }
    
    fireEvent.dragStart(card!, {
      dataTransfer: mockDataTransfer
    })
    fireEvent.click(card!)
    
    expect(mockPush).not.toHaveBeenCalled()
  })
})
