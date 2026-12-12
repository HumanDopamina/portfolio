import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import BackgroundDecor from './components/BackgroundDecor'
import CvDownloadButton from './components/CvDownloadButton'
import HeroRole from './components/HeroRole'
import { IntroContext } from './components/IntroContext'
import Preloader from './components/Preloader'
import Reveal from './components/Reveal'
import Section from './components/Section'
import Sidebar from './components/Sidebar'
import { buttonGhost, buttonPrimary } from './components/buttonStyles'
import { ArrowRightIcon } from './components/icons'
import { site } from './data/site'
import { useScrollSpy } from './hooks/useScrollSpy'
import ProjectPage from './pages/ProjectPage'
import { useLocation } from './router'
import About from './sections/About'
import Approach from './sections/Approach'
import Contact from './sections/Contact'
import Demos from './sections/Demos'
import Experience from './sections/Experience'
import Projects from './sections/Projects'

function App() {
  const location = useLocation()
  const projectMatch = location.pathname.match(/^\/proyectos\/([^/]+)$/)
  const isProjectRoute = Boolean(projectMatch)
  const project = projectMatch
    ? site.projects.find((item) => item.slug === projectMatch[1])
    : null
  const projectIndex = project ? site.projects.indexOf(project) : -1
  const nextProject =
    projectIndex >= 0
      ? site.projects[(projectIndex + 1) % site.projects.length]
      : null

  const [activeSection, setActiveSection] = useScrollSpy()
  const [showPreloader, setShowPreloader] = useState(!isProjectRoute)
  const [preloaderExiting, setPreloaderExiting] = useState(false)
  const [introReady, setIntroReady] = useState(isProjectRoute)
  const heroRoles = site.heroRoles ?? []
  const firstNavigation = useRef(true)

  // El barrido del hero arranca justo cuando termina el preloader,
  // así se ve completo una sola vez por carga/recarga de la página.
  const revealDuration = Math.max(site.name.length - 1, 1) * 90
  const roleDuration = 500
  const pause = 900
  const exitDuration = 600
  const exitStart = revealDuration + roleDuration + pause
  const heroSweepDelay = exitStart + exitDuration

  // Tema único con la paleta definida en src/styles/themes.css
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = 'palette'
  }, [])

  useEffect(() => {
    if (firstNavigation.current) {
      firstNavigation.current = false
      const navigationEntry = performance.getEntriesByType('navigation')[0]
      const isReload = navigationEntry?.type === 'reload'

      if (isReload) {
        if (window.location.hash) {
          window.history.replaceState(
            null,
            '',
            `${window.location.pathname}${window.location.search}`,
          )
        }
        window.scrollTo(0, 0)
        return
      }
    }

    // Los enlaces directos con hash deben respetar su sección.
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: 'instant',
          block: 'start',
        })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    if (showPreloader) {
      document.body.style.overflow = 'hidden'
    } else {
      const navigationEntry = performance.getEntriesByType('navigation')[0]
      if (navigationEntry?.type === 'reload') {
        window.scrollTo(0, 0)
      }
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showPreloader])

  useEffect(() => {
    if (!showPreloader) return

    const exitTimer = window.setTimeout(() => setPreloaderExiting(true), exitStart)
    const hideTimer = window.setTimeout(() => {
      setShowPreloader(false)
      setIntroReady(true)
    }, heroSweepDelay)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(hideTimer)
    }
  }, [showPreloader, exitStart, heroSweepDelay])

  return (
    <IntroContext.Provider value={{ ready: introReady }}>
      <div className="relative isolate min-h-svh">
        {showPreloader && !isProjectRoute && (
          <Preloader exiting={preloaderExiting} />
        )}
        <BackgroundDecor />
        <CvDownloadButton />
        <Sidebar
          active={isProjectRoute ? 'proyectos' : activeSection}
          onNavigate={setActiveSection}
        />

        <main className="relative z-10 px-[var(--gutter)] pt-[calc(88px+env(safe-area-inset-top))] side:ml-[var(--side-w)] side:w-[calc(100%-var(--side-w))] side:px-[var(--main-px)] side:pt-0">
          {isProjectRoute ? (
            <ProjectPage project={project} nextProject={nextProject} />
          ) : (
            <>
              <Section
                id="inicio"
                innerClassName="flex min-h-[calc(100svh-88px-env(safe-area-inset-top))] flex-col justify-center py-6 pb-8 side:min-h-svh side:py-16"
              >
                <Reveal delay={0}>
                  <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-accent">
                    <span
                      aria-hidden="true"
                      className="mr-[0.55em] inline-block h-px w-[1.6em] bg-current align-middle"
                    />
                    Hola, soy Leo!
                  </p>
                </Reveal>
                <Reveal delay={0}>
                  <h1
                    className="mt-4 min-h-[2.2em] max-w-full text-[clamp(2rem,1.5rem+2.4vw,3.5rem)] leading-[1.05] tracking-[-0.03em]"
                    aria-label={heroRoles.join(' ')}
                  >
                    <HeroRole lines={heroRoles} startDelay={heroSweepDelay} />
                  </h1>
                </Reveal>

                <Reveal delay={1100}>
                  <p className="mt-4 max-w-[58ch] text-base leading-[1.75] text-muted">
                    {site.tagline}
                  </p>
                </Reveal>

                <Reveal delay={1300}>
                  <div className="mt-9 flex flex-wrap gap-[14px]">
                    <a className={`group ${buttonPrimary}`} href="#proyectos">
                      Ver proyectos
                      <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                    <a className={buttonGhost} href="#contacto">
                      Contacto
                    </a>
                  </div>
                </Reveal>
              </Section>

              <About />

              <Approach />

              <Experience />

              <Projects />

              <Demos />

              <Contact />
            </>
          )}
        </main>
      </div>
    </IntroContext.Provider>
  )
}

export default App
