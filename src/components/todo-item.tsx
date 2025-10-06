import { useState } from 'react'
import type { Task } from '../types'

interface TodoItemProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
}
export function TodoItem({ task, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.text)
  const handleEdit = () => {
    if (editValue.trim()) {
      onEdit(task.id, editValue)
      setIsEditing(false)
    }
  }
  return (
    <li
      className={`flex justify-between items-center p-[10px] border-b-[1px] border-b-[#eee] border-solid ${
        task.completed ? 'line-through text-[#888]' : ''
      }`}
    >
      <div className='flex items-center grow'>
        <input
          type='checkbox'
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className='mr-2.5'
        />
        {isEditing ? (
          <input
            type='text'
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEdit}
            autoFocus
            className='grow p-1.5 text-[16px]'
          />
        ) : (
          <span
            className='grow cursor-pointer'
            onDoubleClick={() => setIsEditing(true)}
          >
            {task.text}
          </span>
        )}
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className='bg-[#f44336] text-white border-0 p-1.5 cursor-pointer'
      >
        Удалить
      </button>
    </li>
  )
}
