import { Schema, model } from 'mongoose';

const EsquemaProducto = new Schema({
    nombre: String,
    descripcion: String,
    precio: Number,
    stock: Number,
    categoria: String,
    imagen: String
});

export const TablaProducto = model("Producto", EsquemaProducto);