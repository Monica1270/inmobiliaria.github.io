import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
    destination: (req, _file, cb) => {
        const op = (req.body.operacion || '').toLowerCase();
        const carpeta = op === 'venta' ? 'venta' : 'alquiler';
        cb(null, path.join(__dirname, `../../public/imagenes/${carpeta}`));
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, `prop-${uniqueSuffix}${ext}`);
    }
});

export const uploadPropiedad = multer({
    storage,
    limits: { fileSize: 20 * 1024 * 1024 }
});
