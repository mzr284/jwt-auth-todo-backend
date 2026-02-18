import express from "express"
import db from "./db.js"
import authRoutes from "./router/authRoutes.js"
import authMiddleWare from "./middleware/authMiddleWare.js"
import todoRoutes from "./router/todoRoutes.js"
import path from "path"
import { fileURLToPath } from "url"

const app = express()
const PORT = process.env.PORT || 8383

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname, "../public")))

app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"))
})
app.use("/auth", authRoutes)
app.use("/todos", authMiddleWare, todoRoutes)

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`))