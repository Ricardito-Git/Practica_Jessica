import { Schema, model } from 'mongoose';

const EsquemaDireccion = new Schema({
    usuarioId: String,
    calle: String,
    numero: String,
    colonia: String,
    ciudad: String,
    estado: String,
    cp: String
});

export const TablaDireccion = model("Direccion", EsquemaDireccion);