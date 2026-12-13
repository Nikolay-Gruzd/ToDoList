import { createTodolistTC, deleteTodolistTC } from "./todolists-slice.ts"
import { createAppSlice } from "@/common/utils"
import { tasksApi } from "@/features/todolists/api/tasksApi.ts"
import { DomainTask, UpdateTaskModel } from "@/features/todolists/api/tasksApi.types.ts"
import { setAppErrorAC, setAppStatusAC } from "@/app/app-slice.ts"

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
        const { dispatch, rejectWithValue } = thunkAPI
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          const tasks = await tasksApi.getTasks(todolistId)
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return { todolistId, tasks }
        } catch (error) {
          dispatch(setAppStatusAC({ status: "failed" }))
          rejectWithValue(null)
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
        const { dispatch, rejectWithValue } = thunkAPI
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          await tasksApi.deleteTask(payload)
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return payload
        } catch (error: any) {
          dispatch(setAppErrorAC({ error: error.response?.data?.errors?.[0]?.detail || error.message }))
          dispatch(setAppStatusAC({ status: "failed" }))
          rejectWithValue(null)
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
        const { dispatch, rejectWithValue } = thunkAPI
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          const task = await tasksApi.createTask(payload)
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return { task }
        } catch (error: any) {
          dispatch(setAppErrorAC({ error: error.response?.data?.errors?.[0]?.detail || error.message }))
          dispatch(setAppStatusAC({ status: "failed" }))
          rejectWithValue(null)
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
    updateTaskTC: create.asyncThunk(
      async (payload: { todolistId: string; taskId: string; domainModel: UpdateTaskModel }, thunkAPI) => {
        const { todolistId, taskId, domainModel } = payload
        const { dispatch, rejectWithValue } = thunkAPI
        try {
          dispatch(setAppStatusAC({ status: "loading" }))
          const task = await tasksApi.updateTask({ todolistId, taskId, model: domainModel })
          dispatch(setAppStatusAC({ status: "succeeded" }))
          return { task }
        } catch (error: any) {
          dispatch(setAppErrorAC({ error: error.response?.data?.errors?.[0]?.detail || error.message }))
          dispatch(setAppStatusAC({ status: "failed" }))
          return rejectWithValue(null)
        }
      },
      {
        fulfilled: (state, action) => {
          const task = state[action.payload.task.todolistId].find((task) => task.id === action.payload.task.id)
          if (task) {
            task.title = action.payload.task.title
            task.status = action.payload.task.status
          }
        },
        rejected: (_state, _action) => {},
      },
    ),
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
export const { fetchTasksTC, createTaskTC, deleteTaskTC, updateTaskTC } = tasksSlice.actions
export const tasksReducer = tasksSlice.reducer
