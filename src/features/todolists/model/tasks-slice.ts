import { createTodolistTC, deleteTodolistTC } from "./todolists-slice.ts"
import { createAppSlice } from "@/common/utils"
import { tasksApi } from "@/features/todolists/api/tasksApi.ts"
import { DomainTask } from "@/features/todolists/api/tasksApi.types.ts"
import { TaskStatus } from "@/common/enums"
import { setAppStatusAC } from "@/app/app-slice.ts"

export type TasksState = Record<string, DomainTask[]> // { [key: string]: Task[] }

export const tasksSlice = createAppSlice({
  name: "tasks",
  initialState: {} as TasksState,
  selectors: {
    selectTasks: (state) => state,
  },
  reducers: (create) => ({
    fetchTasksTC: create.asyncThunk(
      async (todolistId: string, thunkAPI) => {
        try {
          thunkAPI.dispatch(setAppStatusAC({ status: "loading" }))
          const tasks = await tasksApi.getTasks(todolistId)
          thunkAPI.dispatch(setAppStatusAC({ status: "succeeded" }))
          return { todolistId, tasks }
        } catch (error) {
          thunkAPI.dispatch(setAppStatusAC({ status: "failed" }))
          thunkAPI.rejectWithValue(null)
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
    deleteTaskTC: create.asyncThunk(
      async (payload: { todolistId: string; taskId: string }, thunkAPI) => {
        try {
          thunkAPI.dispatch(setAppStatusAC({ status: "loading" }))
          await tasksApi.deleteTask(payload)
          thunkAPI.dispatch(setAppStatusAC({ status: "succeeded" }))
          return payload
        } catch (error) {
          thunkAPI.dispatch(setAppStatusAC({ status: "failed" }))
          thunkAPI.rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          if (action.payload) {
            const tasks = state[action.payload.todolistId]
            const index = tasks.findIndex((task) => task.id === action.payload?.taskId)
            if (index !== -1) {
              state[action.payload.todolistId].splice(index, 1)
            }
          }
        },
        rejected: (_state, _action) => {},
      },
    ),
    createTaskTC: create.asyncThunk(
      async (payload: { todolistId: string; title: string }, thunkAPI) => {
        try {
          thunkAPI.dispatch(setAppStatusAC({ status: "loading" }))
          const task = await tasksApi.createTask(payload)
          thunkAPI.dispatch(setAppStatusAC({ status: "succeeded" }))
          return { task }
        } catch (error) {
          thunkAPI.dispatch(setAppStatusAC({ status: "failed" }))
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
    changeTaskStatusTC: create.asyncThunk(
      async (payload: { todolistId: string; taskId: string; status: TaskStatus }, thunkAPI) => {
        const { todolistId, taskId, status } = payload
        try {
          const task = await tasksApi.updateTask({ todolistId, taskId, model: { status } })
          return { task }
        } catch (error) {
          thunkAPI.rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          if (action.payload) {
            const task = state[action.payload.task.todolistId].find((task) => task.id === action.payload?.task.id)
            if (task) {
              task.status = action.payload.task.status
            }
          }
        },
        rejected: (_state, _action) => {},
      },
    ),
    changeTaskTitleAC: create.reducer<{ todolistId: string; taskId: string; title: string }>((state, action) => {
      const task = state[action.payload.todolistId].find((task) => task.id === action.payload.taskId)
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
export const { fetchTasksTC, createTaskTC, deleteTaskTC, changeTaskStatusTC, changeTaskTitleAC } = tasksSlice.actions
export const tasksReducer = tasksSlice.reducer
