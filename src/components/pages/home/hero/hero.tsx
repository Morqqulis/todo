import Section from '@/shared/ui/custom/section'
import AddTodo from './add-todo'
import TodoList from './todo-list'

export default function Hero() {
  return (
    <Section parentClassName={`flex flex-col justify-center `} className={`max-w-[450px] rounded-xl border py-[15px] border-[#3E1671]`}>
      <h1 className={`mb-8 text-center text-2xl font-bold underline`}>Todo app</h1>
      <AddTodo />
      <TodoList />
    </Section>
  )
}
