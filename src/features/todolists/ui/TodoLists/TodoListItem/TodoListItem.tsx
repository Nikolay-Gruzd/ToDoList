import { CreateItemForm } from "@/common/components"
import { createTaskTC } from "@/features/todolists/model/tasks-slice.ts"
import { useAppDispatch } from "@/common/hooks"
import { TodoListTitle } from "@/features/todolists/ui/TodoLists/TodoListItem/TodoListTitle/TodoListTitle.tsx"
import { Tasks } from "@/features/todolists/ui/TodoLists/TodoListItem/Tasks/Tasks.tsx"
import { FilterButtons } from "@/features/todolists/ui/TodoLists/TodoListItem/FilterButtons/FilterButtons.tsx"
import { DomainTodolist } from "@/features/todolists/model/todolists-slice.ts"

type Props = {
  todoLists: DomainTodolist
}

export const TodoListItem = ({ todoLists }: Props) => {
  const { id, entityStatus } = todoLists

  const dispatch = useAppDispatch()

  const createTask = (title: string) => {
    dispatch(createTaskTC({ todolistId: id, title }))
  }

  return (
    <div>
      <TodoListTitle todoLists={todoLists} />
      <CreateItemForm onCreateItem={createTask} disabled={entityStatus === "loading"} />
      <Tasks todoLists={todoLists} />
      <FilterButtons todoLists={todoLists} />
    </div>
  )
}
