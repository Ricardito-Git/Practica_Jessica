import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import { testregistro } from "./backend/controllers/registro.controllers.js";
import { testProducto } from "./backend/controllers/productos.controllers.js";
import { testFavorito } from "./backend/controllers/favorito.controllers.js";
import { testCarrito } from "./backend/controllers/carrito.controllers.js";
import { testDireccion } from "./backend/controllers/direccion.controllers.js";
import { testPedido } from "./backend/controllers/pedido.controllers.js";
import { testDetallePedido } from "./backend/controllers/detalle.controllers.js";

dotenv.config();

mongoose.connect(process.env.url_db)

.then(() => console.log("Funciono la base de datos"))
.catch((error) => console.log("No funciona la base de datos"));

const app = express();

app.use(cors());

app.listen(4000, () =>
    console.log("Funciona correctamente el servidor")
);

testregistro();
testProducto();
testFavorito();
testCarrito();
testDireccion();
testPedido();
testDetallePedido();