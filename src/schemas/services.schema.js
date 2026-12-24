import { z } from "zod";

//Esquema -> describe cómo tienen que venir los datos de un servicio

//Para crear: todos los campos son obligatorios
export const createServiceSchema = z.object({
    name: z.string().trim().min(1, "El nombre es obligatorio."),
    description: z.string().trim().min(1, "La descripción es obligatoria."),
    duration: z.number().int("La duración debe ser un número entero.").min(1, "La duración debe ser mayor que cero."),
    price: z.number().min(0, "El precio no puede ser negativo."),
    category: z.string().trim().min(1, "La categoría es obligatoria."),
    available: z.boolean(),
});

//Para actualizar: campos opcionales, sin campos extra (como el id) y al menos uno
export const updateServiceSchema = createServiceSchema
    .partial()
    .strict()
    .refine((data) => Object.keys(data).length > 0, "Hay que enviar al menos un campo para actualizar.");

//El :sid de la URL tiene que tener formato de ObjectId
export const serviceIdSchema = z.object({
    sid: z.string().regex(/^[0-9a-fA-F]{24}$/, "El id del servicio no tiene un formato válido."),
});

//Filtros, paginación y ordenamiento de GET /api/services (todos opcionales)
export const getServicesQuerySchema = z.object({
    category: z.string().optional(),
    available: z.enum(["true", "false"], "available debe ser true o false.").optional(),
    page: z.coerce.number("page debe ser un número.").int("page debe ser entero.").min(1, "page debe ser 1 o mayor.").optional(),
    limit: z.coerce.number("limit debe ser un número.").int("limit debe ser entero.").min(1, "limit debe ser 1 o mayor.").optional(),
    sortBy: z.enum(["price", "duration"], "sortBy debe ser price o duration.").optional(),
    order: z.enum(["asc", "desc"], "order debe ser asc o desc.").optional(),
});