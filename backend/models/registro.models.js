import { Schema, model } from 'mongoose';


const EsquemaRegistro = new Schema({
    nombre: String,
    correo: String,
    contrasena:  String,
    telefono: String
});

export const Tablaregistro = new model("Tabla Registro", EsquemaRegistro)