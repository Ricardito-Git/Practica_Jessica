import { TablaPedido } from "../models/pedido.models.js";

TablaPedido.create({
    usuarioId: "001",
    total: 24000,
    estado: "Pendiente",
    fecha: new Date()
});

export const testPedido = () => console.log("Si, se esta llamando al controlador Pedido");