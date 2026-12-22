import styles from "./PageNotFound.module.css"
import Button from "@mui/material/Button"
import { Link } from "react-router"

const buttonSx = {
  width: "250px",
  margin: "20px auto 0",
  color: "#ffffff",
  backgroundColor: "#087EA4",
}

export const PageNotFound = () => (
  <>
    <h1 className={styles.title}>404</h1>
    <h2 className={styles.subtitle}>page not found</h2>
    <Button component={Link} to={"/"} sx={buttonSx}>
      На главную страницу
    </Button>
  </>
)
