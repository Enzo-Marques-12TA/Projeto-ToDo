import express from "express";
import mysql2 from "mysql2"

const app = express()

//CRUD = Create, Read, Update, Delete

app.use(express.json())

app.get("/", (request, response) => {
    response.json({
        message: "Servidor do projeto ToDo"
    })
})

app.post("/create-task", (request, response) => {
    const { description, status } = request.body

    const insertCommand = "INSERT INTO ToDo_EnzoMarques(description, status) VALUES (?, ?)"

    sql.query(insertCommand, [description, status], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.status(201).json({
            message: "Tarefa criada com sucesso!"
        })
    })
})

app.listen(3955, () => {
    console.log("Servidor rodando na ports 3955")
})

const sql = mysql2.createPool({
    host: "benserverplex.ddns.net",
    database: "todo_03ta",
    user: "aluno_projetos",
    password: "aluno@projeto"
})