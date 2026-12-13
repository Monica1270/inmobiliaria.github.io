import mongoose from 'mongoose';

const documentoSchema = new mongoose.Schema({
    nombreArchivo: { type: String, required: true },
    urlArchivo: { type: String, required: true },
    subidoPor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    rolQuienSubio: { type: String, required: true }, // 'admin_estudio' o 'cliente_estudio'
    fechaSubida: { type: Date, default: Date.now },
    eliminado: { type: Boolean, default: false } // Borrado lógico: nunca se destruye el archivo real
});

const expedienteSchema = new mongoose.Schema({
    caratula: { type: String, required: true, trim: true }, // Ej: "Pérez c/ Gómez s/ Desalojo"
    numeroExpediente: { type: String, trim: true },
    juzgado: { type: String, trim: true },
    estado: { type: String, default: 'En trámite' },
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    abogadaResponsable: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    documentos: [documentoSchema]
}, {
    timestamps: true
});

export const Expediente = mongoose.model('Expediente', expedienteSchema);