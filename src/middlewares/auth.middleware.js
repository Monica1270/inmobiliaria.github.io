// 1. Verifica que la persona haya iniciado sesión
export const requiereLogin = (req, res, next) => {
    if (!req.session || !req.session.usuario) {
        return res.redirect('/login');
    }
    next();
};

// 2. Deja pasar a Mónica/Nicolás (admin) Y a tu hermano/cuñada (organizador) al panel de gestión
export const soloGestion = (req, res, next) => {
    const rol = req.session?.usuario?.rol;
    if (rol === 'admin' || rol === 'organizador') {
        return next();
    }
    return res.status(403).send('Acceso denegado: solo personal de la inmobiliaria.');
};

// 3. Deja pasar ÚNICAMENTE a Mónica o Nicolás (admin) para tareas críticas (como dar de alta otros admins/organizadores o borrar)
export const soloAdmin = (req, res, next) => {
    if (req.session?.usuario?.rol === 'admin') {
        return next();
    }
    return res.status(403).send('Acceso denegado: requiere permisos de Administrador.');
};