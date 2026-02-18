import express from "express"
import db from "./db.js"
import authRoutes from "./router/authRoutes.js"

const app = express()
const PORT = process.env.PORT || 8383

app.use(express.json())
app.use("/auth", authRoutes)

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`))