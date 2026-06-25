import { TablaDireccion } from "../models/direccion.models.js";

TablaDireccion.create({
    usuarioId: "001",
    calle: "Av. Principal",
    numero: "123",
    colonia: "Centro",
    ciudad: "Aguascalientes",
    estado: "Aguascalientes",
    cp: "20000"
});

export const testDireccion = () => console.log("Si, se esta llamando al controlador Direccion");