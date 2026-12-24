import { z } from "zod";

//Esquema -> describe cómo tienen que venir los datos de un servicio

//Para crear: todos los campos son obligatorios
export const createServiceSchema = z.object({
    name: z.string().trim().min(1, "El nombre es obligatorio."),
    description: z.string().trim().min(1, "La descripción es obligatoria."),
    duration: z.number().int("La duración mínima es de 15 minutos.").min("La duracion debe ser mayor que cero."),
    price: z.number().min(0, "El precio no puede ser negativo."),
    category: z.string().trim().min(1, "La categoría es obligatoria."),
    available: z.boolean(),
});

//Para actualizar: mismos campos, pero todos opcionales
export const updateServiceSchema = createServiceSchema.partial();