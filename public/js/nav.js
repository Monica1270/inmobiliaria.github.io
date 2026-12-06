document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // 1. MODO CLARO / MODO OSCURO
    // =========================================================
    const btnTema = document.getElementById('btnCambiarTema');
    const temaGuardado = localStorage.getItem('tema');

    if (temaGuardado === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (btnTema) btnTema.textContent = '☀️';
    }

    btnTema?.addEventListener('click', () => {
        const esOscuro = document.documentElement.getAttribute('data-theme') === 'dark';
        if (esOscuro) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('tema', 'light');
            btnTema.textContent = '🌙';
            hablar('Modo claro activado');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('tema', 'dark');
            btnTema.textContent = '☀️';
            hablar('Modo oscuro activado');
        }
    });

    // =========================================================
    // 2. TAMAÑO DE LETRA PARA BAJA VISIÓN (A- / A+)
    // =========================================================
    const btnAchicar = document.getElementById('btnAchicarLetra');
    const btnAgrandar = document.getElementById('btnAgrandarLetra');
    let escalaFuente = parseInt(localStorage.getItem('escalaFuente') || '100', 10);

    const aplicarEscalaFuente = () => {
        document.documentElement.style.fontSize = `${escalaFuente}%`;
        localStorage.setItem('escalaFuente', escalaFuente);
    };
    if (escalaFuente !== 100) aplicarEscalaFuente();

    btnAgrandar?.addEventListener('click', () => {
        if (escalaFuente < 135) {
            escalaFuente += 10;
            aplicarEscalaFuente();
            hablar(`Tamaño de letra al ${escalaFuente} por ciento`);
        }
    });

    btnAchicar?.addEventListener('click', () => {
        if (escalaFuente > 90) {
            escalaFuente -= 10;
            aplicarEscalaFuente();
            hablar(`Tamaño de letra al ${escalaFuente} por ciento`);
        }
    });

    // =========================================================
    // 3. LECTURA POR VOZ AL PASAR EL MOUSE (PC) O TOCAR (CELULAR)
    // =========================================================
    const btnVoz = document.getElementById('btnVozHover');
    let vozActiva = localStorage.getItem('vozActiva') === 'true';
    let ultimoTextoLeido = '';

    const hablar = (texto, forzar = false) => {
        if ((!vozActiva && !forzar) || !('speechSynthesis' in window)) return;
        const limpio = texto?.replace(/\s+/g, ' ').trim();
        if (!limpio || (!forzar && limpio === ultimoTextoLeido)) return;

        ultimoTextoLeido = limpio;
        window.speechSynthesis.cancel();
        const mensaje = new SpeechSynthesisUtterance(limpio);
        mensaje.lang = 'es-AR';
        mensaje.rate = 1;
        window.speechSynthesis.speak(mensaje);
    };

    const actualizarBotonVoz = () => {
        if (!btnVoz) return;
        btnVoz.textContent = vozActiva ? '🔊' : '🔇';
        btnVoz.setAttribute('aria-pressed', vozActiva ? 'true' : 'false');
        btnVoz.classList.toggle('bg-danger', vozActiva);
        btnVoz.classList.toggle('text-white', vozActiva);
    };
    actualizarBotonVoz();

    btnVoz?.addEventListener('click', () => {
        vozActiva = !vozActiva;
        localStorage.setItem('vozActiva', vozActiva);
        actualizarBotonVoz();
        if (vozActiva) {
            hablar('Lectura por voz activada. Pasá el cursor o tocá cualquier texto para escucharlo.', true);
        } else {
            window.speechSynthesis.cancel();
            ultimoTextoLeido = '';
        }
    });

    const SELECTORES_LEIBLES = 'h1, h2, h3, h4, h5, p, a, button, label, li, figcaption, .alert, .badge';

    const leerElemento = (e) => {
        if (!vozActiva) return;
        const el = e.target.closest(SELECTORES_LEIBLES);
        if (!el || el.id === 'btnVozHover') return;

        const img = el.querySelector('img');
        const texto = el.getAttribute('aria-label') || img?.alt || el.innerText;
        hablar(texto);
    };

    document.addEventListener('mouseover', leerElemento);
    document.addEventListener('focusin', leerElemento);
    document.addEventListener('touchstart', leerElemento, { passive: true });

    // =========================================================
    // 4. MENÚ MÓVIL (DRAWER LATERAL)
    // =========================================================
    const btnAbrir = document.getElementById('abrirDrawer');
    const btnCerrar = document.getElementById('cerrarDrawer');
    const drawer = document.getElementById('drawerMenu');
    const overlay = document.getElementById('drawerOverlay');

    const toggleDrawer = (abrir) => {
        drawer?.classList.toggle('abierto', abrir);
        overlay?.classList.toggle('activo', abrir);
    };

    btnAbrir?.addEventListener('click', () => toggleDrawer(true));
    btnCerrar?.addEventListener('click', () => toggleDrawer(false));
    overlay?.addEventListener('click', () => toggleDrawer(false));

    // =========================================================
    // 5. DROPDOWN DE USUARIO
    // =========================================================
    const btnUsuario = document.getElementById('btnUsuarioMenu');
    const dropdownUsuario = document.getElementById('dropdownUsuario');

    btnUsuario?.addEventListener('click', (e) => {
        e.stopPropagation();
        const abierto = dropdownUsuario?.classList.toggle('mostrar');
        btnUsuario.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });

    document.addEventListener('click', () => {
        dropdownUsuario?.classList.remove('mostrar');
        btnUsuario?.setAttribute('aria-expanded', 'false');
    });
});
