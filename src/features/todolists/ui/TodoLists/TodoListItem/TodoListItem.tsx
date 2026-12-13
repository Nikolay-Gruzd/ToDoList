import { CreateItemForm } from "@/common/components"
import { createTaskTC } from "@/features/todolists/model/tasks-slice.ts"
import { useAppDispatch } from "@/common/hooks"
import { TodoListTitle } from "@/features/todolists/ui/TodoLists/TodoListItem/TodoListTitle/TodoListTitle.tsx"
import { Tasks } from "@/features/todolists/ui/TodoLists/TodoListItem/Tasks/Tasks.tsx"
import { FilterButtons } from "@/features/todolists/ui/TodoLists/TodoListItem/FilterButtons/FilterButtons.tsx"
import { DomainTodolist } from "@/features/todolists/model/todolists-slice.ts"

type Props = {
  todolists: DomainTodolist
}

export const TodoListItem = ({ todolists }: Props) => {
  const { id, entityStatus } = todolists

  const dispatch = useAppDispatch()

  const createTask = (title: string) => {
    dispatch(createTaskTC({ todolistId: id, title }))
  }

  return (
    <div>
      <TodoListTitle todolists={todolists} />
      <CreateItemForm onCreateItem={createTask} disabled={entityStatus === "loading"} />
      <Tasks todolists={todolists} />
      <FilterButtons todolists={todolists} />
    </div>
  )
}
