// Datos del negocio. Lo que está entre [corchetes] falta por confirmar.
export const site = {
  nombre: "Infobugs",
  telefono: "[Teléfono]",
  whatsapp: "[WhatsApp]",
  correo: "[Correo de contacto]",
  horario: "[Horario de atención]",
  ubicacion: "[Comuna / ciudad]",
};

export const navegacion = [
  { href: "/", texto: "Inicio" },
  { href: "/servicios/", texto: "Servicios" },
  { href: "/asistencia-remota/", texto: "Asistencia remota" },
  { href: "/quienes-somos/", texto: "Quiénes somos" },
  { href: "/contacto/", texto: "Contacto" },
];

// Herramienta de ejemplo: confirmar cuál se usa y revisar los enlaces.
export const asistenciaRemota = {
  herramienta: "AnyDesk",
  descargas: [
    { sistema: "Windows", url: "https://anydesk.com/es/downloads/windows" },
    { sistema: "Mac", url: "https://anydesk.com/es/downloads/mac-os" },
    { sistema: "Linux", url: "https://anydesk.com/es/downloads/linux" },
  ],
};

export const rutaSolicitud = "/servicios/soporte-ti/#solicitud";
