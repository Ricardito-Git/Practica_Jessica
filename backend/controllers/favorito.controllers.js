import { TablaFavorito } from "../models/favorito.models.js";

TablaFavorito.create({
    usuarioId: "001",
    productoId: "P001"
});

export const testFavorito = () => console.log("Si, se esta llamando al controlador Favorito");