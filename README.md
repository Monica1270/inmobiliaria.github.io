# 🏢 Lombardi y Asociados — Sistema de Gestión Inmobiliaria y Estudio Jurídico

Aplicación web integral para la administración de propiedades (cartera activa de ~70 alquileres y ~10 ventas), tasaciones y asesoramiento legal inmobiliario en Zona Norte (Martínez, Tortuguitas, Del Viso y Pilar).

---

## 🎨 Identidad Visual y Accesibilidad (Renovación 2026)

El diseño de interfaz refleja la renovación arquitectónica de las oficinas de octubre de 2026, basado en una paleta de tonos piedra, grava y neutros cálidos junto con el rojo institucional:

* **Paleta de Colores (`public/css/union.css`):**
  * **Grava suave (`#F3F0ED`):** Fondo principal en modo claro.
  * **Superficie limpia (`#FFFFFF`):** Tarjetas flotantes con sombreado elevado suave y formularios.
  * **Grava real (`#CAC0B8`):** Bloques destacados y separadores.
  * **Tono 217 (`#3A3734`) y Tono 275 (`#524E4A`):** Tipografía y botones principales.
  * **Rojo Institucional (`#B91C1C`):** Acentos, etiquetas de operación y enlaces activos.
* **Modo Claro / Modo Oscuro:** Persistencia automática mediante `localStorage` y script preventivo en `main.handlebars` para evitar parpadeos al navegar.
* **Inclusión y Accesibilidad (`public/js/nav.js`):**
  * **Control de tamaño de tipografía (`A-` / `A+`):** Escalado proporcional desde `90%` hasta `135%` para personas con baja visión.
  * **Lectura por voz global (`🔇` / `🔊`):** Síntesis de voz en español argentino (`es-AR`) activable para toda la web al pasar el cursor (PC), navegar con teclado (`focusin`) o tocar elementos (celulares).
  * **Foco de alta visibilidad (`:focus-visible`):** Contorno rojo institucional para navegación asistida.

---

## 🛡️ Arquitectura, Base de Datos y Seguridad

El backend está diseñado bajo una **arquitectura en capas** con **Node.js, Express y MongoDB (Mongoose)**, separando la presentación de la lógica de negocio y la seguridad:

* **Persistencia con Mongoose (`src/models/` y `src/dao/`):**
  * `Usuario`: Gestión de cuentas con roles (`admin`, `organizador`, `propietario`, `inquilino`) y propiedades vinculadas.
  * `Propiedad`: Ficha técnica completa (operación, tipo, superficies, ambientes, servicios, galería de fotos y asignación de propietario/inquilino).
  * `Consulta` / `Tasacion`: Registro de contactos y solicitudes de tasación.
* **Medidas de Seguridad (Server-Side en `src/`):**
  * **Encriptación de contraseñas (`bcrypt`):** Hashing seguro antes de almacenar credenciales en MongoDB.
  * **Protección de sesiones y cookies:** Uso de cookies `httpOnly`, `sameSite: 'strict'` y validación de roles en middlewares (`src/middlewares/`).
  * **Defensa contra ataques comunes:** Cabeceras seguras (`helmet`), limitación de intentos de login contra fuerza bruta (`express-rate-limit`) y sanitización de consultas contra inyección NoSQL en Mongoose.

---

## 📂 Estructura del Proyecto

