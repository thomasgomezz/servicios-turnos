import { Router } from "express";
import { renderAvailability, renderServices } from "../controllers/views.controller.js";

//Va a definir las direcciones /views/services y views/availability

const router = Router();

router.get("/services", renderServices);
router.get("/availability", renderAvailability);

export default router;

//Solo une la direccion con el controller.