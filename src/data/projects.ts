import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "safyra-platform",
    title: "SAFYRA - Plataforma Multi-Programa",
    description:
      "Plataforma de gestión de proyectos sociales que integra múltiples programas (SIPACE y SAFYRA). Arquitectura multi-programa con .NET y Angular, integrando bases de datos SQL Server y PostgreSQL para seguimiento de proyectos de impacto social.",
    technologies: [
      ".NET Core",
      "Angular",
      "SQL Server",
      "PostgreSQL",
      "Azure DevOps",
      "Telerik UI",
      "Kendo UI",
    ],
    featured: true,
    image: "/images/projects/placeholder-1.jpg",
  },
  {
    id: "enterprise-web-app",
    title: "Sistema de Gestión Empresarial",
    description:
      "Aplicación web modular para gestión empresarial desarrollada con Angular y ASP.NET Core. Incluye integración con servicios externos mediante APIs REST, sistema de autenticación y autorización, y módulos de reportería.",
    technologies: [
      "Angular",
      "ASP.NET Core",
      "SQL Server",
      "Azure",
      "CI/CD",
    ],
    featured: true,
    image: "/images/projects/placeholder-2.jpg",
  },
  {
    id: "api-integration-service",
    title: "Servicio de Integración API",
    description:
      "Microservicio desarrollado con Python y FastAPI para integración con múltiples servicios externos. Implementa autenticación OAuth2, rate limiting, caching y documentación automática con Swagger/OpenAPI.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Redis",
    ],
    featured: true,
    image: "/images/projects/placeholder-3.jpg",
    githubUrl: "#",
  },
  {
    id: "bi-dashboard",
    title: "Dashboard de Análisis de Datos",
    description:
      "Dashboard interactivo de análisis y visualización de datos empresariales usando Power BI. Integración con múltiples fuentes de datos, ETL automatizado y reportes programados.",
    technologies: ["Power BI", "SQL Server", "Azure", "DAX", "Power Query"],
    image: "/images/projects/placeholder-4.jpg",
  },
  {
    id: "portfolio-web",
    title: "Portafolio Web Profesional",
    description:
      "Portafolio web personal desarrollado con Next.js 15, TypeScript y Tailwind CSS. Incluye sistema de blog con MDX, formulario de contacto funcional y optimización SEO.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Resend",
    ],
    featured: false,
    image: "/images/projects/placeholder-5.jpg",
    githubUrl: "https://github.com/ROGUEANOVI/portfolio-ovidioromero-dev",
    liveUrl: "https://ovidioromero.dev",
  },
];
