import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

const navItems = [
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const skills = [
  {
    title: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'C', 'Java'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'Tailwind CSS', 'Liquid Glass UI design'],
  },
  {
    title: 'Backend/DB',
    items: ['Node.js', 'Express', 'MongoDB', 'JWT Authentication'],
  },
  {
    title: 'Tools',
    items: ['GitHub Copilot Pro', 'Claude 3.5 Sonnet', 'Power BI', 'Git'],
  },
]

const projects = [
  {
    title: 'IPL Retro Player Dashboard',
    stack: 'Power BI',
    tag: 'In Progress',
    status: {
      stage: 'Early development',
      momentum: 'Low-to-moderate, with a recent feature commit',
      maturity: 'Not yet production-ready',
    },
    description:
      'A data analytics dashboard exploring IPL player trends from 2008 to 2022 with visual insights and decision-friendly metrics.',
  },
  {
    title: 'Dish Suggestor',
    stack: 'Full Stack',
    description:
      'A full-stack recipe recommendation engine that uses intelligent matching to suggest dishes based on available ingredients.',
  },
  {
    title: 'iris_ml',
    stack: 'Machine Learning',
    techStack: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'machine learning', 'Iris dataset'],
    status: {
      stage: 'Completed development',
      momentum: 'Stable and functioning',
      maturity: 'Working, but not yet deployed',
    },
    description:
      'An ML project built on the Iris dataset for classification, model evaluation, and clean prediction workflows.',
  },
  {
    title: 'custom_pizza-builder',
    stack: 'Full Stack + Payments',
    featured: true,
    status: {
      stage: 'Fully functioning development build',
      momentum: 'Active and feature-complete, with core user flows and admin tooling in place',
      maturity: 'Not yet deployed to production',
    },
    description:
      'The application allows users to create their own custom pizza by selecting different ingredients and placing orders through an integrated online payment system. It also includes an admin dashboard to manage inventory, monitor orders, and track stock levels in real time.',
  },
  {
    title: 'TrueSkill AI',
    stack: 'AI + Analytics',
    tag: 'Group Project',
    description:
      'Hackathon project selected in Top 8 at FISAT, focused on AI-human hybrid skill gap analysis and smart upskilling paths.',
  },
]

const services = [
  {
    title: 'Web Development',
    description:
      'Modern full-stack apps with scalable architecture, pixel-perfect UI, and clean developer experience.',
  },
  {
    title: 'Data Analytics',
    description:
      'Interactive dashboards and metrics storytelling that transform raw data into confident decisions.',
  },
  {
    title: 'AI API Integration',
    description:
      'Practical AI features integrated into products through secure and reliable API workflows.',
  },
]

