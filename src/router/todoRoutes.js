import express from "express"
import db from "../db.js"

const router = express.Router()

router.get('/', (req, res) => {
    const getTotdos = db.prepare(`SELECT * FROM todos WHERE user_id = ?`)
    const todos = getTotdos.all(req.userId)
    res.json(todos)
})

router.post("/", (req, res) => {
    const body = req.body;
    const { task } = body;
    
    const insertTodo = db.prepare(`INSERT INTO todos (task, user_id)
        VALUES (?, ?)`)
    const result = insertTodo.run(task, req.userId)

    res.status(200).json({task, completed: 0})
})

router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;

    const updatedTodo = db.prepare(`UPDATE todos SET completed = ? WHERE id = ?`)
    updatedTodo.run(completed, id)

    res.json({ message: "Todo completed" })
})

router.delete('/:id', (req, res) => {
    const {id} = req.params;
    const userId = req.userId
    console.log(userId)
    const deleteTodo = db.prepare(`DELETE FROM todos
        WHERE id = ? AND user_id = ?`)
        
    deleteTodo.run(id, userId)
    res.json({ message: `deleted to by id ${id}` })
})

export default router