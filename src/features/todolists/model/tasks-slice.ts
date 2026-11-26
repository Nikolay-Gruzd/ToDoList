import { createTodolistTC, deleteTodolistTC } from "./todolists-slice.ts"
import { nanoid } from "@reduxjs/toolkit"
import { createAppSlice } from "@/common/utils"
import { tasksApi } from "@/features/todolists/api/tasksApi.ts"
import { DomainTask } from "@/features/todolists/api/tasksApi.types.ts"
import { TaskPriority, TaskStatus } from "@/common/enums"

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
    createTaskAC: create.reducer<{ todolistId: string; title: string }>((state, action) => {
      const newTask: DomainTask = {
        title: action.payload.title,
        todolistId: action.payload.todolistId,
        id: nanoid(),
        addedAt: "",
        updatedAt: "",
        deadline: "",
        order: 0,
        priority: TaskPriority.Low,
        status: TaskStatus.New,
        startDate: null,
      }
      state[action.payload.todolistId].unshift(newTask)
    }),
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
export const { fetchTasksTC, createTaskAC, deleteTaskAC, changeTaskStatusAC, changeTaskTitleAC } = tasksSlice.actions
export const tasksReducer = tasksSlice.reducer
