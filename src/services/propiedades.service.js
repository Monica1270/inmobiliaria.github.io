import { PropiedadesDAO } from '../dao/propiedades.dao.js';

const propiedadesDAO = new PropiedadesDAO();

export class PropiedadesService {
    async listarPublicadas(queryParams = {}) {
        const { operacion, tipo, localidad, precioMax, dormitorios } = queryParams;
        const filtro = { publicada: true };

        if (operacion) filtro.operacion = operacion.toLowerCase();
        if (tipo) filtro.tipo = tipo.toLowerCase();
        if (localidad) {
            filtro.$or = [
                { localidad: { $regex: localidad, $options: 'i' } },
                { direccion: { $regex: localidad, $options: 'i' } }
            ];
        }
        if (precioMax) filtro.precio = { $lte: Number(precioMax) };
        if (dormitorios) filtro.dormitorios = { $gte: Number(dormitorios) };

        return await propiedadesDAO.obtenerTodas(filtro);
    }

    async listarTodasAdmin() {
        return await propiedadesDAO.obtenerTodas({});
    }

    async verDetalle(id) {
        return await propiedadesDAO.obtenerPorIdYSumarVista(id);
    }

    async obtenerPorId(id) {
        return await propiedadesDAO.obtenerPorId(id);
    }

    #normalizarDatos(body, files = []) {
        const direccionArmada = body.direccion || `${body.calle || ''} ${body.altura || ''}`.trim();
        let operacionNorm = (body.operacion || 'alquiler').toLowerCase();
        if (operacionNorm === 'alquiler por temporada') operacionNorm = 'alquiler temporal';

        const datos = {
            ...body,
            tipo: (body.tipoPropiedad || body.tipo || 'casa').toLowerCase(),
            operacion: operacionNorm,
            direccion: direccionArmada,
            codigoPostal: body.cp || body.codigoPostal || '',
            dormitorios: Number(body.cantDormitorios ?? body.dormitorios ?? 0),
            banos: Number(body.cantBanos ?? body.banos ?? 0),
            toilettes: Number(body.cantToilettes ?? body.toilettes ?? 0),
            cocheras: Number(body.cantCocheras ?? body.cocheras ?? 0),
            subtipo: body.subtipoCasa || body.subtipo || '',
            descripcion: body.descripcion?.trim() || 'Consultar detalles con la inmobiliaria.'
        };

        if (files && files.length > 0) {
            const carpeta = operacionNorm === 'venta' ? 'venta' : 'alquiler';
            const rutasFotos = files.map(f => `/imagenes/${carpeta}/${f.filename}`);
            datos.imagenes = rutasFotos;
            datos.imagenPortada = rutasFotos[0];
        }

        return datos;
    }

    async crearPropiedad(body, files) {
        const datosLimpios = this.#normalizarDatos(body, files);
        return await propiedadesDAO.crear(datosLimpios);
    }

    async actualizarPropiedad(id, body, files) {
        const datosLimpios = this.#normalizarDatos(body, files);
        return await propiedadesDAO.actualizar(id, datosLimpios);
    }

    async eliminarPropiedad(id) {
        return await propiedadesDAO.eliminar(id);
    }
}
