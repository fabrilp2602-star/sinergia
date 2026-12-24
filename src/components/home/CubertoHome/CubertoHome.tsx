import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { BrandBand } from '@/components/home/BrandBand';
import { QuickLeadForm } from '@/components/home/QuickLead/QuickLeadForm';
import { getFeaturedProjects } from '@/content/projects';
import { serviceCapabilities } from '@/content/services';
import { brandContent } from '@/content/brand';

const projectImages: Record<string, string> = {
  'energy-engine': '/images/brand/sinergia-hero-systems.png',
  electroformacion: '/images/brand/sinergia-process-flow.png',
  vermilion: '/images/brand/sinergia-ai-core.png',
  'nexo-talento': '/images/brand/sinergia-data-network.png',
};

const serviceTones = ['coral', 'violet', 'lime', 'sky', 'yellow', 'ink'] as const;

export function CubertoHome() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <div className="cuberto-home">
      <section className="cuberto-hero" aria-labelledby="titulo-hero-cuberto">
        <Reveal variant="masked-line">
          <p className="cuberto-eyebrow">Estudio de software y automatización · Ecuador</p>
        </Reveal>
        <Reveal variant="masked-line" delayMs={80}>
          <h1 id="titulo-hero-cuberto">
            Tecnología que convierte
            <span> ideas en movimiento.</span>
          </h1>
        </Reveal>
        <Reveal delayMs={160}>
          <p className="cuberto-hero-copy">
            Diseñamos sitios, plataformas y automatizaciones para que tu negocio avance con más claridad, velocidad y control.
          </p>
        </Reveal>

        <Reveal className="cuberto-hero-media" delayMs={220} variant="dissolve">
          <div className="cuberto-media-frame" style={{ position: 'relative' }}>
            <Image
              src="/images/brand/sinergia-hero-systems.png"
              alt="Visual abstracto de sistemas digitales de SinergIA Tech"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 1180px"
              className="cuberto-media-image"
            />
            <div className="cuberto-media-shade" aria-hidden="true" />
            <div className="cuberto-media-caption">
              <span>Dirección visual</span>
              <strong>Sistemas que conectan negocio y tecnología</strong>
            </div>
            <Link href="/proyectos/vermilion" className="cuberto-round-arrow" aria-label="Ver proyecto Vermilion">
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <BrandBand />

      <section className="cuberto-intro" aria-labelledby="titulo-intro-cuberto">
        <Reveal>
          <div className="cuberto-section-label"><span>01</span><span>Qué hacemos</span></div>
        </Reveal>
        <div className="cuberto-intro-grid">
          <Reveal>
            <h2 id="titulo-intro-cuberto">Hacemos visible lo complejo.</h2>
          </Reveal>
          <Reveal delayMs={100}>
            <div>
              <p className="cuberto-lead-copy">{brandContent.positioning}</p>
              <Link href="/servicios" className="cuberto-text-link">Conoce nuestras capacidades <ArrowRight aria-hidden="true" /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="servicios" className="cuberto-services" aria-labelledby="titulo-servicios-cuberto">
        <div className="cuberto-section-heading">
          <Reveal>
            <div className="cuberto-section-label"><span>02</span><span>Servicios</span></div>
            <h2 id="titulo-servicios-cuberto">Lo que podemos construir juntos.</h2>
          </Reveal>
        </div>
        <div className="cuberto-service-list">
          {serviceCapabilities.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 45}>
              <Link href={`/servicios#${service.id}`} className={`cuberto-service-row cuberto-service-row--${serviceTones[index]}`}>
                <span className="cuberto-service-index">{service.index}</span>
                <span className="cuberto-service-title">{service.shortTitle}</span>
                <span className="cuberto-service-summary">{service.summary}</span>
                <span className="cuberto-service-action" aria-hidden="true"><Plus /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="proyectos" className="cuberto-work" aria-labelledby="titulo-work-cuberto">
        <Reveal>
          <div className="cuberto-section-label"><span>03</span><span>Trabajo seleccionado</span></div>
          <div className="cuberto-work-heading">
            <h2 id="titulo-work-cuberto">Productos que ya están funcionando.</h2>
            <Link href="/proyectos" className="cuberto-pill-link">Ver todo el portafolio <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </Reveal>
        <div className="cuberto-project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delayMs={index * 70} className={index % 3 === 0 ? 'cuberto-project-card-wrap cuberto-project-card-wrap--wide' : 'cuberto-project-card-wrap'}>
              <Link href={`/proyectos/${project.slug}`} className="cuberto-project-card">
                <div className={`cuberto-project-image cuberto-project-image--${index + 1}`} style={{ position: 'relative' }}>
                  {projectImages[project.slug] ? (
                    <Image
                      src={projectImages[project.slug]}
                      alt={`Visual conceptual en la identidad de SinergIA Tech para ${project.name}`}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                      className="cuberto-project-image-content"
                    />
                  ) : null}
                  <span className="cuberto-project-arrow"><ArrowUpRight aria-hidden="true" /></span>
                </div>
                <div className="cuberto-project-meta">
                  <div><strong>{project.name}</strong><span>{project.category}</span></div>
                  <span>{project.relationshipLabel}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cuberto-proof" aria-labelledby="titulo-proof-cuberto">
        <Reveal>
          <div className="cuberto-section-label"><span>04</span><span>Por qué SinergIA</span></div>
          <h2 id="titulo-proof-cuberto">Diseño, ingeniería y criterio en la misma mesa.</h2>
        </Reveal>
        <div className="cuberto-proof-grid">
          <Reveal delayMs={90}>
            <p>{brandContent.hero.subtitle} Trabajamos por etapas claras, con alcance visible y una base técnica lista para evolucionar.</p>
            <Link href="/nosotros" className="cuberto-text-link">Conoce cómo trabajamos <ArrowRight aria-hidden="true" /></Link>
          </Reveal>
          <Reveal delayMs={150}>
            <div className="cuberto-stats">
              <div><strong>06</strong><span>capacidades conectadas</span></div>
              <div><strong>04</strong><span>proyectos en producción</span></div>
              <div><strong>01</strong><span>equipo para acompañarte</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="cotizar" className="cuberto-contact" aria-labelledby="titulo-contacto-cuberto">
        <div className="cuberto-contact-copy cuberto-entrance">
          <div>
            <div className="cuberto-section-label"><span>05</span><span>Hablemos</span></div>
            <h2 id="titulo-contacto-cuberto">Tu próximo sistema empieza con una conversación.</h2>
            <p>Cuéntanos qué quieres mejorar. Te ayudamos a ordenar el reto y a convertirlo en un siguiente paso concreto.</p>
            <Link href="/contacto#formulario-contacto" className="cuberto-contact-button">Cuéntanos tu proyecto <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="cuberto-contact-form cuberto-entrance cuberto-entrance--delay">
          <QuickLeadForm source="inicio" />
        </div>
      </section>
    </div>
  );
}
