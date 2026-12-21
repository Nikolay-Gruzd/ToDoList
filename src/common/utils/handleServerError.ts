import { setAppErrorAC, setAppStatusAC } from "@/app/app-slice.ts"
import { Dispatch } from "@reduxjs/toolkit"
import axios from "axios"
import { z } from "zod/v4"

export const handleServerError = (error: unknown, dispatch: Dispatch) => {
  let errorMessage

  switch (true) {
    case axios.isAxiosError(error):
      errorMessage = error.response?.data?.errors?.[0]?.detail || error.message
      break
    case error instanceof z.ZodError:
      errorMessage = "Zod error. Смотри консоль"
      break
    case error instanceof Error:
      errorMessage = `Native error: ${error.message}`
      break
    default:
      errorMessage = JSON.stringify(error)
  }

  dispatch(setAppErrorAC({ error: errorMessage }))
  dispatch(setAppStatusAC({ status: "failed" }))
}
