import { Server, Socket } from "socket.io";
import app from "./app.js";
import config from "./config/env.config.js";
import {connectDB} from "./config/db.config.js";


await connectDB();


const httpServer =  app.listen(config.port, () => {
    console.log(`Servidor escuchando en el puerto ${config.port}`);
});

//Socket.io usa el mismo servidor que express
const io = new Server (httpServer);

//Guardamos io en la app para poder usarlo desde los controllers
app.set("io", io);

io.on("connection", (socket) => {
    console.log("Cliente conectado:", socket.id);
});