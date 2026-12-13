import { PropiedadesService } from '../services/propiedades.service.js';

const propiedadesService = new PropiedadesService();

export const renderHome = async (_req, res) => {
    const propiedades = await propiedadesService.listarPublicadas();
    res.render('home', { propiedades });
};

export const renderEstudio = (_req, res) => res.render('estudio');
export const renderTasaciones = (_req, res) => res.render('tasaciones');
export const renderContacto = (_req, res) => res.render('contacto');