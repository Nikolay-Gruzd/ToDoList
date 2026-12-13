import { EditableSpan } from "@/common/components"
import IconButton from "@mui/material/IconButton"
import DeleteIcon from "@mui/icons-material/Delete"
import { changeTodolistTitleTC, deleteTodolistTC, DomainTodolist } from "@/features/todolists/model/todolists-slice.ts"
import { useAppDispatch } from "@/common/hooks"
import s from "./TodolistTitle.module.css"

type Props = {
  todolists: DomainTodolist
}

export const TodoListTitle = ({ todolists }: Props) => {
  const { id, title, entityStatus } = todolists

  const dispatch = useAppDispatch()

  const deleteTodoList = () => {
    dispatch(deleteTodolistTC({ id }))
  }
  const changeTodoListTitle = (title: string) => {
    dispatch(changeTodolistTitleTC({ id, title }))
  }

  return (
    <div className={s.container}>
      <h3>
        <EditableSpan value={title} onChange={changeTodoListTitle} disabled={entityStatus === "loading"} />
      </h3>
      <IconButton onClick={deleteTodoList} disabled={entityStatus === "loading"} aria-label="delete" size="small">
        <DeleteIcon fontSize="inherit" />
      </IconButton>
    </div>
  )
}
