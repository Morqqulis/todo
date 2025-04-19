'use client'
import { TodoContext } from '@/shared/providers/TodoContext'
import { Todo } from '@/shared/types/Todo'
import { useContext } from 'react'
import TodoItem from './todo-item'
import { Separator } from '@radix-ui/react-separator'
export default function TodoList() {
  const { todos } = useContext(TodoContext) as { todos: Todo[] }

  const completedTodos = todos.filter(todo => todo.completed)
  const notCompletedTodos = todos.filter(todo => !todo.completed)

  return (
    <div className={`flex flex-col gap-10`}>
      <div className={`flex flex-col gap-4.5`}>
        <h2 className={`text-lg font-bold`}>Tasks to do - {notCompletedTodos.length}</h2>
        {notCompletedTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
      {completedTodos.length > 0 && <Separator className={`h-0.5 bg-[#3E1671]`} />}
      {completedTodos.length > 0 && (
        <div className={`flex flex-col gap-4.5`}>
          <h2 className={`text-lg font-bold`}>Tasks done - {completedTodos.length}</h2>
          {completedTodos
            .filter(todo => todo.completed)
            .map(todo => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
      )}
    </div>
  )
}
