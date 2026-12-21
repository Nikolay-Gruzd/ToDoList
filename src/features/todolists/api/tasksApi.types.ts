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
  addedAt: z.iso.datetime(),
  order: z.int(), // number
  status: z.enum(TaskStatus),
  priority: z.enum(TaskPriority),
  startDate: z.iso.datetime().nullable(), // string | null
  deadline: z.iso.datetime().nullable(), // string | null
  updatedAt: z.iso.datetime(),
})

export type DomainTask = z.infer<typeof domainTasksSchema>
export type TaskAttributes = Omit<DomainTask, "id" | "todolistId">

export type GetTasksResponse = BaseResponse<ApiResource<TaskAttributes>[]>
