# BOLIVIAMAR · Juguetería y gestión de tienda

Aplicación web para la juguetería **BOLIVIAMAR S.R.L.** que combina una tienda pública de juguetes con un sistema interno de inventario, ventas, usuarios y reportes. La interfaz usa una identidad roja (`#FF0000`) y blanca, con navegación horizontal y diseño adaptable a escritorio, tablet y móvil.

## Tecnologías

- React 19 + Vite 8
- React Router 7 (`HashRouter`, compatible con GitHub Pages)
- Bootstrap 5 y Bootstrap Icons (base visual y set de iconos)
- Tailwind CSS (preflight desactivado)
- Mermaid para los diagramas del informe académico
- Persistencia local con `localStorage` (no requiere servidor)

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`). El sistema necesita `localhost` o HTTPS porque las contraseñas se validan con `crypto.subtle` (SHA-256).

Compilar para producción:

```bash
npm run build
npm run preview
```

> En Windows, si PowerShell bloquea `npm.ps1`, usa `cmd /c "npm run build"` o ejecuta los comandos desde Símbolo del sistema.

El resultado de la compilación queda en `dist/`. Al usar `HashRouter`, el sitio funciona en GitHub Pages sin configuración adicional de rutas.

## Roles y accesos

| Rol | Panel inicial | Permisos principales |
| --- | --- | --- |
| **Administrador** | `/admin` | Dashboard, usuarios (admins, empleados y clientes), productos, categorías, almacenes, proveedores, ventas, inventario, kardex, alertas y reportes. |
| **Empleado** | `/empleado` | Catálogo, consulta de productos, registro de ventas, entradas, salidas, transferencias, kardex, alertas y reportes. No administra usuarios ni configuración. |
| **Cliente** | `/mi-cuenta` | Tienda, catálogo, búsqueda y filtros, detalle de producto, carrito, checkout, historial de compras y perfil. |

Las rutas están protegidas con `ProtectedRoute` y las operaciones sensibles (crear/editar/eliminar usuarios, guardar o eliminar recursos, cambiar contraseñas) también validan el rol dentro de los contextos, no solo en la interfaz.

### Cuentas locales iniciales

Estas cuentas se crean automáticamente la primera vez que se abre la aplicación en un navegador. Son cuentas de prueba locales, no credenciales reales de producción.

| Usuario | Contraseña | Rol |
| --- | --- | --- |
| `admin` | `juguete123` | Administrador |
| `empleado` | `empleado123` | Empleado |
| `cliente` | `cliente123` | Cliente |

También puedes iniciar sesión con el correo de cada cuenta (`admin@boliviamar.com`, `empleado@boliviamar.com`, `cliente@boliviamar.com`). Desde el módulo de usuarios el administrador puede crear nuevas cuentas, cambiar roles, desactivarlas o restablecer contraseñas.

## Funcionalidades

### Tienda y clientes
- Inicio con hero, categorías, productos destacados y beneficios.
- Catálogo con búsqueda, filtros por categoría y disponibilidad, y ordenamiento por precio, nombre o novedades.
- Detalle de producto con precio, stock, edad recomendada, marca, almacén y productos relacionados.
- Carrito por usuario con validación de stock y cantidades.
- Checkout con datos de entrega, método de pago coordinado y confirmación del pedido.
- Historial de compras y perfil editable con cambio de contraseña.

### Personal y administración
- Dashboard con indicadores de ventas, inventario, usuarios y alertas.
- Punto de venta con búsqueda de productos, cliente ocasional o registrado, cantidades y método de pago.
- Historial de ventas con filtros, detalle de operación y exportación CSV.
- CRUD de productos, categorías, almacenes y proveedores (según rol).
- Entradas, salidas y transferencias entre almacenes con actualización automática de stock.
- Kardex completo y alertas de stock mínimo.
- Reportes con valor de inventario, ingresos, ticket promedio, ranking de productos, distribución por almacén/categoría y exportación CSV.
- Informe académico en `/informe` con secciones, diagramas Mermaid y navegación interna.

## Datos y almacenamiento

La información se guarda en el navegador:

- `boliviamar_store_v3`: catálogo, almacenes, proveedores, movimientos y ventas.
- `boliviamar_users_v3`: cuentas y hashes de contraseña.
- `boliviamar_session_v3`: sesión activa.
- `boliviamar_carts_v3`: carritos por cliente.

Los datos de demostración anteriores (`boliviamar_demo_v2`) se migran automáticamente al nuevo formato cuando existen. Para volver al estado inicial puedes borrar las claves anteriores desde las herramientas del navegador o usar la acción de restauración disponible en el sistema.

Las contraseñas se almacenan como hash SHA-256 con un prefijo interno (`boliviamar::`). No se guardan contraseñas en texto plano. Al ser una aplicación sin backend, esta autenticación es adecuada para un proyecto académico/local; para producción se recomienda un servidor con sesiones, base de datos y un algoritmo de hash con sal (por ejemplo Argon2 o bcrypt).

## Estructura del proyecto

```text
src/
  components/
    admin/        Ventas, formularios de usuario y gráficos
    auth/         ProtectedRoute, RoleGate
    inventory/    Formularios de recursos y movimientos
    layout/       Encabezado, pie, shell de la aplicación
    report/       Componentes del informe académico
    ui/           Botones, tarjetas, tablas, modales, KPI, logo
  context/        Auth, inventario, carrito, tema, avisos y guía
  data/           Semillas, usuarios, menús, tipos de recurso, informe
  lib/            Autenticación, almacenamiento, CSV y formato
  pages/          Tienda, paneles, administración e informe
  styles/         toystore.css, toystore-store.css, toystore-panels.css
```

## Verificación

```bash
cmd /c "npm run build"
```

La compilación debe finalizar sin errores. Después puedes probar los tres roles, las rutas protegidas, los formularios, el carrito, las ventas y la actualización de stock desde `npm run dev`.

## Nota académica

El proyecto conserva el informe y los diagramas del trabajo académico en `/informe`. La tienda y el sistema de gestión usan datos de referencia locales; no procesan pagos reales ni se conectan a servicios externos de facturación.
