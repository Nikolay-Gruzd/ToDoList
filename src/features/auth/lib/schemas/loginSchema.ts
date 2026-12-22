import { z } from "zod/v4"

export type LoginInputs = z.infer<typeof loginSchema>

export const loginSchema = z.object({
  login: z.string().min(1, { error: "Login is required" }),
  password: z.string().min(6, { error: "The password must be at least 6 characters long." }),
  rememberMe: z.boolean(),
})
