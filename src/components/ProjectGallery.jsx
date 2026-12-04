import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './icons'

function Placeholder({ project, index }) {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[radial-gradient(circle_at_18%_12%,color-mix(in_srgb,var(--color-accent)_12%,transparent),transparent_55%)] p-4 sm:p-7">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-line-soft) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-4">
        <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:text-[0.66rem]">
          <span
            className="size-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span className="truncate">{project.name}</span>
        </span>
        <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted sm:text-[0.66rem]">
          Vista {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
        <div className="w-full max-w-[34rem] overflow-hidden rounded-sm border border-line bg-bg/80 shadow-[0_30px_70px_-42px_var(--color-shadow)]">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5 sm:px-4">
            <span className="size-1.5 rounded-full bg-line sm:size-2" />
            <span className="size-1.5 rounded-full bg-line sm:size-2" />
            <span className="size-1.5 rounded-full bg-line sm:size-2" />
            <span className="ml-2 h-1.5 w-16 rounded-full bg-line-soft sm:w-28" />
          </div>

          <div className="grid grid-cols-[4.2rem_1fr] gap-3 p-3 sm:grid-cols-[7rem_1fr] sm:gap-4 sm:p-4">
            <div className="space-y-2 border-r border-line pr-3 sm:pr-4">
              <div className="h-1.5 w-10 rounded-full bg-accent/60 sm:w-14" />
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-1.5 rounded-full bg-line-soft"
                  style={{ width: `${62 - item * 8}%` }}
                />
              ))}
            </div>

            <div className="min-w-0">
              <div className="h-1.5 w-14 rounded-full bg-accent/50 sm:w-20" />
              <div className="mt-2 h-3 w-2/3 rounded-full bg-line" />
              <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-9 rounded-sm border border-line bg-surface/70 sm:h-16"
                  />
                ))}
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-line-soft" />
                <div className="h-1.5 w-4/5 rounded-full bg-line-soft" />
                <div className="hidden h-1.5 w-2/3 rounded-full bg-line-soft sm:block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ThumbPlaceholder({ index }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-bg p-2.5">
      <span className="size-1.5 rounded-full bg-accent/70" aria-hidden="true" />
      <div className="space-y-1">
        <div className="h-1 w-8 rounded-full bg-line" />
        <div className="h-1 w-5 rounded-full bg-line-soft" />
      </div>
      <span className="absolute bottom-1.5 right-2 font-mono text-[0.55rem] text-muted">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  )
}

function SlideVisual({ project, slide, index, compact = false }) {
  if (slide.image) {
    return (
      <img
        src={slide.image}
        alt={compact ? '' : (slide.alt ?? slide.label)}
        className={`h-full w-full ${compact ? 'object-cover' : 'object-contain'}`}
      />
    )
  }

  if (compact) return <ThumbPlaceholder index={index} />

  return <Placeholder project={project} index={index} />
}

function ProjectGallery({ project }) {
  const slides = project.caseStudy.gallery ?? []
  const [active, setActive] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)

  const count = slides.length
  const safeActive = count ? Math.min(active, count - 1) : 0
  const slide = slides[safeActive]

  useEffect(() => {
    if (!expanded || !count) return

    const trigger = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setExpanded(false)

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActive((current) => (current + 1) % count)
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActive((current) => (current - 1 + count) % count)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      trigger?.focus()
    }
  }, [expanded, count])

  if (!count) return null

  const goPrev = () =>
    setActive((current) => (current - 1 + count) % count)
  const goNext = () => setActive((current) => (current + 1) % count)
  const counter = `${String(safeActive + 1).padStart(2, '0')} / ${String(
    count,
  ).padStart(2, '0')}`

  return (
    <>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={goPrev}
          className="grid size-10 shrink-0 place-items-center rounded-sm border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent/50 hover:text-accent"
          aria-label="Captura anterior"
        >
          <ArrowLeftIcon />
        </button>

        <div className="flex flex-1 flex-wrap items-center justify-center gap-0.5">
          {slides.map((item, index) => (
            <button
              key={`${item.label}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              className="grid size-8 place-items-center"
              aria-label={`Ir a la captura ${index + 1}: ${item.label}`}
              aria-current={index === safeActive ? 'true' : undefined}
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  index === safeActive
                    ? 'w-6 bg-accent'
                    : 'w-1.5 bg-line hover:bg-muted'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="grid size-10 shrink-0 place-items-center rounded-sm border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent/50 hover:text-accent"
          aria-label="Captura siguiente"
        >
          <ArrowRightIcon />
        </button>
      </div>

      <div className="relative mt-4 aspect-[3/2] max-h-[600px] min-h-[280px] w-full overflow-hidden rounded-sm border border-line bg-surface">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setExpanded(true)}
          className="group relative block h-full w-full cursor-zoom-in text-left"
          aria-label={`Ampliar ${slide.label}`}
        >
          <SlideVisual project={project} slide={slide} index={safeActive} />

          <span className="absolute bottom-3 right-3 rounded-sm border border-line bg-bg/90 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            Ampliar
          </span>
        </button>
      </div>

      <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-3">
        {slides.map((item, index) => (
          <button
            key={`${item.label}-thumb-${index}`}
            type="button"
            onClick={() => setActive(index)}
            className={`relative aspect-[3/2] w-24 shrink-0 overflow-hidden rounded-sm border-2 bg-surface transition-[border-color,opacity] duration-200 sm:w-28 lg:w-32 ${
              index === safeActive
                ? 'border-accent opacity-100'
                : 'border-line opacity-75 hover:border-accent/50 hover:opacity-100'
            }`}
            aria-label={`Ver miniatura ${index + 1}: ${item.label}`}
            aria-current={index === safeActive ? 'true' : undefined}
          >
            <SlideVisual
              project={project}
              slide={item}
              index={index}
              compact
            />
          </button>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-[46rem] text-center" aria-live="polite">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
          {counter}
        </p>
        <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.02em] sm:text-2xl">
          {slide.label}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
          {slide.caption}
        </p>
        <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted/80">
          Haz clic en la imagen para ampliarla
        </p>
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-[120] flex flex-col bg-ink/95 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${project.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setExpanded(false)
          }}
        >
          <div className="flex items-center justify-between gap-4 text-bg">
            <p className="min-w-0 truncate font-mono text-[0.66rem] uppercase tracking-[0.12em] text-bg/70">
              {project.name} · {slide.label}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setExpanded(false)}
              className="grid size-10 shrink-0 place-items-center rounded-sm border border-bg/30 text-bg transition-colors duration-200 hover:border-bg/60"
              aria-label="Cerrar galería"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-4 sm:gap-6">
            <button
              type="button"
              onClick={goPrev}
              className="grid size-11 shrink-0 place-items-center rounded-sm border border-bg/30 text-bg transition-colors duration-200 hover:border-bg/60"
              aria-label="Captura anterior"
            >
              <ArrowLeftIcon />
            </button>

            <div className="relative flex h-full w-full max-w-[75rem] items-center justify-center overflow-hidden rounded-sm border border-bg/20 bg-bg/5">
              <SlideVisual
                project={project}
                slide={slide}
                index={safeActive}
              />
            </div>

            <button
              type="button"
              onClick={goNext}
              className="grid size-11 shrink-0 place-items-center rounded-sm border border-bg/30 text-bg transition-colors duration-200 hover:border-bg/60"
              aria-label="Captura siguiente"
            >
              <ArrowRightIcon />
            </button>
          </div>

          <div className="mx-auto max-w-[60rem] text-center text-bg">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-bg/60">
              {counter}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-bg/80">
              {slide.caption}
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default ProjectGallery
