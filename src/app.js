import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/config.js';
import { connectDB } from './config/db.js';

// Importación de rutas
import vistasRouter from './routes/vistas.routes.js';
import propiedadesRouter from './routes/propiedades.routes.js';
import adminRouter from './routes/admin.routes.js';

// Importación para endpoints directos de API (carga y borrado desde formularios/JS)
import { guardarNuevaPropiedad, eliminarPropiedad } from './controllers/propiedades.controller.js';
import { uploadPropiedad } from './utils/multer.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = config.general.PORT;

// Conexión a la base de datos
connectDB();

// Configuración de Handlebars con helpers
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: {
        eq: (a, b) => String(a) === String(b),
        formatPrecio: (n) => Number(n || 0).toLocaleString('es-AR')
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.use('/chartjs', express.static(path.join(__dirname, '../node_modules/chart.js/dist')));

// Rutas de vistas y administración
app.use('/', vistasRouter);
app.use('/propiedades', propiedadesRouter);
app.use('/admin', adminRouter);

// Endpoints API para propiedades
app.post('/api/propiedades', uploadPropiedad.array('imagenes', 10), guardarNuevaPropiedad);
app.delete('/api/propiedades/:id', eliminarPropiedad);

// Encendido del servidor
app.listen(port, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${port}`);
});
