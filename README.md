# 💻 PowerGym Frontend

> **La cara amable del gimnasio digital** — Interfaz web moderna, segura y funcional para gestionar socios, membresías, productos y facturación. Conectada a [PowerGym API](https://github.com/Felipe7Blanco/BackendPowerGym).

[![React](https://img.shields.io/badge/React-✓-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-✓-3178C6?logo=typescript&logoColor=white)]
[![Next.js](https://img.shields.io/badge/Next.js-✓-000000?logo=next.js&logoColor=white)]
[![Bootstrap](https://img.shields.io/badge/Bootstrap-✓-7952B3?logo=bootstrap&logoColor=white)]
[![Axios](https://img.shields.io/badge/Axios-✓-gray?logo=axios)]
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?logo=jsonwebtokens)]

---

## 📌 ¿Qué hace este frontend?

PowerGym Frontend es la interfaz web que le da vida al backend de gestión de gimnasios. Permite:

- ✅ **Registro y login** de usuarios (clientes y administradores)
- 📊 **Dashboard principal** con resumen de actividades
- 🛒 **CRUD de productos** (suplementos: whey, creatina, etc.)
- 📋 **CRUD de membresías** (planes mensuales, duración, precio)
- 🔐 **Autenticación con JWT** (persistido en `localStorage`)
- 🚦 **Rutas protegidas** por rol (`admin` / `client`)
- 📲 **Validación en tiempo real** + mensajes de error amigables con **Toastify**
- 🧱 **Arquitectura limpia y modular**: reutilizable, escalable y fácil de mantener

> ✨ *Este frontend no solo muestra datos: construye confianza con una UX sólida, coherente y segura.*

---

## 🧰 Tecnologías

| Capa                    | Tecnología                          |
|-------------------------|-------------------------------------|
| **Framework UI**        | React + Next.js                     |
| **Lenguaje**            | TypeScript                          |
| **Routing**             | React Router                        |
| **Estilos**             | Bootstrap + CSS personalizado       |
| **HTTP Client**         | Axios (con interceptores para JWT)  |
| **Notificaciones**      | React-Toastify                      |
| **Gestión de estado**   | Context API + localStorage          |
| **Validación de formularios** | `useFormulario` (hook personalizado) |
| **Estructura**          | `shared/`, `models/`, `services/`, `utilities/`, `routes/` |

---

## 🗂️ Estructura del proyecto
src/
├── app/
│ ├── public/ # Login / Registro
│ └── private/ # Área autenticada
│ ├── container/ # Layout: cabecera, menú lateral, dashboard
│ ├── Membresia/ # CRUD de membresías
│ └── Producto/ # CRUD de productos
├── models/ # Tipado fuerte (Users, Products, Bills…)
├── services/ # Axios: GET/POST/PUT/DELETE + AccesoService
├── routes/ # routerMain.tsx + ruteoInterno.tsx
├── security/ # vigilante.tsx (auth guard)
├── utilities/
│ ├── dominios/ # urls.tsx, opcionesMenu.tsx
│ ├── funciones/ # mensajes.tsx (toastify)
│ └── hooks/ # useFormulario.tsx
└── shared/ # Componentes globales (Error.tsx)


✅ Código **limpio, tipado, reutilizable y fácil de escalar**.

---

## 🔐 Autenticación & Seguridad

- JWT almacenado en `localStorage` (con borrado explícito al salir)
- `vigilante.tsx`: protege rutas privadas y redirige según rol
- Interceptores de Axios: inyectan `Authorization: Bearer <token>` automáticamente
- Validación de formularios en tiempo real + mensajes visuales claros

> 🔐 *Nada de "pantalla blanca si no estás logueado": cada paso está blindado y guiado.*

---

## 🚀 Cómo ejecutarlo localmente

```bash
# 1. Clonar
git clone https://github.com/Felipe7Blanco/FrontendPowerGym.git
cd FrontendPowerGym
```
# 2. Instalar dependencias
yarn install   # o npm install

# 3. Configurar API (opcional: .env.local)
# Crea un archivo `.env.local` en la raíz:
REACT_APP_API_URL=http://localhost:3550

# 4. Levantar el servidor
yarn dev       # o npm run dev

# 🌐 Se conecta automáticamente a tu backend local → asegúrate de tener PowerGym API corriendo en :3550.

🔹 Desarrollado con ❤️, sudor y proteína por Felipe
📍 Colombia 🇨🇴 | Frontend + Backend Developer | Systems Engineering
⚡ PowerGym Frontend — porque un gran backend merece una interfaz digna de campeón.
