import { TablaCarrito } from "../models/carrito.models.js";

TablaCarrito.create({
    usuarioId: "001",
    productos: [
        {
            productoId: "P001",
            cantidad: 2
        }
    ]
});

export const testCarrito = () =>
    console.log("Si, se esta llamando al controlador Carrito");