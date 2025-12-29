import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section id="home" className="min-h-screen pt-20">
      <div className="container-custom section-padding flex min-h-[calc(100vh-5rem)] flex-col justify-center">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl">
            Ovidio Romero
          </h1>
          <p className="mt-4 text-xl text-text-secondary sm:text-2xl">
            Ingeniero Electrónico & Desarrollador Full Stack
          </p>
          <p className="mt-6 text-lg leading-8 text-text-secondary">
            Especializado en{" "}
            <span className="font-semibold text-accent">.NET Core</span>,{" "}
            <span className="font-semibold text-accent">Angular</span> y{" "}
            <span className="font-semibold text-accent">React</span>.
            Transformando ideas en soluciones tecnológicas innovadoras con más
            de 2 años de experiencia en desarrollo de aplicaciones empresariales.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="#projects">
              <Button size="lg" className="group">
                Ver Proyectos
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#contact">
              <Button variant="outline" size="lg">
                Contactar
              </Button>
            </Link>
            <a
              href="/cv-ovidio-romero.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost" size="lg" className="group">
                <Download className="mr-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
                Descargar CV
              </Button>
            </a>
          </div>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent"></div>
              <span>Disponible para proyectos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-text">2+</span>
              <span>Años de experiencia</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-text">5+</span>
              <span>Proyectos completados</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
