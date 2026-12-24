import servicesRepository from "../repositories/services.repository.js";

//service -> Contiene reglas de negocio, no conoce req/res

//Crea un error con un  "type": el service dice QUE paso
function createError(message, type) {
    const error = new Error(message);
    error.type = type;
    return error;
}

class ServicesService {
    //Devuelve los servicios. Acepta filtros opcionales {category, available}

    async getServices(filters = {}) {
        const { category, available } = filters;
        let services = await servicesRepository.getAll();

        if (category) {
            services = services.filter(
                (s) => s.category.toLowerCase() === category.toLowerCase()
            );
        }

        //en la URL todo llega como texto
        if (available !== undefined) {
            services = services.filter((s) => String(s.available) === available);
        }
        return services;
    }

    //Devuelve servicios con filtros, paginación y ordenamiento
    //Devuelve servicios con filtros, paginación y ordenamiento
    async getServicesPaginated(query = {}) {
        const { category, available } = query;

        //Valores por defecto: page 1 y limit 10 (máximo 100)
        const page = Math.max(Number(query.page) || 1, 1);
        const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);

        //1- Armamos el filtro para MongoDB
        const filter = {};
        if (category) {
            //Escapamos los símbolos especiales, por ejemplo un paréntesis
            const safeCategory = category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.category = { $regex: `^${safeCategory}$`, $options: "i" };
        }
        if (available === "true") filter.available = true;
        if (available === "false") filter.available = false;

        //2- Ordenamiento: por defecto, precio ascendente
        const sortBy = query.sortBy === "duration" ? "duration" : "price";
        const order = query.order === "desc" ? -1 : 1;
        const sort = { [sortBy]: order, _id: 1 };  //_id desempata si hay valores iguales

        //3- Pedimos la página
        const skip = (page - 1) * limit;
        const { docs, total } = await servicesRepository.getPaginated(filter, { skip, limit, sort });

        //4- Respuesta con los metadatos
        const totalPages = Math.ceil(total / limit);

        return {
            status: "success",
            payload: docs,
            total,
            page,
            limit,
            totalPages,
            hasPrevPage: page > 1,
            hasNextPage: page < totalPages,
        };
    }

    async getServiceById(id) {
        const service = await servicesRepository.getById(id);

        if (!service) {
            throw createError("Servicio no encontrado.", "not_found");
        }
        return service;
    }

    async createService(serviceData) {
        //Los datos ya llegan validados y limpios por Zod
        return await servicesRepository.create(serviceData);
    }

    async updateService(id, updateData) {
        const updated = await servicesRepository.update(id, updateData);

        if (!updated) {
            throw createError("Servicio no encontrado.", "not_found");
        }

        return updated;
    }

    async deleteService(id) {
        const deleted = await servicesRepository.delete(id);

        if (!deleted) {
            throw createError("Servicio no encontrado.", "not_found")
        }
        return deleted;
    }
}

export default new ServicesService();