import type { FilterType } from '../types'
interface FiltersProps {
  activeFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  activeTasksCount: number
}
export function Filters({
  activeFilter,
  onFilterChange,
  activeTasksCount,
}: FiltersProps) {
  return (
    <div className='flex justify-between mb-5'>
      <span className='tasks-count'>Осталось задач: {activeTasksCount}</span>
      <div className=''>
        <button
          onClick={() => onFilterChange('all')}
          className={`p-1.5  ml-1 bg-[#ccc] border-0 cursor-pointer ${
            activeFilter === 'all' ? 'bg-[#4CAF50] text-[white]' : ''
          }`}
        >
          Все
        </button>
        <button
          onClick={() => onFilterChange('active')}
          className={`p-1.5 ml-1 bg-[#ccc] border-0 cursor-pointer  ${
            activeFilter === 'active' ? 'bg-[#4CAF50] text-[white]' : ''
          }`}
        >
          Активные
        </button>
        <button
          onClick={() => onFilterChange('completed')}
          className={`p-1.5  ml-1 bg-[#ccc] border-0 cursor-pointer ${
            activeFilter === 'completed' ? 'bg-[#4CAF50] text-[white]' : ''
          }`}
        >
          Выполненные
        </button>
      </div>
    </div>
  )
}
