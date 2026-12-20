import { ApiResource, BaseResponse } from "@/common/types"
import { TaskPriority, TaskStatus } from "@/common/enums"
import { z } from "zod/v4"

export type UpdateTaskModel = {
  title?: string
  description?: string | null
  status?: TaskStatus
  priority?: TaskPriority
  startDate?: string | null
  deadline?: string | null
}

export const domainTasksSchema = z.object({
  id: z.string(),
  todolistId: z.string(),
  title: z.string(),
  addedAt: z.string(),
  order: z.int(), // number
  status: z.enum(TaskStatus),
  priority: z.enum(TaskPriority),
  startDate: z.string().nullable(), // string | null
  deadline: z.string().nullable(), // string | null
  updatedAt: z.string(),
})

export type DomainTask = z.infer<typeof domainTasksSchema>
export type TaskAttributes = Omit<DomainTask, "id" | "todolistId">

export type GetTasksResponse = BaseResponse<ApiResource<TaskAttributes>[]>
