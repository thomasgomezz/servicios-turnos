import {Router} from "express";
import {
    createBooking, 
    getBookingById,
    addServiceToBooking,
} from "../controllers/bookings.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createBookingSchema, addServiceToBookingSchema } from "../schemas/bookings.schema.js";

const router = Router();

//POST /api/bookings -> crear una reserva (valida el body)
router.post("/", validate(createBookingSchema), createBooking);

//GET /api/bookings/:bid -> una reserva por id
router.get("/:bid", getBookingById);

//POST /api/bookings/:bid/services/:sid -> agregar un servicio a la reserva (valida los params)
router.post("/:bid/services/:sid", validate(addServiceToBookingSchema, "params"), addServiceToBooking);

export default router;