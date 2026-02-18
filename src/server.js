import express from "express"
import db from "./db.js"

const app = express()
const PORT = process.env.PORT || 8383

app.listen(PORT, () => console.log(`Server has started on port: ${PORT}`))