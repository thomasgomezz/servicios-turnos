import {Router} from "express";
import {
    getServices, 
    getServiceById,
    createService,
    updateService,
    deleteService,
} from "../controllers/services.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createServiceSchema, updateServiceSchema, serviceIdSchema, getServicesQuerySchema } from "../schemas/services.schema.js";


const router = Router();        // = router = express.Router();

//Get/api/services
router.get("/", validate(getServicesQuerySchema, "query"), getServices);

//Buscar un servicio por id
router.get("/:sid", getServiceById);

//POST -> crear un servicio (primero valida con Zod)
router.post("/", validate(createServiceSchema), createService);

//Delete
router.delete("/:sid", deleteService);

//PUT -> actualizar un servicio (primero valida con Zod)
router.put("/:sid", validate(serviceIdSchema, "params"), validate(updateServiceSchema), updateService);
    
export default router;