import { Schema, model } from 'mongoose';

const EsquemaFavorito = new Schema({
    usuarioId: String,
    productoId: String
});

export const TablaFavorito = model("Favorito", EsquemaFavorito);