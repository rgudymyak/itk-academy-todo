import { useState } from 'react'

import { Filters } from './components/filters'
import { TodoForm } from './components/todo-form'
import { TodoList } from './components/todo-list'
import { useLocalStorage } from './hooks'
import type { FilterType, Task } from './types'

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('todos', [])
  const [filter, setFilter] = useState<FilterType>('all')
  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
    }
    setTasks([...tasks, newTask])
  }
  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }
  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }
  const editTask = (id: string, newText: string) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task))
    )
  }
  const activeTasksCount = tasks.filter((task) => !task.completed).length
  return (
    <div className='max-w-[600px] m-auto p-5'>
      <h1>Список задач</h1>
      <TodoForm onAdd={addTask} />
      <Filters
        activeFilter={filter}
        onFilterChange={setFilter}
        activeTasksCount={activeTasksCount}
      />
      <TodoList
        tasks={tasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  )
}

export default App
