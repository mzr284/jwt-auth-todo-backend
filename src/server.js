import express from "express"
import db from "./db.js"
import authRoutes from "./router/authRoutes.js"
import authMiddleWare from "./middleware/authMiddleWare.js"
import todoRoutes from "./router/todoRoutes.js"

const app = express()
const PORT = process.env.PORT || 8383

app.use(express.json())

app.use("/auth", authRoutes)
app.use("/todos", authMiddleWare, todoRoutes)

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`))