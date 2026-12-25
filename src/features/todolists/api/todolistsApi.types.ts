import { z } from "zod/v4"

export const todolistsSchema = z.object({
  id: z.string(),
  title: z.string(),
  addedAt: z.iso.datetime(),
  order: z.int(),
})

export type Todolist = z.infer<typeof todolistsSchema> //{ id: string } & TodolistAttributes
export type TodolistAttributes = Omit<Todolist, "id">
