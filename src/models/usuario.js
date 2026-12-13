import mongoose from 'mongoose';

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    },
    telefono: {
        type: String,
        trim: true
    },
    rol: {
        type: String,
        enum: ['admin', 'organizador', 'propietario', 'inquilino'],
        required: true,
        default: 'inquilino'
    },
    activo: {
        type: Boolean,
        default: true // Permite desactivar el acceso de alguien sin borrar su historial
    }
}, {
    timestamps: true
});

export const Usuario = mongoose.model('Usuario', usuarioSchema);