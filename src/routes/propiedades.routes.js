import { Router } from 'express';
import { renderCatalogo, renderDetalle, renderFormularioCarga, guardarNuevaPropiedad } from '../controllers/propiedades.controller.js';

const router = Router();

router.get('/', renderCatalogo);
router.get('/nueva', renderFormularioCarga);
router.post('/nueva', guardarNuevaPropiedad);
router.get('/:id', renderDetalle); // Importante: /:id siempre va al final para no chocar con /nueva

export default router;