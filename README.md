# Demo Turnos — Frontend (Angular 18)

Interfaz web para la gestión de turnos. Construida con **Angular 18** y **Angular Material**. Consume la API REST del proyecto `demo-turnos-node`.

---

## Requisitos previos

- [Node.js](https://nodejs.org/) 20+
- [Docker](https://www.docker.com/) _(para despliegue con contenedores)_

---

## Estructura del proyecto

```
src/app/
├── core/
│   ├── models/       → User, Turno (interfaces TypeScript)
│   ├── services/     → AuthService, TurnosService, UsersService
│   ├── guards/       → authGuard, roleGuard
│   └── interceptors/ → authInterceptor (adjunta JWT en cada request)
└── features/
    ├── auth/         → Login y registro
    ├── shell/        → Layout principal con navbar
    ├── turnos/       → Lista de turnos + formulario
    └── admin/        → Gestión de usuarios (solo admin)
```

---

## Levantar con Docker

> El Docker de este frontend se integra con el `docker-compose.yml` del backend.  
> Sigue los pasos del README de `demo-turnos-node` para levantar todo junto con un solo comando.

Para construir solo el contenedor del frontend:

```bash
docker build -t turnos-frontend .
docker run -p 4200:80 turnos-frontend
```

---

## Desarrollo local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar el servidor de desarrollo

```bash
npm start
```

Disponible en **http://localhost:4200**

> El servidor de desarrollo tiene configurado un proxy que redirige `/api/*` a `http://localhost:3000`, por lo que el backend debe estar corriendo localmente o en Docker.

### 3. Build de producción

```bash
npm run build
```

Los archivos generados quedan en `dist/demo-turnos-angular/browser/`.

---

## Vistas por rol

| Vista              | admin | empleado | cliente |
|--------------------|:-----:|:--------:|:-------:|
| Login / Registro   | ✓     | ✓        | ✓      |
| Lista de turnos    | ✓     | ✓        | ✓      |
| Crear turno        | ✓     | —        | ✓       |
| Cambiar estado     | ✓     | ✓        | —       |
| Cancelar turno     | ✓     | —        | ✓       |
| Gestión usuarios   | ✓     | —        | —       |

---

## Variables de entorno

El archivo `src/environments/environment.ts` define la URL base de la API:

```ts
export const environment = {
  production: false,
  apiUrl: '/api'   // proxy en dev, nginx en prod
};
```

En producción (Docker), nginx hace el proxy hacia el contenedor `turnos_api:3000`, por lo que no es necesario cambiar nada.
