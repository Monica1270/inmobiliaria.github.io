import { Router } from 'express';
import { renderHome, renderEstudio, renderTasaciones, renderContacto } from '../controllers/vistas.controller.js';
import { Propiedad } from '../models/Propiedad.js';

const router = Router();

router.get('/', renderHome);
router.get('/estudio', renderEstudio);
router.get('/tasaciones', renderTasaciones);
router.get('/contacto', renderContacto);

// Redirección inteligente a WhatsApp con registro de estadísticas
router.get('/whatsapp', async (req, res) => {
    try {
        const { area, id } = req.query;

        // Celulares de destino (formato internacional sin + ni espacios)
        const TELEFONOS = {
            inmobiliaria: '5491138245735', // General / Propiedades
            tasador: '5491138245735',      // Área de Tasaciones
            estudio: '5491138245735'       // Estudio Jurídico
        };

        let telefonoDestino = TELEFONOS.inmobiliaria;
        let mensaje = 'Hola Lombardi Propiedades, me comunico desde su sitio web.';

        if (area === 'propiedad' && id) {
            const prop = await Propiedad.findByIdAndUpdate(
                id,
                { $inc: { clicsWhatsapp: 1 } },
                { returnDocument: 'after' }
            ).lean();

            if (prop) {
                mensaje = `Hola Lombardi Propiedades, quisiera consultar por la propiedad en *${prop.direccion} (${prop.localidad})* en *${prop.operacion.toUpperCase()}* (${prop.moneda} ${Number(prop.precio).toLocaleString('es-AR')}) que vi en la web.`;
            }
        } else if (area === 'estudio') {
            telefonoDestino = TELEFONOS.estudio;
            mensaje = 'Hola Estudio Jurídico Lombardi & Asociados, quisiera coordinar una consulta legal.';
        } else if (area === 'tasacion') {
            telefonoDestino = TELEFONOS.tasador;
            mensaje = 'Hola, quisiera comunicarme con el área de tasaciones para solicitar una tasación.';
        }

        const urlWhatsApp = `https://wa.me{telefonoDestino}?text=${encodeURIComponent(mensaje)}`;
        return res.redirect(urlWhatsApp);
    } catch (error) {
        return res.redirect('https://wa.me');
    }
});

export default router;
