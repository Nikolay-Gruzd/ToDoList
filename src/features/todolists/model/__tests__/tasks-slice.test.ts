import { beforeEach, expect, test } from "vitest"
import { createTaskTC, deleteTaskTC, tasksReducer, updateTaskTC } from "../tasks-slice.ts"
import { TaskPriority, TaskStatus } from "@/common/enums"
import { createTodolistTC, deleteTodolistTC } from "@/features/todolists/model/todolists-slice.ts"

let startState = {}

const taskDefaultValues = {
  deadline: null,
  addedAt: "",
  updatedAt: "",
  startDate: null,
  priority: TaskPriority.Low,
  order: 0,
}

beforeEach(() => {
  startState = {
    todolistId1: [
      {
        id: "1",
        title: "CSS",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "2",
        title: "JS",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "React",
        status: TaskStatus.New,
        todolistId: "todolistId1",
        ...taskDefaultValues,
      },
    ],
    todolistId2: [
      {
        id: "1",
        title: "bread",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
      {
        id: "2",
        title: "milk",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
      {
        id: "3",
        title: "tea",
        status: TaskStatus.New,
        todolistId: "todolistId2",
        ...taskDefaultValues,
      },
    ],
  }
})

test("array should be created for new todolist", () => {
  const endState = tasksReducer(
    startState,
    createTodolistTC.fulfilled({ id: "todolistId3", title: "New todolist", addedAt: "", order: 0 }, "requestId", {
      title: "New todolist",
    }),
  )

  const keys = Object.keys(endState)
  const newKey = keys.find((k) => k !== "todolistId1" && k !== "todolistId2")
  if (!newKey) {
    throw Error("New key should be added")
  }

  expect(keys.length).toBe(3)
  expect(endState[newKey]).toEqual([])
})

test("property with todolistId should be deleted", () => {
  const endState = tasksReducer(
    startState,
    deleteTodolistTC.fulfilled({ id: "todolistId2" }, "requestId", { id: "todolistId2" }),
  )

  const keys = Object.keys(endState)

  expect(keys.length).toBe(1)
  expect(endState["todolistId2"]).not.toBeDefined()
  // or
  expect(endState["todolistId2"]).toBeUndefined()
})

test("correct task should be deleted", () => {
  const endState = tasksReducer(
    startState,
    deleteTaskTC.fulfilled({ todolistId: "todolistId2", taskId: "2" }, "requestId", {
      todolistId: "todolistId2",
      taskId: "2",
    }),
  )

  expect(endState).toEqual({
    todolistId1: [
      { id: "1", title: "CSS", status: TaskStatus.New, todolistId: "todolistId1", ...taskDefaultValues },
      { id: "2", title: "JS", status: TaskStatus.New, todolistId: "todolistId1", ...taskDefaultValues },
      { id: "3", title: "React", status: TaskStatus.New, todolistId: "todolistId1", ...taskDefaultValues },
    ],
    todolistId2: [
      { id: "1", title: "bread", status: TaskStatus.New, todolistId: "todolistId2", ...taskDefaultValues },
      { id: "3", title: "tea", status: TaskStatus.New, todolistId: "todolistId2", ...taskDefaultValues },
    ],
  })
})

test("correct task should be created at correct array", () => {
  const endState = tasksReducer(
    startState,
    createTaskTC.fulfilled(
      {
        task: {
          todolistId: "todolistId2",
          title: "juice",
          updatedAt: "",
          order: 0,
          status: TaskStatus.New,
          id: "4",
          startDate: "",
          priority: TaskPriority.Low,
          addedAt: "",
          deadline: "",
        },
      },
      "requestId",
      {
        todolistId: "todolistId2",
        title: "juice",
      },
    ),
  )

  expect(endState.todolistId1.length).toBe(3)
  expect(endState.todolistId2.length).toBe(4)
  expect(endState.todolistId2[0].id).toBeDefined()
  expect(endState.todolistId2[0].title).toBe("juice")
  expect(endState.todolistId2[0].status).toBe(TaskStatus.New)
})

test("correct task should be change its status", () => {
  const endState = tasksReducer(
    startState,
    updateTaskTC.fulfilled(
      {
        task: {
          todolistId: "todolistId2",
          title: "milk",
          updatedAt: "",
          order: 0,
          status: TaskStatus.New,
          id: "2",
          startDate: "",
          priority: TaskPriority.Low,
          addedAt: "",
          deadline: "",
        },
      },
      "requestId",
      {
        todolistId: "todolistId2",
        taskId: "2",
        domainModel: { status: TaskStatus.Completed },
      },
    ),
  )

  expect(endState.todolistId2[1].id).toBe("2")
  expect(endState.todolistId2[1].status).toBe(TaskStatus.New)
})

test("correct task should be change its title", () => {
  const endState = tasksReducer(
    startState,
    updateTaskTC.fulfilled(
      {
        task: {
          todolistId: "todolistId2",
          title: "miiiiiiilk",
          updatedAt: "",
          order: 0,
          status: TaskStatus.New,
          id: "2",
          startDate: "",
          priority: TaskPriority.Low,
          addedAt: "",
          deadline: "",
        },
      },
      "requestId",
      { todolistId: "todolistId2", taskId: "2", domainModel: { title: "miiiiiiilk" } },
    ),
  )

  expect(endState.todolistId2[1].id).toBe("2")
  expect(endState.todolistId2[1].title).toBe("miiiiiiilk")
})
