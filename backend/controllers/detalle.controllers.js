import { TablaDetalle } from "../models/detalle.models.js";

TablaDetalle.create({
    pedidoId: "PED001",
    productoId: "P001",
    cantidad: 2,
    precio: 12000
});

export const testDetallePedido = () => console.log("Si, se esta llamando al controlador DetallePedido");