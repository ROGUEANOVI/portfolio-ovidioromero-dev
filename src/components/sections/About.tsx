import { SectionTitle } from "@/components/shared/SectionTitle";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experience";

export function About() {
  return (
    <section id="about" className="bg-primary/5">
      <div className="container-custom section-padding">
        <SectionTitle
          title="Sobre mí"
          subtitle="Conoce más sobre mi trayectoria profesional y habilidades técnicas"
          centered
        />

        <div className="mx-auto max-w-4xl">
          {/* Profile */}
          <div className="mb-16">
            <h3 className="mb-4 text-2xl font-bold text-primary">
              Perfil Profesional
            </h3>
            <p className="text-lg leading-relaxed text-text-secondary">
              Profesional en Ingeniería Electrónica y especialista en Desarrollo
              de Software, con dos años de experiencia en el diseño de
              soluciones tecnológicas innovadoras. He liderado y colaborado en
              proyectos que incluyen el diseño, desarrollo, mantenimiento,
              documentación técnica y pruebas de aplicaciones web, utilizando
              arquitecturas modernas como microservicios, Web Components y
              tecnologías como SQL, Power BI, Python, FastAPI, C#, .NET,
              JavaScript, TypeScript, Angular y React.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-secondary">
              Mi pasión por los nuevos desafíos me impulsa a optimizar procesos
              y a mejorar continuamente. Además, me mantengo en constante
              actualización sobre tendencias en arquitectura de software y
              metodologías ágiles, con el objetivo de ofrecer soluciones
              eficientes y de calidad.
            </p>
          </div>

          {/* Experience Highlights */}
          <div className="mb-16">
            <h3 className="mb-6 text-2xl font-bold text-primary">
              Experiencia Reciente
            </h3>
            <div className="space-y-6">
              {experiences.slice(0, 2).map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-lg border border-border bg-secondary p-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-primary">
                        {exp.position}
                      </h4>
                      <p className="text-accent">{exp.company}</p>
                    </div>
                    <span className="text-sm text-text-secondary">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-3 text-text-secondary">{exp.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="mb-6 text-2xl font-bold text-primary">
              Habilidades Técnicas
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {skills.map((skillCategory) => (
                <div
                  key={skillCategory.category}
                  className="rounded-lg border border-border bg-secondary p-6"
                >
                  <h4 className="mb-3 font-semibold text-primary">
                    {skillCategory.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillCategory.items.map((item) => (
                      <span
                        key={item}
                        className="text-sm text-text-secondary"
                      >
                        {item}
                        {skillCategory.items.indexOf(item) !==
                          skillCategory.items.length - 1 && ","}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
