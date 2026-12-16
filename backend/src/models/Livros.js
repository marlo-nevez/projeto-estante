import { DataTypes } from "sequelize"
import { sequelize } from "../config/database.js"

export const Livro = sequelize.define("Livro", {
 titulo: {
    type: DataTypes.STRING(150),
    allowNull: false
 },
 autor:{
    type: DataTypes.STRING(150),
    allowNull: false
 },
 lido:{
   type: DataTypes.BOOLEAN,
   allowNull: false,
   defaultValue: false
 }
}, {
    tableName: "Livros",
})