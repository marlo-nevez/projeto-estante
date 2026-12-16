import { Router } from "express";
import { Livro } from "../models/Livros.js";

export const livrosRoutes = Router()
const NAO_ENCONTRADO = {erro: `Livro não encontrado.`}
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

livrosRoutes.patch("/:id/lido", async (req, res) =>{
    const livro = await Livro.findByPk(req.params.id)
    if(!livro) return res.status(404).json(NAO_ENCONTRADO)
    livro.lido = !livro.lido
    await livro.save()
    res.json(livro)
})

livrosRoutes.delete("/:id", async (req, res) => {
    const apagados  = await Livro.destroy({where: {id: req.params.id}})
    if(apagados === 0) return res.status(404).json(NAO_ENCONTRADO)
    res.status(204).end()
})