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

export const Login = () => {
  const themeMode = useAppSelector(selectChangeThemeMode)

  const theme = getTheme(themeMode)

  type LoginInputs = {
    login: string
    password: string
    rememberMe: boolean
  }
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<LoginInputs>({ defaultValues: { login: "", password: "", rememberMe: false } })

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
            <TextField
              label="Login"
              margin="normal"
              error={!!errors.login}
              {...register("login", {
                required: "Login is required",
                minLength: {
                  value: 3,
                  message: "Login must be at least 3 characters long",
                },
              })}
            />
            {errors.login && <span className={styles.errorMessage}>{errors.login.message}</span>}
            <TextField type="password" label="Password" margin="normal" {...register("password")} />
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
