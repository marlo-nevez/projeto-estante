import { Router } from "express";
import { Livro } from "../models/Livros.js";

export const livrosRoutes = Router()

//GET api/livros: listar livro do mais recente para o mais antigo. 
livrosRoutes.get("/", async (req, res) => {
    const livros = await Livro.findAll({ order: [['createdAt', 'DESC']]})
    res.status(200).json(livros)
})

//POST api/livros: cadastrar um livro
livrosRoutes.post("/", async (req, res) => {
    const titulo = String(req.body.titulo ?? "").trim()
    const autor = String(req.body.autor ?? "").trim()
    if(!titulo || !autor){
       return res.status(400).json({ message: `Preencha o titulo e o autor do livro.`})
    }
    const livro = await Livro.create({titulo, autor})
    res.status(201).json(livro)
})