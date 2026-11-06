import express from "express";
import {engine} from "express-handlebars";
import path from "path";
import { fileURLToPath } from "url";
import servicesRouter from "./routes/services.router.js";
import bookingsRouter from "./routes/bookings.router.js";
import viewsRouter from "./routes/views.router.js";


//En ESM no existe __dirname, asi que lo armamos a mano
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());

//Archivoos estáticos: css y js que usa el navegador
app.use(express.static(path.join(__dirname, "public")));

//handlebars como motor de vistas
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

//Rutas de la API(no cambian)
app.use("/api/services", servicesRouter);
app.use("/api/bookings", bookingsRouter);

app.use("/views", viewsRouter);

export default app;