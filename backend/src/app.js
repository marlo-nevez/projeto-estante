import express from "express"
import cors from "cors"
import { livrosRoutes } from "./routes/Livros.routes.js"

export const app = express()
app.use(
    cors({
        methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true
    })
)

app.use(express.json())

app.use("/api/livros", livrosRoutes)

app.get('/api/health', (req, res) => {
    res.json({status: "ok"})
}) 