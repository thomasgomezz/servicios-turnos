import servicesService from "../services/services.service.js";

//-----------------------------------------------
//Controller de vistas -> igual que los de la API, pero en vez de
//res.json() usa res.render() para devolver una página HTML
//---------------------------------------------

//Va a apedir los datos al service y armar las paginas

//GET /views/services
export const renderServices = async (req, res) => {
    try
    {
        const services = await servicesService.getServices();
        res.render("services", {title: "Servicios", services})
    }catch(error)
    {
        res.status(500).send("Error al cargar los servicios.");
    }
};

//GET /views/services
export const renderAvailability = async (req, res) => {
    try
    {
        const availableServices = await servicesService.getServices({available: "true"});
        const unavailableServices = await servicesService.getServices({available: "false"});
        res.render("availability", {
            title: "Disponibilidad",
            availableServices,
            unavailableServices,
        });
    }catch(error)
    {
        res.status(500).send("Error al cargar la disponibilidad.");
    }
};
