'use client'
import { TodoContext } from '@/shared/providers/TodoContext'
import { Todo } from '@/shared/types/Todo'
import { Button } from '@/shared/ui/shadcn/button'
import { Check, Trash } from 'lucide-react'
import { useContext } from 'react'
import { toast } from 'sonner'

export default function TodoItem({ todo }: { todo: Todo }) {
  const { todos, setTodos } = useContext(TodoContext) as { todos: Todo[]; setTodos: (todos: Todo[]) => void }

  const handleCompleteTodo = () => {
    setTodos(todos.map(t => (t.id === todo.id ? { ...t, completed: !t.completed } : t)))
    toast.success('Todo completed successfully')
  }

  const handleDeleteTodo = () => {
    setTodos(todos.filter(t => t.id !== todo.id))
    toast.success('Todo deleted successfully')
  }

  return (
    <div className={`flex items-center justify-between rounded-xl border bg-[#15101C] p-5`}>
      <p className={`text-lg text-[#9E78CF] ${todo.completed ? 'text-green-500 line-through' : ''}`}>{todo.text}</p>
      {!todo.completed && (
        <div className={`flex items-center gap-2`}>
          <Button
            className={`group/todo-item-complete-button cursor-pointer bg-[#9E78CF] hover:bg-[#4f2784]/90 active:scale-90`}
            size={'icon'}
            onClick={handleCompleteTodo}
          >
            <Check
              className={`text-card-foreground group-hover/todo-item-complete-button:text-card-foreground size-4`}
            />
          </Button>
          <Button
            className={`group/todo-item-delete-button cursor-pointer bg-[#9E78CF] hover:bg-[#4f2784]/90 active:scale-90`}
            size={'icon'}
            onClick={handleDeleteTodo}
          >
            <Trash className={`text-card-foreground group-hover/todo-item-delete-button:text-card-foreground size-4`} />
          </Button>
        </div>
      )}
    </div>
  )
}
