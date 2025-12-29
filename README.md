# Portfolio Profesional - Ovidio Romero

Portafolio web profesional de Ovidio Romero, Ingeniero Electrónico y Desarrollador Full Stack especializado en .NET Core y Angular.

## 🚀 Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form + Zod
- **Email:** Resend
- **Icons:** Lucide React

## 📋 Características

- ✅ Diseño responsive y minimalista
- ✅ Sección Hero con presentación profesional
- ✅ Sección About con experiencia y habilidades
- ✅ Showcase de proyectos
- ✅ Formulario de contacto funcional
- ✅ SEO optimizado

## 🛠️ Desarrollo

### Requisitos Previos

- Node.js 18+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus credenciales de Resend
```

### Comandos

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint

# Formatear código
npm run format
```

## 📁 Estructura del Proyecto

```
portfolio-ovidioromero-dev/
├── public/              # Archivos estáticos
├── src/
│   ├── app/            # App Router de Next.js
│   ├── components/     # Componentes React
│   ├── data/           # Datos estáticos (proyectos, experiencia)
│   ├── lib/            # Utilidades y configuraciones
│   └── types/          # Tipos TypeScript
├── .env.example        # Template de variables de entorno
└── ...configs          # Archivos de configuración
```

## 🚢 Deploy

Este proyecto está diseñado para desplegarse en Hostinger con el dominio ovidioromero.dev.

### Configuración de Deploy

1. Conectar repositorio GitHub en Hostinger
2. Configurar build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Agregar variables de entorno desde `.env.example`
4. Configurar dominio personalizado

## 📝 Licencia

© 2025 Ovidio Romero. Todos los derechos reservados.

## 📧 Contacto

- Email: ovidioromero66@gmail.com
- LinkedIn: [linkedin.com/in/ovidio-romero](https://linkedin.com/in/ovidio-romero)
- GitHub: [github.com/ROGUEANOVI](https://github.com/ROGUEANOVI)
