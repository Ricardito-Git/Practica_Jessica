import { Tablaregistro } from "../models/registro.models.js";


Tablaregistro.create({
    nombre: "Ricardo",
    correo: "ricardo@gmail.com",
    contrasena: "123456",
    telefono: "4771234567"
});

export const testregistro = () => console.log("Controlador Registro funcionando")