function App() {
  const [openStatusCards, setOpenStatusCards] = useState({})
  const [openTechStackCards, setOpenTechStackCards] = useState({})
  
  const heroSectionRef = useRef(null)
  const [frameIndex, setFrameIndex] = useState(0)
  const loadedFramesRef = useRef(new Set([0]))
  const targetFrameRef = useRef(0)
  const rafIdRef = useRef(null)
  const preloadedImagesRef = useRef([])

  // Assuming you have ~240 frames like your previous setup. You can adjust "length" here if you drop in more/less frames.
  const heroFrames = useMemo(
    () =>
      Array.from({ length: 240 }, (_, index) => {
        const frame = String(index + 1).padStart(3, '0')
        return `/images/herosection/ezgif-frame-${frame}.png` // Update this path to where your new frames go
      }),
    []
  )

  useEffect(() => {
    const preloadedImages = []

    heroFrames.forEach((src, index) => {
      const preloadedImage = new Image()
      preloadedImage.decoding = 'async'
      preloadedImage.src = src
      preloadedImage.onload = () => {
        loadedFramesRef.current.add(index)
      }
      preloadedImages.push(preloadedImage)
    })

    preloadedImagesRef.current = preloadedImages

    return () => {
      preloadedImagesRef.current.forEach((image) => {
        image.onload = null
      })
      preloadedImagesRef.current = []
    }
  }, [heroFrames])

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [])

  const { scrollYProgress } = useScroll()

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // latest goes from 0.0 at top of the page to 1.0 at bottom of the page
    const frameFloat = latest * (heroFrames.length - 1)
    targetFrameRef.current = Math.round(frameFloat)

    if (rafIdRef.current) {
      return
    }

    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null

      let nextFrame = targetFrameRef.current

      if (!loadedFramesRef.current.has(nextFrame)) {
        for (let offset = 1; offset < heroFrames.length; offset += 1) {
          const lower = nextFrame - offset
          const upper = nextFrame + offset

          if (lower >= 0 && loadedFramesRef.current.has(lower)) {
            nextFrame = lower
            break
          }

          if (upper < heroFrames.length && loadedFramesRef.current.has(upper)) {
            nextFrame = upper
            break
          }
        }
      }

      setFrameIndex((currentFrame) => (currentFrame === nextFrame ? currentFrame : nextFrame))
    })
  })

  const toggleProjectStatus = (projectTitle) => {
    setOpenStatusCards((prev) => ({
      ...prev,
      [projectTitle]: !prev[projectTitle],
    }))
  }

  const toggleProjectTechStack = (projectTitle) => {
    setOpenTechStackCards((prev) => ({
      ...prev,
      [projectTitle]: !prev[projectTitle],
    }))
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100">
      {/* Global Scroll Animation Background */}
      <div className="fixed inset-0 z-0">
        <img
          src={heroFrames[frameIndex] || heroFrames[0]}
          alt="Full page scroll-reactive background"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="sync"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/65 to-zinc-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(20,184,166,0.30),transparent_40%),radial-gradient(circle_at_76%_26%,rgba(6,182,212,0.22),transparent_40%)]" />
      </div>

      {/* Grid and Linear gradients moved here to safely overlay the images */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_12%_8%,rgba(56,189,248,0.22),transparent_28%),radial-gradient(circle_at_88%_24%,rgba(34,197,94,0.14),transparent_24%),radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.18),transparent_30%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_bottom,rgba(24,24,27,0.40),rgba(9,9,11,0.50))]" />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-zinc-950/65 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#home" className="text-lg font-semibold tracking-wide text-zinc-100">
            HKB
          </a>
          <div className="flex items-center gap-4 text-sm text-zinc-300">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main id="home" className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-12 sm:px-6 sm:py-16">
        <section
          ref={heroSectionRef}
          className="relative flex min-h-[90vh] flex-col items-center justify-center text-center"
        >
          <div className="relative p-8 sm:p-12 w-full">
            <p className="mb-3 inline-flex rounded-full border border-cyan-200/40 bg-cyan-300/12 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-100">
              Full Stack Developer • AI Enthusiast
            </p>
            <h1 className="max-w-4xl text-3xl font-semibold leading-tight text-zinc-100 sm:text-5xl mx-auto">
              Harinandhan K Baiju
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-zinc-200/90 sm:text-base mx-auto">
              Building meaningful digital products with design, code, and practical AI.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#projects"
                className="rounded-full border border-cyan-200/45 bg-cyan-300/20 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/30"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/25 bg-zinc-950/35 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-white/45"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">Skills & Expertise</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xl"
              >
                <h3 className="mb-3 text-lg font-semibold text-cyan-200">{group.title}</h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {group.items.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-semibold sm:text-3xl">Projects</h2>
            <a
              href="https://github.com/harinandhanbaiju"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-cyan-300 transition hover:text-cyan-200"
            >
              View GitHub Profile
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className={`group rounded-2xl p-5 backdrop-blur-xl transition ${
                  project.featured
                    ? 'border border-cyan-300/45 bg-cyan-300/[0.09] shadow-[0_0_0_1px_rgba(103,232,249,0.2),0_14px_35px_rgba(34,211,238,0.16)]'
                    : 'border border-white/12 bg-white/[0.05] hover:border-cyan-300/35'
                }`}
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <p className="text-xs uppercase tracking-[0.15em] text-cyan-300/85">{project.stack}</p>
                  {project.tag ? (
                    <span className="rounded-full border border-emerald-300/30 bg-emerald-300/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-200">
                      {project.tag}
                    </span>
                  ) : null}
                  {project.featured ? (
                    <span className="rounded-full border border-cyan-200/40 bg-cyan-200/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-100">
                      Highlighted
                    </span>
                  ) : null}
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">{project.title}</h3>
                <p className="mt-3 text-sm text-zinc-300">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => toggleProjectStatus(project.title)}
                    className="rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-100 transition hover:bg-cyan-300/20"
                  >
                    {openStatusCards[project.title] ? 'Hide Status' : 'Check Status'}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleProjectTechStack(project.title)}
                    className="rounded-full border border-violet-300/35 bg-violet-300/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-violet-100 transition hover:bg-violet-300/20"
                  >
                    {openTechStackCards[project.title] ? 'Hide Tech Stack' : 'Tech Stack'}
                  </button>
                </div>

                {openStatusCards[project.title] ? (
                  <div className="mt-4 rounded-xl border border-cyan-300/25 bg-zinc-900/70 p-4 text-sm text-zinc-300">
                    {project.status ? (
                      <>
                        <p>
                          <span className="font-semibold text-cyan-200">Stage:</span> {project.status.stage}
                        </p>
                        <p>
                          <span className="font-semibold text-cyan-200">Momentum:</span> {project.status.momentum}
                        </p>
                        <p>
                          <span className="font-semibold text-cyan-200">Maturity:</span> {project.status.maturity}
                        </p>
                      </>
                    ) : (
                      <p>Status will be added soon.</p>
                    )}
                  </div>
                ) : null}

                {openTechStackCards[project.title] ? (
                  <div className="mt-4 rounded-xl border border-violet-300/30 bg-gradient-to-br from-violet-500/10 to-zinc-900/80 p-4 text-sm text-zinc-300 shadow-[0_0_0_1px_rgba(167,139,250,0.12),0_10px_24px_rgba(76,29,149,0.2)]">
                    {project.techStack && project.techStack.length > 0 ? (
                      <>
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-200">
                            Tech Stack
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={`${project.title}-${tech}`}
                              className="rounded-full border border-violet-200/25 bg-violet-300/12 px-3 py-1 text-xs font-medium text-violet-100"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="rounded-lg border border-dashed border-violet-200/25 px-3 py-2 text-xs text-violet-200/90">
                        Tech stack will be added soon.
                      </p>
                    )}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="space-y-6">
          <h2 className="text-2xl font-semibold sm:text-3xl">Services</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xl"
              >
                <h3 className="text-lg font-semibold text-cyan-200">{service.title}</h3>
                <p className="mt-3 text-sm text-zinc-300">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-2xl sm:p-8"
        >
          <h2 className="text-2xl font-semibold sm:text-3xl">Contact Us</h2>
          <p className="mt-3 max-w-2xl text-sm text-zinc-300">
            Let&apos;s collaborate on web apps, data products, or AI-powered experiences.
          </p>

          <form className="mt-6 grid gap-3">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="rounded-xl border border-white/15 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 outline-none ring-0 transition placeholder:text-zinc-500 focus:border-cyan-300/50"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              className="rounded-xl border border-white/15 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 outline-none ring-0 transition placeholder:text-zinc-500 focus:border-cyan-300/50"
            />
            <textarea
              rows="5"
              name="message"
              placeholder="Tell me about your project"
              className="rounded-xl border border-white/15 bg-zinc-900/80 px-4 py-3 text-sm text-zinc-100 outline-none ring-0 transition placeholder:text-zinc-500 focus:border-cyan-300/50"
            />
            <button
              type="submit"
              className="mt-2 w-fit rounded-full border border-cyan-300/40 bg-cyan-300/15 px-6 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/25"
            >
              Send Message
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-300">
            <a
              href="https://www.linkedin.com/in/harinandhan-baiju-/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/harinandhanbaiju"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              GitHub
            </a>
            <a
              href="https://instagram.com/harinandhan.baiju"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-300"
            >
              Instagram @harinandhan.baiju
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
