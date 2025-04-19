'use client'
import { TodoContext } from '@/shared/providers/TodoContext'
import { Todo } from '@/shared/types/Todo'
import { Button } from '@/shared/ui/shadcn/button'
import { Input } from '@/shared/ui/shadcn/input'
import { Label } from '@/shared/ui/shadcn/label'
import { Plus } from 'lucide-react'
import { useContext, useState } from 'react'
import { toast } from 'sonner'

export default function AddTodo() {
  const { todos, setTodos } = useContext(TodoContext) as { todos: Todo[]; setTodos: (todos: Todo[]) => void }
  const [newTodo, setNewTodo] = useState('')

  const handleAddTodo = () => {
    if (newTodo.trim() === '') {
      toast.error('Todo cannot be empty')
      return
    }
    setTodos([...todos, { id: crypto.randomUUID(), text: newTodo, completed: false }])
    setNewTodo('')
    toast.success('Todo added successfully')
  }

  return (
    <div className={`mb-4.5 grid grid-cols-[1fr_auto] items-center gap-2`}>
      <Label className={`w-full`}>
        <Input
          className={`w-full border-[#3E1671] bg-[#15101C] focus-visible:border-[#3E1671] focus-visible:ring-2 focus-visible:ring-[#3E1671]`}
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          placeholder={`Add a new todo`}
        />
      </Label>
      <Button
        className={`cursor-pointer bg-[#9E78CF] hover:bg-[#4f2784]/90 active:scale-90`}
        size={'icon'}
        onClick={handleAddTodo}
      >
        <Plus className={`text-foreground size-6`} />
      </Button>
    </div>
  )
}
