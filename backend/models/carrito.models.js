import { Schema, model } from 'mongoose';

const EsquemaCarrito = new Schema({
    usuarioId: String,
    productos: [
        {
            productoId: String,
            cantidad: Number
        }
    ]
});

export const TablaCarrito = model("Carrito", EsquemaCarrito);