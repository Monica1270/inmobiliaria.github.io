import { Propiedad } from '../models/Propiedad.js';

export class PropiedadesDAO {
    async obtenerTodas(filtro = {}) {
        return await Propiedad.find(filtro).lean();
    }
    async obtenerPorIdYSumarVista(id) {
        return await Propiedad.findByIdAndUpdate(id, { $inc: { vistas: 1 } }, { new: true }).lean();
    }
    async crear(datos) {
        return await Propiedad.create(datos);
    }
}