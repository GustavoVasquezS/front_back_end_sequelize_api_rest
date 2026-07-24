import express from 'express'
import Cliente from '../models/Cliente.js'

const router = express.Router()

const nombreValido = /^[A-Za-zÁÉÍÓÚÑÜáéíóúñü\s]{2,100}$/
const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

router.get('/', async (_req, res) => {
    const clientes = await Cliente.findAll()
    res.json(clientes)
})

router.post('/', async (req, res) => {
    const { nombre, email } = req.body

    if (!nombre || !nombreValido.test(nombre.trim())) {
        return res.status(400).json({ ok: false, mensaje: 'El nombre no es valido' })
    }

    if (!email || !emailValido.test(email.trim())) {
        return res.status(400).json({ ok: false, mensaje: 'El email no es valido' })
    }

    try {
        const creado = await Cliente.create({ nombre, email })
        res.status(201).json(creado)
    } catch (e) {
        res.status(400).json({ ok: false, mensaje: e.message })
    }
})

export default router
