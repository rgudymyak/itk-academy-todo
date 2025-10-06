import { useState } from 'react'
interface TodoFormProps {
  onAdd: (text: string) => void
}
export function TodoForm({ onAdd }: TodoFormProps) {
  const [inputValue, setInputValue] = useState('')
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAdd(inputValue)
      setInputValue('')
    }
  }
  return (
    <form onSubmit={handleSubmit} className='flex mb-5'>
      <input
        type='text'
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder='Что нужно сделать?'
        className='grow p-[10px] text-[16px]'
      />
      <button
        type='submit'
        className='p-3 text-[#4CAF50]  border-0 cursor-pointer'
      >
        Добавить
      </button>
    </form>
  )
}
