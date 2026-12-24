import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Check, Plus } from 'lucide-react';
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

const heroSignals = [
  { label: 'IA aplicada', value: 'criterio + velocidad', position: 'one' },
  { label: 'Procesos conectados', value: 'menos fricción', position: 'two' },
  { label: 'Software a medida', value: 'base para crecer', position: 'three' },
] as const;

export function AlethiaHome() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <main className="alethia-home">
      <section className="alethia-hero" aria-labelledby="alethia-hero-title">
        <div className="alethia-hero-stage">
          <div className="alethia-hero-noise" aria-hidden="true" />
          <div className="alethia-hero-grid" aria-hidden="true" />
          <div className="alethia-hero-orbit alethia-hero-orbit--one" aria-hidden="true" />
          <div className="alethia-hero-orbit alethia-hero-orbit--two" aria-hidden="true" />
          <div className="alethia-hero-art" aria-hidden="true">
            <Image
              src="/images/brand/sinergia-hero-systems.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="alethia-hero-art-image"
            />
            <div className="alethia-hero-art-glow" />
          </div>

          <div className="alethia-hero-topline">
            <span>SinergIA Tech</span>
            <span>Software · IA · Automatización</span>
          </div>

          <div className="alethia-hero-signals" aria-hidden="true">
            {heroSignals.map((signal) => (
              <div key={signal.label} className={`alethia-signal alethia-signal--${signal.position}`}>
                <span className="alethia-signal-dot"><span /></span>
                <span><strong>{signal.label}</strong><small>{signal.value}</small></span>
              </div>
            ))}
          </div>

          <div className="alethia-hero-copy">
            <p className="alethia-kicker">{brandContent.hero.eyebrow}</p>
            <h1 id="alethia-hero-title">
              Sistemas que
              <span>mueven ideas.</span>
            </h1>
            <p className="alethia-hero-description">
              Diseño, software e inteligencia artificial para convertir operaciones complejas en experiencias claras y accionables.
            </p>
            <div className="alethia-hero-actions">
              <Link href="/contacto#formulario-contacto" className="alethia-button alethia-button--light">
                Hablemos <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="#alethia-servicios" className="alethia-scroll-link">
                Explorar <ArrowDownRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="alethia-hero-story">
            <span className="alethia-story-label">De la idea al sistema</span>
            <p>Conectamos estrategia, diseño y tecnología para que cada decisión tenga una siguiente acción.</p>
          </div>

          <div className="alethia-hero-scroll" aria-hidden="true">
            <span>Scroll para descubrir</span>
            <i />
          </div>
        </div>
      </section>

      <section className="alethia-intro" aria-labelledby="alethia-intro-title">
        <div className="alethia-section-meta"><span>01</span><span>La oportunidad</span></div>
        <div className="alethia-intro-grid">
          <h2 id="alethia-intro-title">La complejidad también puede sentirse simple.</h2>
          <div>
            <p>{brandContent.positioning}</p>
            <Link href="/nosotros" className="alethia-inline-link">Conoce nuestra forma de trabajar <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="alethia-proof-strip" aria-label="Principios de SinergIA Tech">
          <span><Check aria-hidden="true" /> Claridad desde el inicio</span>
          <span><Check aria-hidden="true" /> Código que puede evolucionar</span>
          <span><Check aria-hidden="true" /> Decisiones con contexto</span>
        </div>
      </section>

      <section id="alethia-servicios" className="alethia-services" aria-labelledby="alethia-services-title">
        <div className="alethia-section-meta"><span>02</span><span>Lo que construimos</span></div>
        <div className="alethia-section-heading">
          <h2 id="alethia-services-title">Una capa digital para cada reto real.</h2>
          <p>Desde una primera presencia hasta una operación conectada, construimos lo que el negocio necesita ahora y dejamos preparada la siguiente etapa.</p>
        </div>
        <div className="alethia-service-list">
          {serviceCapabilities.map((service) => (
            <Link key={service.id} href={`/servicios#${service.id}`} className="alethia-service-row">
              <span className="alethia-service-index">{service.index}</span>
              <span className="alethia-service-title">{service.shortTitle}</span>
              <span className="alethia-service-summary">{service.summary}</span>
              <span className="alethia-service-action"><Plus aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="alethia-work" aria-labelledby="alethia-work-title">
        <div className="alethia-section-meta"><span>03</span><span>Trabajo seleccionado</span></div>
        <div className="alethia-section-heading alethia-section-heading--work">
          <h2 id="alethia-work-title">Sistemas que ya están en movimiento.</h2>
          <Link href="/proyectos" className="alethia-inline-link">Ver todos los proyectos <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="alethia-project-grid">
          {projects.map((project, index) => (
            <Link key={project.slug} href={`/proyectos/${project.slug}`} className={`alethia-project-card alethia-project-card--${index + 1}`}>
              <div className="alethia-project-image">
                <Image
                  src={projectImages[project.slug]}
                  alt={`Visual conceptual de SinergIA Tech para ${project.name}`}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  className="alethia-project-image-content"
                />
                <span className="alethia-project-arrow"><ArrowUpRight aria-hidden="true" /></span>
              </div>
              <div className="alethia-project-meta"><strong>{project.name}</strong><span>{project.category}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="alethia-contact" aria-labelledby="alethia-contact-title">
        <div className="alethia-section-meta"><span>04</span><span>Siguiente movimiento</span></div>
        <div className="alethia-contact-grid">
          <div>
            <h2 id="alethia-contact-title">Tu próximo sistema empieza aquí.</h2>
            <p>Cuéntanos qué quieres mejorar. Ordenamos el reto, encontramos el punto de mayor impacto y definimos una primera entrega concreta.</p>
            <Link href="/contacto#formulario-contacto" className="alethia-button alethia-button--dark">Cuéntanos tu proyecto <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="alethia-contact-form"><QuickLeadForm source="inicio" /></div>
        </div>
      </section>
    </main>
  );
}
