import { Schema, model } from 'mongoose';

const EsquemaPedido = new Schema({
    usuarioId: String,
    total: Number,
    estado: String,
    fecha: Date
});

export const TablaPedido = model("Pedido", EsquemaPedido);