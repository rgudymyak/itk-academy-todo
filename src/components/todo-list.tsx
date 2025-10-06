import type { FilterType, Task } from '../types'
import { TodoItem } from './todo-item'
interface TodoListProps {
  tasks: Task[]
  filter: FilterType
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
}
export function TodoList({
  tasks,
  filter,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })
  return (
    <ul className='list-none p-0'>
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      ) : (
        <li className='text-center text-[#888] p-5'>Список задач пуст</li>
      )}
    </ul>
  )
}
