# Cat Breeds App – Frontend (Angular)

Frontend de la **Prueba Técnica – Desarrollador Fullstack**. Consume el backend de gatos desarrollado con Node/Express/Mongo y muestra las 5 vistas solicitadas (razas, búsqueda, login, registro y perfil protegido).

Framework principal: **Angular 17** con **TypeScript** y componentes standalone.

---

## Requisitos previos

- Node.js 18+ (recomendado 20)
- npm 9+
- Angular CLI (opcional, para usar comandos `ng` globalmente)
- Backend levantado en `http://localhost:3000` (ver proyecto `back` de esta misma prueba)

---

## Instalación

Desde la carpeta `front`:

```bash
npm install
```

---

## Ejecución en desarrollo


```bash
npm start
```

La aplicación se sirve en:

- `http://localhost:4200`

> El backend debe estar corriendo en `http://localhost:3000` para que las llamadas a la API funcionen.

Flujo de navegación principal:

- Ruta inicial: `/login` (Vista 3)
- Login exitoso  `/profile` (Vista 5)
- Desde el navbar, una vez logueado, se puede acceder a `/breeds` (Vistas 1 y 2).

Para probar el login por primera vez, primero registra un usuario desde la ruta `/register` (Vista 4).

---

## Vistas implementadas (según enunciado)

- **Vista 1 – Explorador de razas** (`/breeds`)
  - Lista desplegable con los nombres de las razas disponibles.
  - Al seleccionar una raza se muestra:
    - Información relevante (origen, vida, temperamento, descripción).
    - Imágenes en un **carrusel** con controles anterior/siguiente y miniaturas.
  - Sección adicional con **tabla** que lista las razas con sus datos más relevantes.

- **Vista 2 – Búsqueda** (dentro de `/breeds`)
  - Campo de búsqueda tipo texto.
  - Botón **Buscar** filtra la tabla por nombre, origen o temperamento.
  - Botón **Limpiar** restablece el listado completo.
  - Tabla **paginada** con selector de tamaño de página (10 / 25 / 50).

- **Vista 3 – Login** (`/login`)
  - Formulario para ingresar email y contraseña.
  - Consume `GET /api/login` del backend para validar credenciales.
  - Si es correcto, persiste el usuario en `localStorage` y navega a `/profile`.
  - Enlace para ir a la vista de registro.

- **Vista 4 – Registro** (`/register`)
  - Formulario para diligenciar nombre, email y contraseña.
  - Consume `GET /api/register` del backend para crear el usuario.
  - Si el registro es exitoso, deja el usuario autenticado y navega a `/profile`.
  - Enlace para volver a la vista de login.

- **Vista 5 – Perfil protegido** (`/profile`)
  - Protegida por un **guardia de autenticación** (`authGuard`).
  - Si no hay sesión, redirige a `/login`.
  - Muestra la información del usuario logueado (nombre, email) con iconos y botón de **Cerrar sesión**.
  - El navbar sólo muestra las opciones **Razas / Perfil** y el avatar+nombre cuando hay un usuario autenticado.

---

## Arquitectura del frontend

Estructura simplificada de carpetas:

- `src/app/app.routes.ts`: definición de rutas (`/login`, `/register`, `/breeds`, `/profile`).
- `src/app/app.component.*`: layout principal (navbar y `router-outlet`).
- `src/app/core/models/`
  - `cat.model.ts`: interfaces `Breed` y `CatImage`.
  - `user.model.ts`: interfaz `User`.
- `src/app/core/services/`
  - `cat-api.service.ts`: consumo de endpoints de gatos del backend.
  - `auth.service.ts`: login, registro, gestión de usuario actual y `localStorage`.
- `src/app/guards/auth.guard.ts`: guardia para rutas protegidas.
- `src/app/features/breeds/`: componente `BreedExplorerComponent` (Vistas 1 y 2).
- `src/app/features/auth/`: componentes `LoginComponent` y `RegisterComponent`.
- `src/app/features/profile/`: componente `ProfileComponent` (Vista 5).

Se aplican buenas prácticas básicas (separación de modelos, servicios, features y guardias) y se usa tipado estricto con TypeScript.

---

## Pruebas unitarias

El proyecto usa **Karma + Jasmine** (configuración estándar de Angular CLI).

Ubicación principal de tests:

- `src/app/app.component.spec.ts`
- `src/app/core/services/cat-api.service.spec.ts`
- `src/app/core/services/auth.service.spec.ts`
- `src/app/features/breeds/breed-explorer.component.spec.ts`

Ejecutar todas las pruebas:

```bash
npm test
```

---

## Build de producción

```bash
npm run build -- --configuration production
```

Los artefactos se generan en `dist/cats-front`.

---

## Docker (opcional)

Este proyecto incluye un **Dockerfile** para contenerizar el frontend.

### Construir la imagen

Desde la carpeta `front`:

```bash
docker build -t cats-front .
```

### Levantar el contenedor

```bash
docker run -p 4201:80 cats-front
```

La aplicación quedará disponible en:

- `http://localhost:4201`

> Nota: el frontend se sirve como estáticos desde Nginx, pero las peticiones HTTP se realizan desde el navegador del usuario, por lo que seguirán apuntando a `http://localhost:3000/api` (backend). Asegúrate de que el backend esté accesible desde tu máquina en ese puerto.

---

## Comandos útiles de Angular CLI

Aunque el proyecto ya viene configurado, se pueden usar los comandos estándar de Angular CLI:

- `ng generate component ...`
- `ng generate service ...`
- `ng test`
- `ng build`

Para más información, consulta la documentación oficial de Angular CLI.
