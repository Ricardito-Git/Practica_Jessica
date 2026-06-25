import { Schema, model } from 'mongoose';

const EsquemaDetalle = new Schema({
    pedidoId: String,
    productoId: String,
    cantidad: Number,
    precio: Number
});

export const TablaDetalle = model("DetallePedido", EsquemaDetalle);