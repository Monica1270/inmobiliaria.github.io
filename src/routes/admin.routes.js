import { Router } from 'express';
import {
    renderPanelAdmin,
    renderFormularioCarga,
    renderFormularioEdicion,
    guardarNuevaPropiedad,
    actualizarPropiedad,
    renderEstadisticas
} from '../controllers/propiedades.controller.js';
import { uploadPropiedad } from '../utils/multer.js';

const router = Router();

router.get('/panel', renderPanelAdmin);
router.get('/estadisticas', renderEstadisticas);
router.get('/propiedades/nueva', renderFormularioCarga);
router.post('/propiedades/nueva', uploadPropiedad.array('imagenes', 10), guardarNuevaPropiedad);
router.get('/propiedades/editar/:id', renderFormularioEdicion);
router.post('/propiedades/editar/:id', uploadPropiedad.array('imagenes', 10), actualizarPropiedad);

export default router;
