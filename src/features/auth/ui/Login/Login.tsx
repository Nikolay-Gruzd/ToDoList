import { selectChangeThemeMode } from "@/app/app-slice"
import { useAppSelector } from "@/common/hooks"
import { getTheme } from "@/common/theme"
import Button from "@mui/material/Button"
import Checkbox from "@mui/material/Checkbox"
import FormControl from "@mui/material/FormControl"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormGroup from "@mui/material/FormGroup"
import FormLabel from "@mui/material/FormLabel"
import Grid from "@mui/material/Grid"
import TextField from "@mui/material/TextField"
import { Controller, SubmitHandler, useForm } from "react-hook-form"
import styles from "./Login.module.css"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginInputs, loginSchema } from "@/features/auth/lib/schemas"

export const Login = () => {
  const themeMode = useAppSelector(selectChangeThemeMode)

  const theme = getTheme(themeMode)

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<LoginInputs>({
    resolver: zodResolver(loginSchema),
    defaultValues: { login: "", password: "", rememberMe: false },
  })

  const onSubmit: SubmitHandler<LoginInputs> = (data) => {
    console.log(data)
    reset()
  }

  return (
    <Grid container sx={{ justifyContent: "center" }}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormControl>
          <FormLabel>
            <p>
              Login and password are set in
              <a
                style={{ color: theme.palette.primary.main, marginLeft: "5px" }}
                href="https://apihub.it-incubator.io/ru"
                target="_blank"
                rel="noreferrer"
              >
                APIHub
              </a>
            </p>
            <p>APIHub → Trelly API → settings → Basic authentication</p>
          </FormLabel>
          <FormGroup>
            <Controller
              name={"login"}
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <TextField {...field} label="Login" margin="normal" error={!!fieldState.error} />
                  {fieldState.error && <span className={styles.errorMessage}>{fieldState.error.message}</span>}
                </>
              )}
            />
            <Controller
              name={"password"}
              control={control}
              render={({ field, fieldState }) => (
                <>
                  <TextField {...field} type="password" label="Password" margin="normal" error={!!fieldState.error} />
                  {fieldState.error && <span className={styles.errorMessage}>{fieldState.error.message}</span>}
                </>
              )}
            />
            <FormControlLabel
              label="Remember me"
              control={
                <Controller
                  name={"rememberMe"}
                  control={control}
                  render={({ field: { value, ...rest } }) => <Checkbox {...rest} checked={value} />}
                />
              }
            />
            <Button type="submit" variant="contained" color="primary">
              Login
            </Button>
          </FormGroup>
        </FormControl>
      </form>
    </Grid>
  )
}
