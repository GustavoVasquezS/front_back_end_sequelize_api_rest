import { DataTypes } from 'sequelize'
import sequelize from '../db/sequelize.js'

const Cliente = sequelize.define('Cliente', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
}, { tableName: 'clientes', timestamps: false })

export default Cliente
