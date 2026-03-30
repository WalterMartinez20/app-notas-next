# 📝 Keep Clone (App de Notas)

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

Una aplicación de notas full-stack inspirada en el diseño y la funcionalidad de Google Keep. Permite a los usuarios crear, editar, archivar y organizar notas con un editor de texto enriquecido construido 100% desde cero (sin librerías externas), soporte para imágenes y sincronización en tiempo real.

## ✨ Características Principales

- **Autenticación Segura:** Registro e inicio de sesión gestionado por Supabase Auth.
- **Editor de Texto Enriquecido Nativo:** * Soporte para **Negrita**, *Cursiva\*.
  - Listas con viñetas y listas numeradas.
  - Checkboxes interactivos nativos (estilo TODO list).
- **Gestión de Medios:** Sube y adjunta imágenes a tus notas (almacenadas en Supabase Storage).
- **Organización:** \* Cambia el color de fondo de cada nota (paleta personalizada).
  - Archiva notas para limpiar tu espacio de trabajo principal.
  - Búsqueda instantánea en tiempo real mediante parámetros en la URL.
- **Diseño Responsivo:** Interfaz adaptable para dispositivos móviles y escritorio utilizando Tailwind CSS.
- **Notificaciones:** Alertas interactivas con `react-hot-toast` para confirmar acciones (crear, editar, eliminar, archivar).

## 🛠️ Tecnologías Utilizadas

- **Frontend:** [Next.js](https://nextjs.org/) (App Router), React 19, TypeScript.
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/).
- **Backend & Base de Datos:** [Supabase](https://supabase.com/) (PostgreSQL).
- **Gestión de Estado:** React Context API & Custom Hooks.
- **Notificaciones:** React Hot Toast.

## 🚀 Instalación y Uso Local

Sigue estos pasos para ejecutar el proyecto en tu máquina local:

### 1. Clonar el repositorio

```bash
git clone [https://github.com/WalterMartinez20/app-notas-next.git](https://github.com/WalterMartinez20/app-notas-next.git)
cd app-notas
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto y añade tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase_aqui
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## 🗄️ Estructura de la Base de Datos (Supabase)

El proyecto requiere las siguientes tablas en Supabase:

- `profiles`: Guarda la información pública de los usuarios (id, full_name, avatar_url).
- `notes`: Guarda las notas (id, user_id, title, content, color, image_url, is_archived, created_at).

_(Asegúrate de tener configuradas las políticas RLS - Row Level Security para que cada usuario solo vea sus propias notas)._

## 👨‍💻 Autor

**Walter** - Engineering Student at Gerardo Barrios University (El Salvador), passionate about building robust backend architectures and scalable full-stack applications.

- [Connect on LinkedIn](https://www.linkedin.com/in/walter-martínez-4712162b7)
- [Follow on GitHub](https://github.com/WalterMartinez20)

---

_This project was created as a technical portfolio demonstration._

⭐️ Si este proyecto te resultó útil, ¡no dudes en darle una estrella!
