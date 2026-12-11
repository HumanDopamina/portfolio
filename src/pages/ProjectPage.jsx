import { useEffect } from 'react'
import ProjectGallery from '../components/ProjectGallery'
import Reveal from '../components/Reveal'
import Tags from '../components/Tags'
import { buttonGhost } from '../components/buttonStyles'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from '../components/icons'
import { site } from '../data/site'
import AppLink from '../components/AppLink'

function DetailSection({ title, delay = 0, children }) {
  return (
    <Reveal as="section" delay={delay}>
      <h2 className="mb-4 flex items-center gap-3 font-heading text-[clamp(1.4rem,2.4vw,1.8rem)] font-bold tracking-[-0.02em]">
        <span className="h-[2px] w-7 shrink-0 bg-accent" aria-hidden="true" />
        {title}
      </h2>
      <div className="space-y-4 text-base leading-[1.75] text-ink-soft">
        {children}
      </div>
    </Reveal>
  )
}

function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-[50rem] flex-col justify-center py-16">
      <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-accent">
        Proyecto no encontrado
      </p>
      <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-black leading-[1.02] tracking-[-0.04em]">
        Este proyecto no existe
      </h1>
      <p className="mt-4 max-w-[52ch] text-base leading-[1.75] text-muted">
        Puede que el enlace haya cambiado o que el proyecto ya no esté
        disponible.
      </p>
      <AppLink to="/#proyectos" className={`${buttonGhost} mt-8 w-fit`}>
        <ArrowLeftIcon />
        Volver a proyectos
      </AppLink>
    </div>
  )
}

function ProjectPage({ project, nextProject }) {
  useEffect(() => {
    document.title = project
      ? `${project.name} · ${site.name}`
      : `Proyecto no encontrado · ${site.name}`

    return () => {
      document.title = `${site.name} · Portfolio`
    }
  }, [project])

  if (!project) return <ProjectNotFound />

  const study = project.caseStudy

  return (
    <article className="mx-auto w-full max-w-[78rem] py-10 sm:py-14 lg:py-16">
      <AppLink
        to="/#proyectos"
        className="group inline-flex items-center gap-2 font-mono text-[0.74rem] font-medium uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-accent"
      >
        <ArrowLeftIcon className="transition-transform duration-200 group-hover:-translate-x-0.5" />
        Volver a proyectos
      </AppLink>

      <Reveal as="header" className="mb-12 mt-8 sm:mb-14 sm:mt-10">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6 sm:gap-8">
          <div className="min-w-0">
            <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.14em] text-accent">
              {project.kind}
            </p>
            <h1 className="mt-3 max-w-[20ch] text-[clamp(2.2rem,1.4rem+4.4vw,4.4rem)] font-black leading-[0.98] tracking-[-0.045em]">
              {project.name}
            </h1>
          </div>
          <span className="shrink-0 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-muted">
            {project.year}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.8rem] font-medium text-ink transition-colors duration-200 hover:text-accent"
            >
              Código fuente
              <ArrowUpRightIcon className="transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.8rem] font-medium text-ink transition-colors duration-200 hover:text-accent"
            >
              Ver demo
              <ArrowUpRightIcon className="transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" />
            </a>
          )}

          {project.demoAdmin && (
            <a
              href={project.demoAdmin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[0.8rem] font-medium text-ink transition-colors duration-200 hover:text-accent"
            >
              Panel de administración
              <ArrowUpRightIcon className="transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px]" />
            </a>
          )}

          <span className="font-mono text-[0.8rem] text-muted">
            Rol: {study.role}
          </span>
        </div>
      </Reveal>

      <section aria-labelledby="galeria-proyecto" className="mb-14 sm:mb-16">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="galeria-proyecto"
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted"
          >
            Galería del proyecto
          </h2>
          <span className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted">
            {study.gallery.length} capturas
          </span>
        </div>

        <ProjectGallery project={project} />
      </section>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <DetailSection title="Descripción">
            <p className="text-[1.05rem] leading-[1.8] text-ink-soft">
              {study.lead}
            </p>
          </DetailSection>

          <DetailSection title="El problema" delay={60}>
            <p>{study.problem}</p>
          </DetailSection>

          <DetailSection title="La solución" delay={60}>
            <p>{study.solution}</p>
          </DetailSection>

          <DetailSection title="Mi rol" delay={60}>
            <p>{study.roleSummary}</p>
          </DetailSection>

          <DetailSection title="Contribuciones clave" delay={60}>
            <ul className="space-y-4">
              {study.contributions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-[0.62em] size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </DetailSection>
        </div>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-sm border border-line bg-surface/70 p-5 sm:p-6">
            <h2 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
              Tech stack
            </h2>

            <div className="mt-5 space-y-5">
              {study.stack.map((group) => (
                <div key={group.label}>
                  <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted/80">
                    {group.label}
                  </h3>
                  <Tags tags={group.items} className="mt-2.5" active />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-sm border border-line p-5 sm:p-6">
            <h2 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
              Ficha
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-3">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                  Año
                </dt>
                <dd className="font-medium">{project.year}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line-soft pb-3">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                  Tipo
                </dt>
                <dd className="text-right font-medium">{project.kind}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted">
                  Rol
                </dt>
                <dd className="text-right font-medium">{study.role}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <nav
        aria-label="Navegación entre proyectos"
        className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6"
      >
        <AppLink to="/#proyectos" className={buttonGhost}>
          <ArrowLeftIcon />
          Todos los proyectos
        </AppLink>

        {nextProject && nextProject.slug !== project.slug && (
          <AppLink
            to={`/proyectos/${nextProject.slug}`}
            className="group inline-flex items-center gap-4 text-right"
          >
            <span>
              <span className="block font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">
                Siguiente proyecto
              </span>
              <span className="mt-1 block font-heading text-lg font-bold tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent">
                {nextProject.name}
              </span>
            </span>
            <span className="grid size-10 place-items-center rounded-sm border border-line bg-surface text-muted transition-colors duration-200 group-hover:border-accent/50 group-hover:text-accent">
              <ArrowRightIcon />
            </span>
          </AppLink>
        )}
      </nav>
    </article>
  )
}

export default ProjectPage
