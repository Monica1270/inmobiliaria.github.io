import mongoose from 'mongoose';

const propiedadSchema = new mongoose.Schema({
    // =========================================================================
    // 1. CLASIFICACIÓN Y ESTADO (Común a los 8 tipos)
    // =========================================================================
    operacion: {
        type: String,
        required: [true, 'El tipo de operación es obligatorio'],
        enum: ['venta', 'alquiler', 'alquiler temporal', 'tiempo compartido'],
        lowercase: true,
        trim: true
    },
    tipo: {
        type: String,
        required: [true, 'El tipo de propiedad es obligatorio'],
        enum: ['departamento', 'ph', 'casa', 'cochera', 'local', 'terreno', 'oficina', 'galpon'],
        lowercase: true,
        trim: true
    },
    subtipo: { type: String, trim: true }, // Semipiso, Duplex, Chalet, Casa quinta, Loteo, etc.
    publicada: { type: Boolean, default: true },
    destacada: { type: Boolean, default: false },
    disponibilidad: { type: String, trim: true },
    propiedadOcupada: { type: Boolean, default: false },

    // =========================================================================
    // 2. VALORES ECONÓMICOS (Común a los 8 tipos)
    // =========================================================================
    moneda: { type: String, enum: ['USD', 'ARS'], uppercase: true, default: 'USD' },
    precio: { type: Number, required: [true, 'El precio es obligatorio'], min: 0 },
    tipoExpensas: {
        type: String,
        enum: ['No incluidas', 'Incluidas', 'A convenir', 'No paga', ''],
        default: 'No incluidas'
    },
    expensas: { type: Number, default: 0, min: 0 },

    // =========================================================================
    // 3. UBICACIÓN (Nombres compatibles con tus vistas Handlebars)
    // =========================================================================
    titulo: { type: String, required: true, trim: true, maxlength: 140 },
    localidad: { type: String, required: true, trim: true }, // Martínez, Tortuguitas, Del Viso, Pilar...
    direccion: { type: String, required: true, trim: true }, // Calle y altura (ej: Av. Constitución 1250)
    piso: { type: String, trim: true },
    depto: { type: String, trim: true },
    codigoPostal: { type: String, trim: true },

    // =========================================================================
    // 4. SUPERFICIES Y DIMENSIONES (Compatibles + unificadas de Argenprop)
    // =========================================================================
    superficieTotal: { type: Number, default: 0 },
    supCubierta: { type: Number, default: 0 },
    supDescubierta: { type: Number, default: 0 },
    supTerreno: { type: Number, default: 0 },
    supConstruible: { type: Number, default: 0 },
    supPlanta: { type: Number, default: 0 },
    supOficina: { type: Number, default: 0 },
    supDeposito: { type: Number, default: 0 },
    supPlaya: { type: Number, default: 0 },
    longFrente: { type: Number, default: 0 },
    longFondo: { type: Number, default: 0 },

    // Medidas detalladas por ambiente (Texto libre ej: "3.50 x 4.00")
    medidas: {
        dormitorios: { type: String, trim: true },
        living: { type: String, trim: true },
        comedor: { type: String, trim: true },
        comedorDiario: { type: String, trim: true },
        cocina: { type: String, trim: true },
        escritorio: { type: String, trim: true },
        playroom: { type: String, trim: true },
        lavadero: { type: String, trim: true },
        depServicio: { type: String, trim: true },
        palier: { type: String, trim: true },
        hallEntrada: { type: String, trim: true },
        balcon: { type: String, trim: true },
        patio: { type: String, trim: true },
        terraza: { type: String, trim: true },
        jardin: { type: String, trim: true },
        jardinFrente: { type: String, trim: true },
        jardinFondo: { type: String, trim: true },
        fondoLibre: { type: String, trim: true },
        pileta: { type: String, trim: true },
        quincho: { type: String, trim: true },
        planta: { type: String, trim: true },
        terreno: { type: String, trim: true },
        retiroFrente: { type: String, trim: true },
        entrepiso: { type: String, trim: true },
        sotano: { type: String, trim: true },
        supEntrepiso: { type: String, trim: true },
        supSubsuelo: { type: String, trim: true },
        alturaVidriera: { type: String, trim: true },
        despachos: { type: String, trim: true },
        salaReunion: { type: String, trim: true },
        salaTrabajo: { type: String, trim: true },
        office: { type: String, trim: true },
        archivo: { type: String, trim: true },
        alturaLibre: { type: String, trim: true }
    },

    // =========================================================================
    // 5. CARACTERÍSTICAS GENERALES (Comunes a las 8 fichas)
    // =========================================================================
    ambientes: { type: Number, default: 0 },
    dormitorios: { type: Number, default: 0 },
    banos: { type: Number, default: 0 },
    toilettes: { type: Number, default: 0 },
    cocheras: { type: Number, default: 0 },
    cantPlantas: { type: Number, default: 1 },

    estadoPropiedad: {
        type: String,
        enum: ['Excelente', 'Muy bueno', 'Bueno', 'Regular', 'A refaccionar', ''],
        default: ''
    },
    antiguedad: { type: Number, default: 0 },
    aEstrenar: { type: Boolean, default: false },

    disposicion: { type: String, enum: ['Frente', 'Contrafrente', 'Lateral', 'Interno', ''], default: '' },
    orientacion: { type: String, enum: ['Norte', 'Noreste', 'Noroeste', 'Sur', 'Sudeste', 'Sudoeste', 'Este', 'Oeste', ''], default: '' },
    tipoPiso: [{ type: String }],
    tipoTecho: [{ type: String }],
    tipoBalcon: { type: String, trim: true },
    tipoVista: { type: String, trim: true },
    tipoCosta: { type: String, trim: true },
    tipoPendiente: { type: String, trim: true },

    aptoProfesional: { type: Boolean, default: false },
    dependencia: { type: Boolean, default: false },
    cocheraOptativa: { type: Boolean, default: false },

    // =========================================================================
    // 6. CHECKBOXES UNIFICADOS (De las 8 fichas de Argenprop)
    // =========================================================================
    ambientesDetalle: [{ type: String }],
    servicios: [{ type: String }],
    instalaciones: [{ type: String }],

    // =========================================================================
    // 7. BLOQUES ESPECÍFICOS OPCIONALES (Solo se llenan según el "tipo")
    // =========================================================================
    edificio: {
        cantPisos: { type: Number, default: 0 },
        deptosPorPiso: { type: Number, default: 0 },
        cantCocheras: { type: Number, default: 0 },
        antiguedad: { type: Number, default: 0 },
        aEstrenar: { type: Boolean, default: false },
        tipoEdificio: { type: String, trim: true },
        tipoFrente: { type: String, trim: true },
        estadoEdificio: { type: String, trim: true },
        servicios: [{ type: String }],
        instalaciones: [{ type: String }]
    },
    cochera: {
        tipoCobertura: { type: String, trim: true },
        tipoCoche: { type: String, trim: true },
        tipoCochera: { type: String, trim: true },
        tipoAcceso: { type: String, trim: true },
        largo: { type: Number, default: 0 },
        ancho: { type: Number, default: 0 },
        altura: { type: Number, default: 0 },
        baulera: { type: Boolean, default: false }
    },
    local: {
        ultimaActividad: { type: String, trim: true },
        tipoLocal: { type: String, trim: true },
        metrosEsquina: { type: Number, default: 0 },
        enEdificio: { type: Boolean, default: false },
        galeriaOShopping: { type: Boolean, default: false },
        poseeVivienda: { type: Boolean, default: false },
        terrenoPropio: { type: Boolean, default: false },
        vidriera: { type: Boolean, default: false }
    },
    terreno: {
        tipoTerreno: { type: String, trim: true },
        fot: { type: String, trim: true },
        fos: { type: String, trim: true },
        zonificacion: { type: String, trim: true },
        medidaLinealDerecha: { type: Number, default: 0 },
        medidaLinealIzquierda: { type: Number, default: 0 },
        demolicion: { type: Boolean, default: false },
        fondoIrregular: { type: Boolean, default: false },
        frenteIrregular: { type: Boolean, default: false },
        lateralDerechoIrregular: { type: Boolean, default: false },
        lateralIzquierdoIrregular: { type: Boolean, default: false }
    },
    oficina: {
        tipoBano: { type: String, trim: true },
        tipoAscensor: { type: String, trim: true },
        seguridad: { type: Boolean, default: false },
        reciclado: { type: Boolean, default: false }
    },
    galpon: {
        alturaTecho: { type: Number, default: 0 },
        cantOficinas: { type: Number, default: 0 },
        tipoTechoIndustrial: { type: String, trim: true },
        tipoPorton: { type: String, trim: true },
        tipoCalefaccion: { type: String, trim: true },
        anchoEntrada: { type: Number, default: 0 },
        altoEntrada: { type: Number, default: 0 },
        cantColumnas: { type: Number, default: 0 },
        cantNaves: { type: Number, default: 0 },
        aguaCorriente: { type: Boolean, default: false },
        vivienda: { type: Boolean, default: false },
        generadorPropio: { type: Boolean, default: false }
    },

    // =========================================================================
    // 8. DESCRIPCIÓN, MULTIMEDIA Y GESTIÓN INTERNA
    // =========================================================================

descripcion: { type: String, required: [true, 'La descripción es obligatoria'], trim: true },
imagenPortada: { type: String, default: '/imagenesinmobiliaria/sin-foto.jpg' },
imagenes: [{ type: String }],
propietarioNombre: { type: String, trim: true, default: '' },
inquilinoNombre: { type: String, trim: true, default: 'Disponible' },
propietario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
inquilino: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', default: null },
vistas: { type: Number, default: 0 },
clicsWhatsapp: { type: Number, default: 0 }
}, {
timestamps: true
});
propiedadSchema.index({ publicada: 1, operacion: 1, tipo: 1, localidad: 1, precio: 1 });
export const Propiedad = mongoose.model('Propiedad', propiedadSchema);