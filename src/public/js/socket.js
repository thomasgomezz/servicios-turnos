//El codigo q corre en el navegador para recibir los avisos en tiempo real.

//Conectar esta pagina con el servidor Socket.io -> desde ese momento la pagina "escucha"
const socket = io();

//buscamos los elemenots de la pagina
//Si no estamos en esa vista, queda en  null
const servicesBody = document.getElementById("services-body");
const availableList = document.getElementById("available-list");
const unavailableList = document.getElementById("unavailable-list");

//Arma las celdas de una fila de la tabla de servicios
function serviceRowContent (service)
{
    return `
        <td>${service.name}</td>
        <td>${service.description}</td>
        <td>${service.duration}</td>
        <td>$${service.price}</td>
        <td>${service.category}</td>
        <td>${service.available ? "Sí" : "No"}</td>
    `;
}

//Agrega un servicio a la lista que corressponda (vista de deisponibilidad)

function addToAvailability (service)
{
    const item = document.createElement("li");
    item.dataset.id = service._id;
    item.textContent = `${service.name} - ${service.duration} min - $${service.price}`;

    if (service.available) {
        availableList.appendChild(item);
    }else
    {
        unavailableList.appendChild(item);
    }
}

//Saca de la pantalla todo lo que tenga ese id 
function removeService(id)
{
    document.querySelectorAll(`[data-id="${id}"]`).forEach((el) => el.remove());
}

//---Se creó un servicio---
socket.on("serviceCreated", (service) => {
    if (servicesBody) {
        const row = document.createElement("tr");
        row.dataset.id = service._id;
        row.innerHTML = serviceRowContent(service);
        servicesBody.appendChild(row);
    }
    
    if (availableList && unavailableList) {
        addToAvailability(service);
    }
});

//---Se modificó un servicio ---
socket.on("serviceUpdated", (service) => {
    if (servicesBody) {
        const row = servicesBody.querySelector(`[data-id="${service._id}"]`);
        if (row) {
            row.innerHTML = serviceRowContent(service);
        }
    }

    if (availableList && unavailableList) {
        removeService(service._id);
        addToAvailability(service);
    }
});

//---Se eliminó un servicio---
socket.on("serviceDeleted", (id) => {
    removeService(id);
});