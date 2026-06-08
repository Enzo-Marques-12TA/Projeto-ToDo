import express, { response } from "express";
import mysql2 from "mysql2"

const app = express()

//CRUD = Create, Read, Update, Delete

app.use(express.json())

app.get("/all-tasks", (request, response) => {
    const selectCommand = "SELECT * FROM ToDo_EnzoMarques"

    sql.query(selectCommand, (error, data) => {
        if (error) {
            console.log(error)
            return
        }

        response.json(data)
    })
})

app.get("/active-tasks", (request, response) => {
    const selectCommand = "SELECT * FROM ToDo_EnzoMarques WHERE status = 0"

    sql.query(selectCommand, (error, data) => {
        if (error) {
            console.log(error)
            return
        }

        response.json(data)
    })
})

app.get("/completed-tasks", (request, response) => {
    const selectCommand = "SELECT * FROM ToDo_EnzoMarques WHERE status = 1"

    sql.query(selectCommand, (error, data) => {
        if (error) {
            console.log(error)
            return
        }

        response.json(data)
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

app.delete("/delete-task/:id", (request, response) => {
    const { id } = request.params

    const deleteCommand = "DELETE FROM ToDo_EnzoMarques WHERE id=?"

    sql.query(deleteCommand, [id], (error) => {
        if (error) {
            console.log(error)
            return
        }

        response.json({
            message: "Tarefa apagada com sucesso!"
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