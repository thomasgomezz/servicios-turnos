import servicesRepository from "../repositories/services.repository.js";

//service -> Contiene reglas de negocio, no conoce req/res

//Crea un error con un  "type": el service dice QUE paso
function createError(message, type)
{
    const error = new Error(message);
    error.type = type;
    return error;
}

class ServicesService {
    //Devuelve los servicios. Acepta filtros opcionales {category, available}

    async getServices(filters = {})
    {
        const {category, available } = filters; 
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
    async getServicesPaginated(query = {})
    {
        const { category, available, sortBy, order } = query;

        //page y limit llegan como texto. Si no vienen o son inválidos, usamos 1 y 10
        const page = Math.max(Number(query.page) || 1, 1);
        const limit = Math.max(Number(query.limit) || 10, 1);

        //1- Armamos el filtro para MongoDB
        const filter = {};
        if (category) {
            filter.category = { $regex: `^${category}$`, $options: "i" }; //igual, sin importar mayúsculas
        }
        if (available === "true") filter.available = true;
        if (available === "false") filter.available = false;

        //2- Ordenamiento: solo por campos permitidos
        const SORT_FIELDS = ["name", "price", "duration", "category", "createdAt"];
        const sort = {};
        if (SORT_FIELDS.includes(sortBy)) {
            sort[sortBy] = order === "desc" ? -1 : 1;  //1 = ascendente, -1 = descendente
        }

        //3- Pedimos la página
        const skip = (page - 1) * limit;
        const { docs, total } = await servicesRepository.getPaginated(filter, { skip, limit, sort });

        //4- Metadatos de paginación
        const totalPages = Math.ceil(total / limit);

        return {
            services: docs,
            total,
            page,
            limit,
            totalPages,
            hasPrevPage: page > 1,
            hasNextPage: page < totalPages,
        };
    }

    async getServiceById(id)
    {
        const service = await servicesRepository.getById(id);

        if (!service) {
            throw createError("Servicio no encontrado.", "not_found");
        }
        return service;
    }

    async createService(serviceData)
    {
        //Los datos ya llegan validados y limpios por Zod
        return await servicesRepository.create(newService);
    }

    async updateService(id, updateData) 
    {
        const updated = await servicesRepository.update(id, cleanData);

        if (!updated) {
            throw createError ("Servicio no encontrado.", "not_found");
        }

        return updated;
    }

    async deleteService(id)
    {
        const deleted = await servicesRepository.delete(id);

        if (!deleted) {
            throw createError("Servicio no encontrado.", "not_found")
        }
        return deleted;
    }
}

export default new ServicesService();