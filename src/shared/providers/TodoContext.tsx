'use client'
import { createContext, useState } from 'react'
import { Todo } from '../types/Todo'

export const TodoContext = createContext({})

export default function TodoContextProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([])

  return <TodoContext.Provider value={{ todos, setTodos }}>{children}</TodoContext.Provider>
}
