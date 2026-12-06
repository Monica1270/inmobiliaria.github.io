import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/config.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = config.general.PORT;

// Configuración de Handlebars con helpers
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: {
        eq: (a, b) => String(a) === String(b)
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Datos de prueba
const propiedadesEjemplo = [
    {
        _id: '1',
        operacion: 'venta',
        tipo: 'casa',
        moneda: 'USD',
        precio: '145.000',
        titulo: 'Chalet 4 ambientes con parque y quincho',
        direccion: 'Av. Constitución 1250',
        localidad: 'Tortuguitas',
        superficieTotal: 450,
        supCubierta: 180,
        ambientes: 4,
        dormitorios: 3,
        banos: 2,
        cocheras: 2,
        estadoPropiedad: 'Excelente',
        antiguedad: 12,
        disposicion: 'Frente',
        orientacion: 'Norte',
        descripcion: 'Hermoso chalet sobre lote arbolado en excelente zona residencial de Tortuguitas. Cuenta con amplio living comedor, cocina equipada, 3 dormitorios, quincho con parrilla y pileta.',
        servicios: ['Agua corriente', 'Gas natural', 'Electricidad', 'Internet', 'Pavimento'],
        propietarioNombre: 'Carlos Gómez',
        inquilinoNombre: 'Disponible',
        vistas: 0
    },
    {
        _id: '2',
        operacion: 'alquiler',
        tipo: 'local',
        moneda: 'ARS',
        precio: '650.000',
        expensas: '45.000',
        titulo: 'Local comercial a la calle en zona céntrica',
        direccion: 'Ruta 26 al 800',
        localidad: 'Del Viso',
        superficieTotal: 85,
        supCubierta: 85,
        banos: 1,
        estadoPropiedad: 'Muy bueno',
        descripcion: 'Excelente local comercial con vidriera al frente, salón principal amplio, depósito trasero y baño. Ideal rubro indumentaria, estética u oficinas.',
        servicios: ['ABL', 'Electricidad', 'Agua corriente', 'Internet'],
        propietarioNombre: 'Elena Martínez',
        inquilinoNombre: 'Juan Pérez',
        vistas: 0
    },
    {
        _id: '3',
        operacion: 'alquiler',
        tipo: 'cochera',
        moneda: 'ARS',
        precio: '60.000',
        titulo: 'Cochera cubierta con portón automático',
        direccion: 'Calle Independencia 420',
        localidad: 'Pilar',
        superficieTotal: 15,
        cocheras: 1,
        estadoPropiedad: 'Excelente',
        descripcion: 'Cochera fija cubierta en subsuelo con acceso mediante control remoto y seguridad las 24 horas.',
        servicios: ['Electricidad', 'Vigilancia'],
        propietarioNombre: 'Roberto Díaz',
        inquilinoNombre: 'Laura Silva',
        vistas: 0
    }
];

// ==========================================
// RUTAS PÚBLICAS DEL NAVBAR
// ==========================================

// 1. Inicio (Home)
app.get('/', (_req, res) => {
    res.render('home', {
        usuario: { nombre: 'Mónica Lombardi', rol: 'admin', esGestion: true, esAdmin: true },
        propiedades: propiedadesEjemplo
    });
});

// 2. Catálogo Ventas y Alquileres con Filtros
app.get('/propiedades', (req, res) => {
    const { operacion, tipo, localidad, precioMax, dormitorios } = req.query;
    let filtradas = propiedadesEjemplo;

    if (operacion) {
        filtradas = filtradas.filter(p => p.operacion.toLowerCase() === operacion.toLowerCase());
    }
    if (tipo) {
        filtradas = filtradas.filter(p => p.tipo.toLowerCase() === tipo.toLowerCase());
    }
    if (localidad) {
        const busq = localidad.toLowerCase();
        filtradas = filtradas.filter(p =>
            p.localidad.toLowerCase().includes(busq) ||
            p.direccion.toLowerCase().includes(busq)
        );
    }
    if (precioMax) {
        const max = Number(precioMax);
        filtradas = filtradas.filter(p => Number(String(p.precio).replace(/\./g, '')) <= max);
    }
    if (dormitorios) {
        const minDorm = Number(dormitorios);
        filtradas = filtradas.filter(p => (p.dormitorios || 0) >= minDorm);
    }

    const tituloPagina = operacion === 'venta'
        ? 'Propiedades en Venta'
        : operacion === 'alquiler'
            ? 'Propiedades en Alquiler'
            : 'Todas las Propiedades';

    res.render('propiedades', {
        tituloPagina,
        esAlquiler: operacion === 'alquiler',
        propiedades: filtradas,
        filtros: req.query,
        hayFiltros: Boolean(operacion || tipo || localidad || precioMax || dormitorios)
    });
});

// 3. Ficha Técnica Detallada (suma +1 vista)
app.get('/propiedades/:id', (req, res) => {
    const propiedad = propiedadesEjemplo.find(p => p._id === req.params.id) || propiedadesEjemplo[0];
    propiedad.vistas = (propiedad.vistas || 0) + 1;
    res.render('propiedadDetalle', { propiedad });
});

// 4. Estudio Jurídico
app.get('/estudio', (_req, res) => {
    res.render('estudio');
});

// 5. Tasaciones
app.get('/tasaciones', (_req, res) => {
    res.render('tasaciones');
});

// 6. Contacto
app.get('/contacto', (_req, res) => {
    res.render('contacto');
});

// ==========================================
// RUTAS DE ACCESO (LOGIN Y REGISTRO)
// ==========================================
app.get('/login', (_req, res) => {
    res.render('auth/login');
});

app.get('/registro', (_req, res) => {
    res.render('auth/registro', {
        usuario: { nombre: 'Mónica Lombardi', rol: 'admin', esGestion: true, esAdmin: true },
        propiedades: propiedadesEjemplo
    });
});

// ==========================================
// RUTAS DE PANELES POR ROL (VISTA PREVIA)
// ==========================================
app.get('/portal', (_req, res) => {
    res.render('admin/panelAdmin', {
        usuario: { nombre: 'Mónica Lombardi', rol: 'admin', esGestion: true, esAdmin: true },
        propiedades: propiedadesEjemplo
    });
});

app.get('/admin/propiedades/nueva', (_req, res) => {
    res.render('admin/cargarPropiedades', {
        usuario: { nombre: 'Mónica Lombardi', rol: 'admin', esGestion: true, esAdmin: true },
        listaAmbientesLocal: ['Altillo', 'Archivo', 'Azotea', 'Baño', 'Bar', 'Baulera', 'Cochera', 'Cocina', 'Dependencia de servicio', 'Depósito', 'Entrepiso', 'Galpón', 'Garage', 'Jardín', 'Oficina', 'Patio', 'Sala', 'Sótano', 'Terraza', 'Vestuario'],
        listaServiciosLocal: ['ABL', 'Agua corriente', 'Bar', 'Conmutador', 'Electricidad', 'Gas natural', 'Internet', 'Teléfono', 'Video cable'],
        listaAmbientesDepto: ['Altillo', 'Antesala', 'Baño', 'Bar', 'Baulera', 'Biblioteca', 'Circulación', 'Cochera', 'Cocina comedor', 'Cocina kitchinette', 'Cuarto de planchar', 'Dependencia', 'Dependencia de servicio', 'Dormitorio', 'Entrepiso', 'Estudio', 'Family room', 'Lavadero', 'Living comedor', 'Playroom', 'Recepción', 'Sótano', 'Suite', 'Vestidor'],
        listaServiciosDepto: ['ABL', 'Agua corriente', 'Calefacción', 'Electricidad', 'Gas envasado', 'Gas natural', 'Internet', 'Refrigeración', 'Rentas', 'Seguridad', 'Teléfono', 'Video Cable', 'Vigilancia'],
        listaInstalacionesDepto: ['Agua caliente', 'Agua caliente central', 'Aire acondicionado central', 'Aire acondicionado individual', 'Amoblado', 'Ascensor', 'Ascensores principales', 'Ascensores de servicio', 'Caldera', 'Desayunador', 'Espacio para vehículo', 'Extractor de aire', 'Gimnasio', 'Grupo electrógeno', 'Juegos para chicos', 'Laundry', 'Pileta', 'Salón de fiestas', 'Sauna', 'Termotanque']
    });
});

app.get('/preview/inquilino', (_req, res) => {
    res.render('portal/panelInquilino', {
        usuario: { nombre: 'Juan Pérez', rol: 'inquilino' },
        propiedad: propiedadesEjemplo[1],
        transferencias: [
            { concepto: 'Alquiler Octubre 2026', monto: '650.000', estado: 'Verificado' }
        ],
        fallas: [
            { titulo: 'Filtración en bajo mesada', estado: 'En revisión' }
        ]
    });
});

app.get('/preview/propietario', (_req, res) => {
    res.render('portal/panelPropietario', {
        usuario: { nombre: 'Carlos Gómez', rol: 'propietario' },
        misPropiedades: [propiedadesEjemplo[0]],
        comprobantes: [
            { fecha: '10/11/2026', propiedadDireccion: 'Av. Constitución 1250', descripcion: 'Liquidación Alquiler Noviembre', origen: 'Inmobiliaria', urlArchivo: '#' }
        ]
    });
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