```text
lombardiyasociados/
├── public/                      # Recursos estáticos servidos por Express
│   ├── css/
│   │   └── union.css            # Tokens 2026, modo oscuro, tarjetas elevadas y accesibilidad
│   ├── js/
│   │   └── nav.js               # Tema oscuro, zoom de letra, lectura por voz y menú móvil
│   ├── imagenes/
│   │   ├── venta/               # Fotografías de propiedades en venta
│   │   └── alquiler/            # Fotografías de propiedades en alquiler
│   └── imagenesinmobiliaria/    # Logo, archivo histórico (1976), oficina (2026), Finaer, WhatsApp
│
└── src/                         # Código fuente principal (ES Modules)
    ├── config/                  # Conexión a MongoDB (Mongoose), variables de entorno y sesiones
    ├── controllers/             # Controladores HTTP (vistas y API)
    ├── dao/                     # Data Access Objects (interacción directa con Mongoose)
    ├── dto/                     # Data Transfer Objects (formateo y limpieza de datos)
    ├── middlewares/             # Autenticación, autorización por roles y seguridad
    ├── models/                  # Esquemas de Mongoose (Propiedad, Usuario, Consulta)
    ├── routes/                  # Definición de rutas públicas, privadas y API
    ├── services/                # Lógica de negocio (filtros, índices de aumento, notificaciones)
    ├── utils/                   # Herramientas reutilizables (Multer para fotos, Nodemailer)
    ├── views/                   # Plantillas dinámicas Express-Handlebars
    │   ├── layouts/
    │   │   └── main.handlebars  # Estructura base con Bootstrap 5.3.3
    │   ├── partials/
    │   │   ├── nav.handlebars   # Barra de navegación responsiva + controles accesibles
    │   │   └── footer.handlebars# Pie de página con respaldo Finaer y WhatsApp directo
    │   ├── admin/
    │   │   ├── panelAdmin.handlebars        # KPIs de cartera, buscador en vivo y gestión
    │   │   └── cargarPropiedades.handlebars # Formulario técnico de carga de inmuebles
    │   ├── auth/
    │   │   ├── login.handlebars             # Acceso seguro al portal
    │   │   └── registro.handlebars          # Alta interna de usuarios y asignación de roles
    │   ├── portal/
    │   │   ├── panelInquilino.handlebars
    │   │   └── panelPropietario.handlebars
    │   ├── home.handlebars      # Historia desde 1976 y renovación 2026
    │   ├── propiedades.handlebars # Catálogo con barra de filtros y grilla de 4 columnas
    │   ├── propiedadDetalle.handlebars
    │   ├── estudio.handlebars   # Estudio Jurídico Lombardi & Asociados
    │   ├── tasaciones.handlebars  # Solicitud de tasación y contacto directo (Vicente / Mónica)
    │   └── contacto.handlebars    # Horarios dinámicos en vivo (UTC-3), voz y Google Maps
    └── app.js                   # Configuración del servidor Express
```

---

## 👥 Matriz de Roles

1. **Administrador (`admin`):** Control total del sistema, alta de organizadores/usuarios, gestión de propiedades, contratos y eliminación de registros.
2. **Organizadores (`organizador`):** Equipo de gestión interna (carga y edición de propiedades, tasaciones y seguimiento de alquileres).
3. **Propietarios (`propietario`):** Acceso privado a sus inmuebles asignados, estado de cobros mensuales y vencimientos.
4. **Inquilinos (`inquilino`):** Consulta de contrato vigente, fechas de actualización, carga de comprobantes de transferencia y reporte de fallas/arreglos.

---

## ✅ Estado Actual del Desarrollo

* [x] **Capa Visual Pública y Estilos (`public/` y `src/views/`):** Completada y validada (`main`, `nav`, `footer`, `home`, `contacto` con mapa en Martínez, `estudio`, `tasaciones` y `propiedades` con filtros).
* [x] **Vistas de Administración y Acceso (`admin/` y `auth/`):** Implementadas (`panelAdmin`, `cargarPropiedades`, `login` y `registro`).
* [x] **Accesibilidad Global:** Implementada en navegación y hoja de estilos.
* [ ] **Próximos pasos (Backend y Mongoose):**
  1. Configurar conexión a MongoDB (`src/config/`) y crear esquemas de **Mongoose** (`Usuario`, `Propiedad`, `Consulta`).
  2. Implementar autenticación segura (`bcrypt`, sesiones, middlewares de roles y protección contra ataques).
  3. Conectar subida de fotos con `multer` hacia `public/imagenes/venta` y `public/imagenes/alquiler`.
  4. Migrar `src/app.js` hacia la arquitectura en capas (`routes` → `controllers` → `services` → `dao` → `dto`).
