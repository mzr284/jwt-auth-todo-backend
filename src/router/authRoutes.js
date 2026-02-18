import express from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import db from "../db.js"
import 'dotenv/config'

const router = express.Router()

router.post('/register', async (req, res) => {
    const body = req.body;
    const { username, password } = body;
    
    const hashedPassword = bcrypt.hashSync(password, 8)

    try{
        const insertUser = await db.prepare(`INSERT INTO users (username, password)
            VALUES (?, ?)`)
        const result = insertUser.run(username, hashedPassword)

        const defaultTodo = "Hello :) insert your first todos"
        const insertTodo = await db.prepare(`INSERT INTO todos (task, user_id)
            VALUES (?, ?)`)
        insertTodo.run(defaultTodo, result.lastInsertRowid)
        
        const token = jwt.sign({id: result.lastInsertRowid}, process.env.
            JWT_SECRET, {expiresIn: "12h"})
        res.json({token}).status(200)

    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
    
})

router.post('/login', async (req, res) => {
    
    const body = req.body;
    const {username, password} = body;

    try{
        const user = db.prepare(`SELECT * FROM users WHERE username = ?`)
        const result = user.get(username)

        if(!result){
            res.status(404).json({message: "This username not found"})
        }
        
        const comparePassword = bcrypt.compareSync(password, result.password)
        if(!comparePassword){
            res.status(401).json({message: "The password is wrong"})
        }

        const token = jwt.sign({id: result.lastInsertRowid}, process.env.
            JWT_SECRET, {expiresIn: "12h"})
        res.json({token}).status(200)

    } catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router