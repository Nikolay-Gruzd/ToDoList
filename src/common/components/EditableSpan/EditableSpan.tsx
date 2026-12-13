import { ChangeEvent, KeyboardEvent, useState } from "react"
import TextField from "@mui/material/TextField"

type Props = {
  value: string
  onChange: (title: string) => void
  disabled?: boolean
}

export const EditableSpan = ({ value, onChange, disabled }: Props) => {
  const [isEditMode, setIsEditMode] = useState<boolean>(false)
  const [title, setTitle] = useState(value)

  const changeTitleHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.currentTarget.value)
  }
  const turnOnEditMode = () => {
    setIsEditMode(true)
  }
  const turnOffEditMode = () => {
    setIsEditMode(false)
    onChange(title)
  }
  const turnOffEditModeOnEnterHandler = (e: KeyboardEvent<HTMLInputElement>) => {
    e.key === "Enter" ? turnOffEditMode() : null
  }

  return (
    <>
      {isEditMode && !disabled ? (
        <TextField
          variant="outlined"
          value={title}
          size="small"
          onBlur={turnOffEditMode}
          onChange={changeTitleHandler}
          onKeyDown={turnOffEditModeOnEnterHandler}
          autoFocus
        />
      ) : (
        <span onDoubleClick={turnOnEditMode}>{value}</span>
      )}
    </>
  )
}
