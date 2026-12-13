import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import { changeTodolistFilterAC, DomainTodolist, FilterValues } from "@/features/todolists/model/todolists-slice.ts"
import { useAppDispatch } from "@/common/hooks"
import { containerSx } from "@/common/styles"

type Props = {
  todolists: DomainTodolist
}

export const FilterButtons = ({ todolists }: Props) => {
  const { id, filter } = todolists

  const dispatch = useAppDispatch()

  const changeToDoListFilter = (filter: FilterValues) => {
    dispatch(changeTodolistFilterAC({ id: id, filter }))
  }

  return (
    <Box sx={containerSx}>
      <Button
        color="inherit"
        variant={filter === "all" ? "outlined" : "text"}
        onClick={() => changeToDoListFilter("all")}
      >
        All
      </Button>
      <Button
        color="primary"
        variant={filter === "active" ? "outlined" : "text"}
        onClick={() => changeToDoListFilter("active")}
      >
        Active
      </Button>
      <Button
        color="secondary"
        variant={filter === "completed" ? "outlined" : "text"}
        onClick={() => changeToDoListFilter("completed")}
      >
        Completed
      </Button>
    </Box>
  )
}
