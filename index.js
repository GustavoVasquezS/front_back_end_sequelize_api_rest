import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import sequelize from './db/sequelize.js'
import clientesRouter from './routes/clientes.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const puerto = 3000

const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use('/clientes', clientesRouter)

;(async () => {
    await sequelize.authenticate()
    await sequelize.sync()
    app.listen(puerto, () => console.log(`servidor escuchando en puerto ${puerto}`))
})()
