import { PropiedadesService } from '../services/propiedades.service.js';
import { catalogosPropiedades } from '../utils/catalogosPropiedades.js';

const propiedadesService = new PropiedadesService();

// --- FUNCIÓN AUXILIAR: ANTIGÜEDAD DE PUBLICACIÓN ---
function calcularAntiguedadPublicacion(fechaCreacion) {
    const fecha = fechaCreacion ? new Date(fechaCreacion) : new Date();
    const fechaPublicacion = fecha.toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    const diasPublicada = Math.max(0, Math.floor((Date.now() - fecha.getTime()) / (1000 * 60 * 60 * 24)));

    let badgeAntiguedad = 'bg-success-subtle text-success border';
    if (diasPublicada > 90) {
        badgeAntiguedad = 'bg-danger-subtle text-danger border';
    } else if (diasPublicada > 30) {
        badgeAntiguedad = 'bg-warning-subtle text-dark border';
    }

    return { fechaPublicacion, diasPublicada, badgeAntiguedad };
}

// --- VISTAS PÚBLICAS ---
export const renderCatalogo = async (req, res) => {
    try {
        const { operacion, tipo, localidad, precioMax, dormitorios } = req.query;
        const propiedades = await propiedadesService.listarPublicadas(req.query);
        const tituloPagina = operacion === 'venta' ? 'Propiedades en Venta' : operacion === 'alquiler' ? 'Propiedades en Alquiler' : 'Todas las Propiedades';

        res.render('propiedades', {
            tituloPagina,
            esAlquiler: operacion === 'alquiler',
            propiedades,
            filtros: req.query,
            hayFiltros: Boolean(operacion || tipo || localidad || precioMax || dormitorios)
        });
    } catch (error) {
        res.status(500).send('Error al cargar el catálogo');
    }
};

export const renderDetalle = async (req, res) => {
    try {
        const propiedad = await propiedadesService.verDetalle(req.params.id);
        if (!propiedad) return res.status(404).send('Propiedad no encontrada');
        res.render('propiedadDetalle', { propiedad });
    } catch (error) {
        res.status(500).send('Error al cargar la propiedad');
    }
};

// --- VISTAS DE ADMINISTRACIÓN ---
export const renderPanelAdmin = async (req, res) => {
    try {
        const lista = await propiedadesService.listarTodasAdmin();
        const alquileres = lista.filter(p => p.operacion === 'alquiler').length;
        const ventas = lista.filter(p => p.operacion === 'venta').length;

        const propiedades = lista.map(p => ({
            ...p,
            ...calcularAntiguedadPublicacion(p.createdAt)
        }));

        const usuario = req.session?.usuario || { nombre: 'Mónica Lombardi', rol: 'admin', esAdmin: true };

        res.render('admin/panelAdmin', {
            usuario,
            propiedades,
            resumen: {
                total: propiedades.length,
                alquileres,
                ventas,
                pendientes: 0
            }
        });
    } catch (error) {
        res.status(500).send('Error al cargar el panel de administración');
    }
};

export const renderFormularioCarga = (_req, res) => {
    res.render('admin/cargarPropiedad', { catalogos: catalogosPropiedades });
};

export const renderFormularioEdicion = async (req, res) => {
    try {
        const propiedad = await propiedadesService.obtenerPorId(req.params.id);
        if (!propiedad) return res.status(404).send('Propiedad no encontrada');

        // Separar dirección en calle y altura para precargar el formulario
        const partes = (propiedad.direccion || '').trim().split(' ');
        const ultima = partes[partes.length - 1];
        if (partes.length > 1 && /^\d+/.test(ultima)) {
            propiedad.altura = partes.pop();
            propiedad.calle = partes.join(' ');
        } else {
            propiedad.calle = propiedad.direccion;
        }

        res.render('admin/cargarPropiedad', {
            catalogos: catalogosPropiedades,
            propiedad,
            esEdicion: true
        });
    } catch (error) {
        res.status(500).send('Error al cargar la propiedad para editar');
    }
};

// --- ACCIONES (CREAR, EDITAR, ELIMINAR) ---
export const guardarNuevaPropiedad = async (req, res) => {
    try {
        await propiedadesService.crearPropiedad(req.body, req.files);
        if (req.body.accion === 'continuar') {
            return res.redirect('/admin/propiedades/nueva');
        }
        res.redirect('/admin/panel');
    } catch (error) {
        res.status(400).render('admin/cargarPropiedad', {
            catalogos: catalogosPropiedades,
            error: error.message
        });
    }
};

export const actualizarPropiedad = async (req, res) => {
    try {
        await propiedadesService.actualizarPropiedad(req.params.id, req.body, req.files);
        res.redirect('/admin/panel');
    } catch (error) {
        res.status(400).send('Error al actualizar: ' + error.message);
    }
};

export const eliminarPropiedad = async (req, res) => {
    try {
        await propiedadesService.eliminarPropiedad(req.params.id);
        res.status(200).json({ ok: true });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

// --- ESTADÍSTICAS Y RENDIMIENTO ---
export const renderEstadisticas = async (_req, res) => {
    try {
        const lista = await propiedadesService.listarTodasAdmin();
        let totalVistas = 0;

        const propiedades = lista.map(p => {
            const vistas = Number(p.vistas || 0);
            const consultasCount = 0;
            const whatsappCount = 0;
            const visitasCount = 0;
            totalVistas += vistas;

            const antiguedad = calcularAntiguedadPublicacion(p.createdAt);
            const tasaInteres = vistas > 0 ? Math.round(((consultasCount + whatsappCount) / vistas) * 100) : 0;

            let etiquetaInteres = '🟢 Estable';
            let badgeInteres = 'bg-success-subtle text-success border';
            if (tasaInteres >= 15) {
                etiquetaInteres = '🔥 Alta';
                badgeInteres = 'bg-danger-subtle text-danger border';
            } else if (tasaInteres >= 8) {
                etiquetaInteres = '🟡 Media';
                badgeInteres = 'bg-warning-subtle text-dark border';
            }

            return {
                ...p,
                ...antiguedad,
                vistas,
                consultasCount,
                whatsappCount,
                visitasCount,
                tasaInteres,
                etiquetaInteres,
                badgeInteres
            };
        });

        res.render('admin/estadisticas', {
            propiedades,
            totales: { vistas: totalVistas, consultas: 0, whatsapp: 0, visitas: 0 }
        });
    } catch (error) {
        res.status(500).send('Error al cargar las estadísticas');
    }
};
