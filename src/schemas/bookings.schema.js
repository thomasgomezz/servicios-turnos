import { z } from "zod";

//Un ObjectId de Mongo tiene 24 caracteres hexadecimales
const objectId = (campo) =>
    z.string().regex(/^[0-9a-fA-F]{24}$/, `El ${campo} no tiene un formato válido.`);

//Crear reserva -> se valida el body
export const createBookingSchema = z.object({
    clientName: z.string().trim().min(1, "El clientName es obligatorio."),
    clientEmail: z.string().trim().email("El clientEmail no es válido."),
    date: z.string().trim().min(1, "La date es obligatoria."),
    time: z.string().trim().min(1, "El time es obligatorio."),
    status: z.string().trim().optional(),  //si no viene, el service pone "pending"
});

//Agregar servicio a reserva -> se validan los params de la URL
export const addServiceToBookingSchema = z.object({
    bid: objectId("id de la reserva"),
    sid: objectId("id del servicio"),
});