import { createTodolistTC, deleteTodolistTC } from "./todolists-slice.ts"
import { createAppSlice } from "@/common/utils"
import { tasksApi } from "@/features/todolists/api/tasksApi.ts"
import { DomainTask } from "@/features/todolists/api/tasksApi.types.ts"
import { TaskStatus } from "@/common/enums"

export type TasksState = Record<string, DomainTask[]> // { [key: string]: Task[] }

export const tasksSlice = createAppSlice({
  name: "tasks",
  initialState: {} as TasksState,
  selectors: {
    selectTasks: (state) => state,
  },
  reducers: (create) => ({
    fetchTasksTC: create.asyncThunk(
      async (todolistId: string, thunkApi) => {
        try {
          const tasks = await tasksApi.getTasks(todolistId)
          return { todolistId, tasks }
        } catch (error) {
          thunkApi.rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          if (action.payload) {
            state[action.payload.todolistId] = action.payload.tasks
          }
        },
        rejected: (_state, _action) => {},
      },
    ),
    deleteTaskAC: create.reducer<{ todoListId: string; taskId: string }>((state, action) => {
      const index = state[action.payload.todoListId].findIndex((task) => task.id === action.payload.taskId)
      if (index !== -1) {
        state[action.payload.todoListId].splice(index, 1)
      }
    }),
    createTaskTC: create.asyncThunk(
      async (payload: { todolistId: string; title: string }, thunkAPI) => {
        try {
          const task = await tasksApi.createTask(payload)
          return { task }
        } catch (error) {
          thunkAPI.rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          if (action.payload) {
            state[action.payload.task.todolistId].unshift(action.payload.task)
          }
        },
        rejected: (_state, _action) => {},
      },
    ),
    changeTaskStatusAC: create.reducer<{ todoListId: string; taskId: string; isDone: boolean }>((state, action) => {
      const task = state[action.payload.todoListId].find((task) => task.id === action.payload.taskId)
      if (task) {
        task.status = action.payload.isDone ? TaskStatus.Completed : TaskStatus.New
      }
    }),
    changeTaskTitleAC: create.reducer<{ todoListId: string; taskId: string; title: string }>((state, action) => {
      const task = state[action.payload.todoListId].find((task) => task.id === action.payload.taskId)
      if (task) {
        task.title = action.payload.title
      }
    }),
  }),
  extraReducers: (builder) => {
    builder
      .addCase(createTodolistTC.fulfilled, (state, action) => {
        state[action.payload.id] = []
      })
      //.addCase(createTodolistTC.rejected, (state, action) => {})
      .addCase(deleteTodolistTC.fulfilled, (state, action) => {
        delete state[action.payload.id]
      })
    //.addCase(deleteTodolistTC.rejected, (state, action) => {})
  },
})

export const { selectTasks } = tasksSlice.selectors
export const { fetchTasksTC, createTaskTC, deleteTaskAC, changeTaskStatusAC, changeTaskTitleAC } = tasksSlice.actions
export const tasksReducer = tasksSlice.reducer
