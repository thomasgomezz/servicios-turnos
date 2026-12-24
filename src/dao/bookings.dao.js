import mongoose from "mongoose";
import {bookingModel} from "../models/booking.model.js";
//----------------------------------------------------------
//DAO -> habla directo con MongoDB a través del modelo
//----------------------------------------------------------

class BookingsDAO {
    //---Metodos publicos---
    //Guarda una reserva nueva. El id se genera
    
    async create(data)
    {
        return await bookingModel.create(data);
    }

    //Devuelve la reserva o null si no existe
    async getById(id)
    {
        if (!mongoose.isValidObjectId(id)) return null;   //id con formato invalido = no existe (404)
        return await bookingModel.findById(id);
    }

    //Actualiza una reserva.Devuelve la actualizada o null si no existe
    async update(id, data)
    {
         if (!mongoose.isValidObjectId(id)) return null;
        return await bookingModel.findByIdAndUpdate(id, data, { new: true });
    }

        //Devuelve la reserva con los datos completos de cada servicio (solo para consultar)
    async getByIdWithServices(id)
    {
        if (!mongoose.isValidObjectId(id)) return null;
        return await bookingModel.findById(id).populate("services.service");
    }
}

export default new BookingsDAO();