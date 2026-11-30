import { ApiResource, BaseResponse } from "@/common/types"
import { TaskPriority, TaskStatus } from "@/common/enums"

export type UpdateTaskModel = {
  title?: string
  description?: string | null
  status?: TaskStatus
  priority?: TaskPriority
  startDate?: string | null
  deadline?: string | null
}

export type TaskAttributes = {
  title: string
  addedAt: string
  order: number
  status: TaskStatus
  priority: TaskPriority
  startDate: string | null
  deadline: string | null
  updatedAt: string
}

export type DomainTask = { id: string; todolistId: string } & TaskAttributes

export type GetTasksResponse = BaseResponse<ApiResource<TaskAttributes>[]>
