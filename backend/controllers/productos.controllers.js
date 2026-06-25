import { TablaProducto } from "../models/productos.models.js";

TablaProducto.create({
    nombre: "Laptop HP",
    descripcion: "Laptop para estudiantes",
    precio: 12000,
    stock: 10,
    categoria: "Computadoras",
    imagen: "laptop.jpg"
});

export const testProducto = () => console.log("Si, se esta llamando al controlador Producto");