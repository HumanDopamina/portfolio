import { useRef, useState } from 'react'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import Tags from '../components/Tags'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
} from '../components/icons'
import { site } from '../data/site'

const navButton =
  'grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink shadow-[0_16px_32px_-20px_var(--color-shadow)] transition-[color,border-color,background-color,opacity,scale] duration-200 hover:not-disabled:scale-105 hover:not-disabled:border-accent hover:not-disabled:bg-accent hover:not-disabled:text-on-accent disabled:cursor-default disabled:opacity-35'

const demoLink =
  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[0.72rem] font-medium text-muted transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--color-accent)_8%,transparent)] hover:text-accent [&_svg]:size-[13px]'

function DemoDots({ demos, active, onSelect }) {
  return demos.map((demo, index) => (
    <button
      key={demo.name}
      type="button"
      onClick={() => onSelect(index)}
      className={`h-[9px] rounded-full transition-[width,background-color] duration-300 ${
        index === active
          ? 'w-[26px] bg-accent'
          : 'w-[9px] bg-[color-mix(in_srgb,var(--color-ink)_20%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-accent)_55%,transparent)]'
      }`}
      aria-label={`Ir a la demo ${index + 1}: ${demo.name}`}
      aria-current={index === active ? 'true' : undefined}
    />
  ))
}

function DemoSlide({ demo }) {
  return (
    <li className="grid min-w-0 flex-[0_0_100%] grid-cols-1 bg-surface min-[720px]:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)]">
      <a
        href={demo.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-[1408/841] overflow-hidden border-b border-line-soft bg-surface min-[720px]:aspect-auto min-[720px]:border-b-0 min-[720px]:border-r"
      >
        <img
          src={demo.image}
          alt={`Captura de la demo ${demo.name}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(.3,.7,.3,1)] group-hover:scale-[1.02]"
        />

        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-ink/70 px-3 py-1.5 font-mono text-[0.66rem] font-medium text-bg opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          Ver demo
          <ArrowUpRightIcon />
        </span>
      </a>

      <div className="flex min-w-0 flex-col p-5 min-[720px]:p-6">
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-accent">
          Demo en vivo
        </p>

        <h3 className="mt-2 font-heading text-[1.32rem] font-black leading-[1.2] tracking-[-0.015em]">
          {demo.name}
        </h3>

        <p className="mt-2 text-[0.92rem] leading-[1.6] text-ink-soft">
          {demo.description}
        </p>

        <div className="-ml-2.5 mt-auto flex flex-wrap gap-1 pt-4">
          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            className={demoLink}
          >
            Ver demo
            <ArrowUpRightIcon />
          </a>

          {demo.admin && (
            <a
              href={demo.admin}
              target="_blank"
              rel="noopener noreferrer"
              className={demoLink}
            >
              Admin
              <ArrowUpRightIcon />
            </a>
          )}

          {demo.repo && (
            <a
              href={demo.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={demoLink}
            >
              <GitHubIcon />
              Código
            </a>
          )}
        </div>

        <Tags
          tags={demo.tags}
          className="mt-4 gap-[7px] border-t border-line-soft pt-4"
        />
      </div>
    </li>
  )
}

function Demos() {
  const demos = site.demos ?? []
  const [active, setActive] = useState(0)
  const touchStart = useRef(null)

  const count = demos.length
  const safeActive = count ? Math.min(active, count - 1) : 0

  if (!count) return null

  const goTo = (index) =>
    setActive(Math.min(Math.max(index, 0), count - 1))

  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStart.current == null) return

    const delta = event.changedTouches[0].clientX - touchStart.current
    touchStart.current = null

    if (Math.abs(delta) > 45) {
      goTo(safeActive + (delta < 0 ? 1 : -1))
    }
  }

  return (
    <Section id="demos" className="py-[clamp(2.5rem,6vw,4.5rem)]">
      <SectionHead num="05" title="Demos" />

      <Reveal>
        <div className="relative">
          <div className="overflow-hidden rounded-sm border border-line bg-surface">
            <ul
              className="flex list-none items-stretch transition-transform duration-[550ms] ease-[cubic-bezier(.3,.7,.3,1)]"
              style={{ transform: `translate3d(${safeActive * -100}%, 0, 0)` }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {demos.map((demo) => (
                <DemoSlide key={demo.name} demo={demo} />
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => goTo(safeActive - 1)}
            disabled={safeActive === 0}
            className={`${navButton} absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 min-[720px]:grid`}
            aria-label="Demo anterior"
          >
            <ArrowLeftIcon />
          </button>

          <button
            type="button"
            onClick={() => goTo(safeActive + 1)}
            disabled={safeActive === count - 1}
            className={`${navButton} absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 min-[720px]:grid`}
            aria-label="Demo siguiente"
          >
            <ArrowRightIcon />
          </button>

          <div className="mt-5 flex items-center justify-center gap-3 min-[720px]:hidden">
            <button
              type="button"
              onClick={() => goTo(safeActive - 1)}
              disabled={safeActive === 0}
              className={`${navButton} size-[42px]`}
              aria-label="Demo anterior"
            >
              <ArrowLeftIcon />
            </button>

            <div className="flex items-center justify-center gap-[9px]">
              <DemoDots demos={demos} active={safeActive} onSelect={goTo} />
            </div>

            <button
              type="button"
              onClick={() => goTo(safeActive + 1)}
              disabled={safeActive === count - 1}
              className={`${navButton} size-[42px]`}
              aria-label="Demo siguiente"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div className="mt-5 hidden items-center justify-center gap-[9px] min-[720px]:flex">
          <DemoDots demos={demos} active={safeActive} onSelect={goTo} />
        </div>
      </Reveal>
    </Section>
  )
}

export default Demos
