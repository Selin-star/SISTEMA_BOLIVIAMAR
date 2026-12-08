export const USER_STORAGE_KEY = 'boliviamar_users_v3'
export const SESSION_STORAGE_KEY = 'boliviamar_session_v3'

export const ROLES = {
  admin: {
    id: 'admin',
    label: 'Administrador',
    shortLabel: 'Admin',
    description: 'Control total del sistema, usuarios, catálogo y ventas.',
    icon: 'shield-lock',
    tone: 'red',
    home: '/admin',
  },
  empleado: {
    id: 'empleado',
    label: 'Empleado',
    shortLabel: 'Empleado',
    description: 'Atención en tienda, ventas, productos y control de existencias.',
    icon: 'person-badge',
    tone: 'sky',
    home: '/empleado',
  },
  cliente: {
    id: 'cliente',
    label: 'Cliente',
    shortLabel: 'Cliente',
    description: 'Compra de juguetes, carrito, historial y perfil personal.',
    icon: 'bag-heart',
    tone: 'mint',
    home: '/mi-cuenta',
  },
}

/**
 * Cuentas locales iniciales del sistema.
 *
 * Las contraseñas se guardan únicamente como hash SHA-256 con un prefijo
 * interno. No se almacenan contraseñas en texto plano. Estas cuentas se crean
 * la primera vez que se abre el sistema en un navegador y pueden administrarse
 * desde el módulo de usuarios.
 */
export const createSeedUsers = () => [
  {
    id: 1,
    nombre: 'Administrador General',
    usuario: 'admin',
    correo: 'admin@boliviamar.com',
    telefono: '70000001',
    direccion: 'La Paz, Bolivia',
    rol: 'admin',
    estado: 'activo',
    passwordHash: '2576176aac4bb027502411610eeb540dc77fb6f1558b126e60a208d3204eb84a',
    creadoEn: '2026-01-15',
    ultimoAcceso: null,
  },
  {
    id: 2,
    nombre: 'María López',
    usuario: 'empleado',
    correo: 'empleado@boliviamar.com',
    telefono: '70000002',
    direccion: 'El Alto, Bolivia',
    rol: 'empleado',
    estado: 'activo',
    passwordHash: 'e7a345676ca87f1a3c9b8220af498ac0c7906ce5e83f134b061d9001d2c957c9',
    creadoEn: '2026-02-03',
    ultimoAcceso: null,
  },
  {
    id: 3,
    nombre: 'Carlos Mamani',
    usuario: 'cliente',
    correo: 'cliente@boliviamar.com',
    telefono: '70000003',
    direccion: 'Cochabamba, Bolivia',
    rol: 'cliente',
    estado: 'activo',
    passwordHash: '38e7d1fcbd8400fb44ad56a6148efe67dc1be7dfe5ce33f0614fbc4203ca37b5',
    creadoEn: '2026-03-10',
    ultimoAcceso: null,
  },
]
