import Snackbar from "@mui/material/Snackbar"
import Alert from "@mui/material/Alert"
import { SyntheticEvent, useState } from "react"

export const ErrorSnackbar = () => {
  const [open, setOpen] = useState(true)

  const handleClose = (_: SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") {
      return
    }
    setOpen(false)
  }

  return (
    <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
      <Alert onClose={handleClose} severity="error" variant="filled" sx={{ width: "100%" }}>
        Error message
      </Alert>
    </Snackbar>
  )
}
