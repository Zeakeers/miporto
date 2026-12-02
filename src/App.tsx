import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './index.css'
import {
  PROJECTS,
  CERTIFICATES,
  type ProjectItem,
  type CertificateItem,
} from './data/portfolioData'

// Eagerly glob and load profile & CV uploads
const profileModules = import.meta.glob('/src/assets/uploads/profile/*.{png,jpg,jpeg,svg,webp}', { eager: true })
const cvModules = import.meta.glob('/src/assets/uploads/cv/*.{pdf,doc,docx,txt}', { eager: true })

const profileImages = Object.values(profileModules).map((mod: any) => mod.default)
const profileImg = profileImages[0] || ''

const cvFiles = Object.values(cvModules).map((mod: any) => mod.default)
const cvUrl = cvFiles[0] || ''

type ProjectCategory = 'All' | 'Web & Apps' | 'Bot & AI'

const CATEGORIES: ProjectCategory[] = ['All', 'Web & Apps', 'Bot & AI']
const PROJECTS_PER_PAGE = 6

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = 6
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const touchScrollElRef = useRef<HTMLElement | null>(null)
  const [isThrottled, setIsThrottled] = useState(false)

  // Projects filter, pagination, and modal states
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [projectPage, setProjectPage] = useState(0)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [showSecondaryPreview, setShowSecondaryPreview] = useState(false)

  // Certificate pagination & lightbox state
  const [certPage, setCertPage] = useState(0)
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)
  const CERTS_PER_PAGE = 6
  const totalCertPages = Math.max(1, Math.ceil(CERTIFICATES.length / CERTS_PER_PAGE))
  const safeCertPage = Math.min(certPage, totalCertPages - 1)
  const visibleCerts = CERTIFICATES.slice(
    safeCertPage * CERTS_PER_PAGE,
    (safeCertPage + 1) * CERTS_PER_PAGE
  )
  const hasPortraitOnCertPage = visibleCerts.some((c) => c.layout === 'portrait')

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  const totalProjectPages = Math.max(1, Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE))
  const safePage = Math.min(projectPage, totalProjectPages - 1)
  const visibleProjects = filteredProjects.slice(
    safePage * PROJECTS_PER_PAGE,
    (safePage + 1) * PROJECTS_PER_PAGE
  )

  const isModalOpen = selectedProject !== null || selectedCert !== null

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat)
    setProjectPage(0)
  }

  // Wheel event for desktop slide navigation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isModalOpen || isThrottled) return

      const target = e.target as HTMLElement | null
      const scrollable = target?.closest('[data-allow-scroll="true"]') as HTMLElement | null
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 0
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return
        }
      }

      if (Math.abs(e.deltaY) < 20) return

      setIsThrottled(true)
      setTimeout(() => setIsThrottled(false), 950)

      if (e.deltaY > 0) {
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
      } else {
        setCurrentSlide((prev) => Math.max(prev - 1, 0))
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [isThrottled, isModalOpen])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null)
        setSelectedCert(null)
        return
      }
      if (isModalOpen) return

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isModalOpen) return
    const target = e.target as HTMLElement | null
    touchScrollElRef.current = target?.closest('[data-allow-scroll="true"]') as HTMLElement | null
    setTouchStart(e.targetTouches[0].clientY)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isModalOpen || touchStart === null || isThrottled) return
    const touchEnd = e.targetTouches[0].clientY
    const diff = touchStart - touchEnd

    // Respect inner scrollable containers on mobile before changing slides
    const scrollable = touchScrollElRef.current
    if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
      const atTop = scrollable.scrollTop <= 1
      const atBottom =
        scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2
      if ((diff > 0 && !atBottom) || (diff < 0 && !atTop)) {
        return
      }
    }

    if (Math.abs(diff) > 65) {
      setIsThrottled(true)
      setTimeout(() => setIsThrottled(false), 850)

      if (diff > 0) {
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
      } else {
        setCurrentSlide((prev) => Math.max(prev - 1, 0))
      }
      setTouchStart(null)
    }
  }

  const slides = [
    // SLIDE 0: HERO
    (
      <div className="w-full h-full flex flex-col justify-center items-center relative px-5 sm:px-8 pb-10 sm:pb-0">
        <div className="relative inline-block px-6 py-7 sm:px-12 sm:py-8 md:px-20 md:py-8 max-w-full">
          <div className="absolute inset-x-[10%] inset-y-[30%] bg-black/15 blur-[40px] z-0" />
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="absolute left-0 top-0 bottom-0 w-[4px] md:w-[6px] bg-black" />
            <div className="absolute right-0 top-0 bottom-0 w-[4px] md:w-[6px] bg-black" />
            <div className="absolute top-0 left-0 w-[14%] sm:w-[18%] md:w-[20%] h-[4px] md:h-[6px] bg-black" />
            <div className="absolute top-0 right-0 w-[14%] sm:w-[18%] md:w-[20%] h-[4px] md:h-[6px] bg-black" />
            <div className="absolute bottom-0 left-0 w-[9%] sm:w-[14%] md:w-[18%] h-[4px] md:h-[6px] bg-black" />
            <div className="absolute bottom-0 right-0 w-[9%] sm:w-[14%] md:w-[18%] h-[4px] md:h-[6px] bg-black" />
          </div>
          <div className="absolute -top-2.5 md:-top-4 left-1/2 -translate-x-1/2 px-2 sm:px-3 text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.14em] sm:tracking-[0.22em] md:tracking-[0.3em] text-black z-40 whitespace-nowrap uppercase">
            DIMAS ADI PUTRA ARIFIN
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-[0.08em] md:tracking-[0.1em] text-black m-0 relative z-30 drop-shadow-sm text-center">
            PORTFOLIO
          </h1>
          <div className="absolute -bottom-2 sm:-bottom-3 md:-bottom-4 left-1/2 -translate-x-1/2 px-2 sm:px-3 text-[9px] sm:text-sm md:text-xl font-medium tracking-[0.12em] sm:tracking-[0.22em] md:tracking-[0.3em] text-gray-700 z-40 whitespace-nowrap uppercase">
            FULL-STACK WEB DEVELOPER
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between w-full max-w-[650px] mt-14 md:mt-20 text-[10px] md:text-xs font-semibold tracking-[0.12em] md:tracking-[0.15em] text-gray-800 uppercase relative z-50 gap-2 sm:gap-4 items-center">
          <span className="text-center">PROJECTS / CERTIFICATES / AI &amp; IOT SYSTEMS</span>
          <span>2021 - 2026</span>
        </div>

        {/* Scroll Down Indicator */}
        <button
          type="button"
          onClick={() => setCurrentSlide(1)}
          aria-label="Scroll down to open portfolio"
          className="group absolute bottom-6 sm:bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
        >
          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.26em] text-black/60 group-hover:text-black transition-colors uppercase">
            SCROLL TO OPEN
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center -space-y-2 text-black/75 group-hover:text-black transition-colors"
          >
            <motion.svg
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0 }}
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
            <motion.svg
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </motion.div>
        </button>
      </div>
    ),

    // SLIDE 1: PROFILE (Scrollable on small mobile screens so nothing is ever cut off)
    (
      <div
        data-allow-scroll="true"
        className="w-full h-full overflow-y-auto flex items-start md:items-center justify-center px-5 pr-9 sm:px-8 py-8 md:py-10"
      >
        <div className="w-full max-w-[1200px] mx-auto my-auto">
          <div className="flex flex-col gap-6 md:gap-10">
            <div className="flex items-center gap-3 md:gap-4">
              <h2 className="text-xl md:text-2xl font-extrabold m-0 border-l-4 border-black pl-2 tracking-[0.05em] uppercase text-black">
                PROFILE
              </h2>
              <span className="text-[11px] md:text-xs text-gray-500 tracking-[0.1em]">ABOUT ME</span>
            </div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-10 lg:gap-16 items-center md:items-start">
              <div className="shrink-0 w-[148px] h-[148px] sm:w-[190px] sm:h-[190px] md:w-[320px] md:h-[320px] rounded-full overflow-hidden border border-black/10 bg-white p-2.5 md:p-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
                <div className="w-full h-full rounded-full overflow-hidden relative group bg-white">
                  <img
                    src={profileImg || '/uploads/profile/profile.png'}
                    alt="Profile"
                    className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
              <div className="flex-1 pt-0 md:pt-4 w-full">
                <div className="space-y-2 md:space-y-3 text-sm sm:text-base md:text-lg">
                  <div className="flex flex-col sm:flex-row sm:items-baseline">
                    <strong className="font-bold text-black sm:min-w-[140px] md:min-w-[150px]">
                      Name :
                    </strong>
                    <span>Dimas Adi Putra Arifin</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline">
                    <strong className="font-bold text-black sm:min-w-[140px] md:min-w-[150px]">
                      Experience :
                    </strong>
                    <span>Full-Stack Web Developer (Web, Bot/AI &amp; IoT)</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline">
                    <strong className="font-bold text-black sm:min-w-[140px] md:min-w-[150px]">
                      Tech Stack :
                    </strong>
                    <span>Next.js, React, Vue 3, Laravel, Node.js, Python, MySQL</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-5 mt-5 md:mt-6">
                  <a
                    href="https://www.linkedin.com/in/dimas-adi-putra-arifin-350104271/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-[#0a66c2] transition-colors duration-300"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/dimas03_putra"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-[#E1306C] transition-colors duration-300"
                    aria-label="Instagram"
                    title="Instagram (@dimas03_putra)"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@BangZeak"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-[#FF0000] transition-colors duration-300"
                    aria-label="YouTube"
                    title="YouTube (@BangZeak)"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                  <a
                    href="https://wa.me/62895325590614"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-[#25D366] transition-colors duration-300"
                    aria-label="WhatsApp"
                    title="WhatsApp (0895325590614)"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.031 0C5.394 0 0 5.394 0 12.031c0 2.121.553 4.19 1.604 6.017L0 24l6.115-1.603a11.98 11.98 0 0 0 5.916 1.547h.005c6.635 0 12.031-5.396 12.031-12.031C24.067 5.394 18.668 0 12.031 0zm6.995 16.968c-.297.835-1.727 1.602-2.408 1.699-.622.089-1.428.127-2.302-.152-.531-.169-1.213-.396-2.088-.774-3.675-1.588-6.074-5.291-6.258-5.536-.183-.245-1.494-1.989-1.494-3.794 0-1.805.945-2.692 1.281-3.059.335-.367.731-.459.975-.459.244 0 .488.002.701.013.225.011.526-.085.823.629.305.735 1.036 2.539 1.128 2.722.092.184.152.398.031.643-.122.245-.183.398-.366.612-.183.214-.385.479-.549.643-.183.183-.374.382-.161.749.214.367.95 1.568 2.041 2.539 1.402 1.251 2.584 1.639 2.95 1.822.366.184.579.153.793-.092.214-.245.914-1.071 1.158-1.438.244-.367.488-.306.823-.184.335.122 2.134 1.007 2.5 1.191.366.183.61.275.701.428.092.153.092.888-.205 1.723z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:dimasadiputraarifin@gmail.com"
                    className="text-gray-400 hover:text-[#EA4335] transition-colors duration-300"
                    aria-label="Email"
                    title="dimasadiputraarifin@gmail.com"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.779l5.513-6.812zm9.208-1.259l4.616-3.74v9.348l-4.616-5.608z" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/Zeakeers"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-400 hover:text-black transition-colors duration-300"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <svg className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>

                  <a
                    href={cvUrl || '/uploads/cv/cv.pdf'}
                    download
                    className="w-full sm:w-auto sm:ml-auto text-center px-5 py-2 border-2 border-black text-black text-xs md:text-sm font-extrabold tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
                  >
                    DOWNLOAD CV
                  </a>
                </div>
                <div className="mt-6 md:mt-10 pb-4 md:pb-0">
                  <div className="flex items-center gap-4 mb-2 md:mb-3">
                    <h3 className="text-base md:text-xl font-bold m-0 border-l-[3px] border-black pl-2 text-black">
                      Introduction
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg leading-[1.75] text-gray-700">
                    My work is focused on building high-performance, visually refined, and scalable
                    web applications, automation bots, and intelligent IoT systems. I specialize in
                    full-stack development using Next.js, React, Vue, Laravel, Node.js, and Python—combining
                    clean UI engineering with reliable backend architecture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),

    // SLIDE 2: PROJECTS TITLE
    (
      <div className="w-full h-full flex flex-col justify-center items-center relative px-4 overflow-hidden">
        <div className="absolute inset-x-[20%] inset-y-[35%] bg-black/15 blur-[50px] z-0" />

        <div className="relative w-[900px] h-[400px] scale-[0.36] sm:scale-[0.55] md:scale-[0.75] lg:scale-100 flex-shrink-0 z-10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <line x1="70" y1="94" x2="215" y2="152" stroke="black" strokeWidth="1.5" />
            <line x1="80" y1="260" x2="280" y2="240" stroke="black" strokeWidth="1.5" />
            <line x1="830" y1="94" x2="555" y2="152" stroke="black" strokeWidth="1.5" />
            <line x1="840" y1="260" x2="690" y2="240" stroke="black" strokeWidth="1.5" />
          </svg>

          <div className="absolute left-[130px] top-[110px] w-[640px] h-[180px] pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-[6px] bg-black" />
            <div className="absolute top-0 left-0 w-[6px] h-[180px] bg-black" />
            <div className="absolute top-0 right-0 w-[6px] h-[180px] bg-black" />
            <div className="absolute bottom-0 left-0 w-[180px] h-[6px] bg-black" />
            <div className="absolute bottom-0 right-0 w-[180px] h-[6px] bg-black" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-[85px] font-extrabold tracking-[0.15em] text-black m-0 drop-shadow-sm ml-[15px]">
              PROJECTS
            </h2>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 top-[278px] px-8 text-xl font-medium tracking-[0.3em] text-gray-700 whitespace-nowrap uppercase bg-transparent">
            SELECTED WORKS
          </div>

          <div className="absolute left-[10px] top-[60px] w-[72px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.08em] text-black">NEXT</span>
          </div>
          <div className="absolute left-[10px] top-[260px] w-[90px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.08em] text-black">LARAVEL</span>
          </div>
          <div className="absolute right-[10px] top-[60px] w-[86px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.08em] text-black">PYTHON</span>
          </div>
          <div className="absolute right-[10px] top-[260px] w-[60px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.08em] text-black">TS</span>
          </div>

          <div className="absolute left-[130px] top-[300px] text-[10px] tracking-[0.2em] text-black font-semibold">
            WEB PLATFORMS / BOTS &amp; AI / IOT SYSTEMS
          </div>
          <div className="absolute right-[130px] top-[300px] text-[10px] tracking-[0.2em] text-black font-semibold">
            2024 - 2026
          </div>
        </div>
      </div>
    ),

    // SLIDE 3: PROJECTS GALLERY (Mobile-responsive 1-col / 2-col / 3x2 Desktop Grid)
    (
      <div className="w-full h-full flex flex-col pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-5 md:pb-6 px-4 pr-8 sm:px-6 md:px-10 max-w-[1440px] mx-auto">
        {/* Header + Filter + Pagination Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-4 shrink-0">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <div className="w-[4px] h-5 sm:h-6 bg-black" />
              <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold m-0 tracking-[0.05em] uppercase text-black">
                PROJECTS
              </h2>
              <span className="ml-1 sm:ml-2 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 bg-black text-white tracking-widest uppercase">
                {filteredProjects.length} WORKS
              </span>
            </div>
            <span className="text-[8px] sm:text-[10px] text-gray-500 tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1 pl-3 font-semibold">
              TAP / CLICK ANY PROJECT FOR FULL DETAILS
            </span>
          </div>

          {/* Category Filter + Page Switcher */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2">
            <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-2.5 sm:px-3 py-1 text-[9px] sm:text-[11px] font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-gray-700 border-black/15 hover:border-black'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {totalProjectPages > 1 && (
              <div className="flex items-center gap-1 sm:gap-1.5 sm:ml-2 sm:pl-2 sm:border-l border-black/15">
                <button
                  onClick={() => setProjectPage((p) => Math.max(0, p - 1))}
                  disabled={safePage === 0}
                  className="px-2 sm:px-2.5 py-1 text-[9px] sm:text-[10px] font-extrabold uppercase border border-black/20 bg-white hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                <span className="text-[10px] sm:text-[11px] font-extrabold text-black px-1 tracking-widest">
                  {safePage + 1}/{totalProjectPages}
                </span>
                <button
                  onClick={() => setProjectPage((p) => Math.min(totalProjectPages - 1, p + 1))}
                  disabled={safePage === totalProjectPages - 1}
                  className="px-2 sm:px-2.5 py-1 text-[9px] sm:text-[10px] font-extrabold uppercase border border-black/20 bg-white hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Balanced Grid: 1-col mobile (aspect-[16/10]), 2-col tablet, 3x2 full-fit desktop */}
        <div
          data-allow-scroll="true"
          className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden pr-0.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-black/20"
        >
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:h-full ${
              visibleProjects.length <= 3 ? 'lg:items-center' : 'lg:grid-rows-2'
            }`}
          >
            {visibleProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => {
                  setSelectedProject(proj)
                  setShowSecondaryPreview(false)
                }}
                className="group bg-white border border-black/15 shadow-sm hover:shadow-xl hover:border-black/50 transition-all duration-300 relative overflow-hidden cursor-pointer flex items-center justify-center p-1.5 aspect-[16/10] lg:aspect-auto lg:min-h-0 lg:h-full"
              >
                {/* Full Uncropped UI / Terminal Preview */}
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />

                {/* Top-Right Header Badges: Project Name (fades out on hover) + Year */}
                <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 flex items-center gap-1.5 z-10 max-w-[88%]">
                  <span className="bg-white/95 backdrop-blur-sm text-black border border-black/20 shadow-sm text-[9px] sm:text-[10px] font-extrabold tracking-wide px-2 sm:px-2.5 py-0.5 truncate transition-all duration-300 ease-out opacity-100 translate-y-0 group-hover:opacity-0 group-hover:-translate-y-2 pointer-events-none">
                    {proj.title}
                  </span>
                  <span className="bg-black/90 text-white text-[8px] sm:text-[9px] font-bold tracking-widest uppercase px-1.5 sm:px-2 py-0.5 shrink-0">
                    {proj.year}
                  </span>
                </div>

                {/* Hover Slide-Up Box (~1/4 height of card, clean white style) */}
                <div className="absolute inset-x-0 bottom-0 h-[32%] sm:h-[28%] min-h-[70px] sm:min-h-[78px] bg-white/95 backdrop-blur-md text-black px-3 sm:px-3.5 py-2 sm:py-2.5 flex flex-col justify-center translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out z-20 border-t-2 border-black shadow-[0_-8px_24px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-xs md:text-sm tracking-wide text-black truncate">
                      {proj.title}
                    </h3>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-black/60 shrink-0">
                      Detail →
                    </span>
                  </div>
                  <p className="text-[10px] md:text-[11px] leading-snug text-gray-700 mt-0.5 sm:mt-1 line-clamp-2">
                    {proj.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Line */}
        <div className="flex items-center justify-between gap-3 mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 w-full shrink-0 border-t border-black/20">
          <span className="text-[9px] sm:text-xs font-bold tracking-[0.05em] text-black truncate">
            [Selected Works] {PROJECTS.length} Full-Stack, AI &amp; IoT Projects
          </span>
          <div className="hidden sm:block flex-1 h-[1px] bg-black/20" />
          <span className="text-[9px] sm:text-[10px] text-gray-500 font-bold tracking-widest uppercase shrink-0">
            2024 - 2026
          </span>
        </div>
      </div>
    ),

    // SLIDE 4: CERTIFICATES TITLE
    (
      <div className="w-full h-full flex flex-col justify-center items-center relative px-4 overflow-hidden">
        <div className="absolute inset-x-[20%] inset-y-[35%] bg-black/15 blur-[50px] z-0" />

        <div className="relative w-[900px] h-[400px] scale-[0.36] sm:scale-[0.55] md:scale-[0.75] lg:scale-100 flex-shrink-0 z-10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <line x1="70" y1="94" x2="165" y2="155" stroke="black" strokeWidth="1.5" />
            <line x1="90" y1="260" x2="265" y2="240" stroke="black" strokeWidth="1.5" />
            <line x1="830" y1="94" x2="565" y2="155" stroke="black" strokeWidth="1.5" />
            <line x1="830" y1="260" x2="730" y2="240" stroke="black" strokeWidth="1.5" />
          </svg>

          <div className="absolute left-[130px] top-[110px] w-[640px] h-[180px] pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-[6px] bg-black" />
            <div className="absolute top-0 left-0 w-[6px] h-[180px] bg-black" />
            <div className="absolute top-0 right-0 w-[6px] h-[180px] bg-black" />
            <div className="absolute bottom-0 left-0 w-[180px] h-[6px] bg-black" />
            <div className="absolute bottom-0 right-0 w-[180px] h-[6px] bg-black" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h2 className="text-[70px] font-extrabold tracking-[0.15em] text-black m-0 drop-shadow-sm ml-[15px]">
              CERTIFICATES
            </h2>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 top-[278px] px-8 text-xl font-medium tracking-[0.3em] text-gray-700 whitespace-nowrap uppercase bg-transparent">
            ACHIEVEMENTS
          </div>

          <div className="absolute left-[10px] top-[60px] w-[72px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.1em] text-black">BNSP</span>
          </div>
          <div className="absolute left-[10px] top-[260px] w-[82px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.1em] text-black">TOEFL</span>
          </div>
          <div className="absolute right-[10px] top-[60px] w-[72px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.1em] text-black">MSIB</span>
          </div>
          <div className="absolute right-[10px] top-[260px] w-[72px] h-[34px] border-[1.5px] border-black flex items-center justify-center bg-transparent z-20">
            <span className="font-extrabold text-base tracking-[0.1em] text-black">ISRA</span>
          </div>

          <div className="absolute left-[130px] top-[300px] text-[10px] tracking-[0.2em] text-black font-semibold">
            BNSP / INTERNSHIPS / DICODING / MSIB / TOEFL
          </div>
          <div className="absolute right-[130px] top-[300px] text-[10px] tracking-[0.2em] text-black font-semibold">
            2024 - 2026
          </div>
        </div>
      </div>
    ),

    // SLIDE 5: CERTIFICATES GALLERY (Mobile-responsive 1-col / 2-col, Desktop 4x2 Bento / 3x2 Grid)
    (
      <div className="w-full h-full flex flex-col pt-4 sm:pt-6 md:pt-8 pb-4 sm:pb-5 md:pb-6 px-4 pr-8 sm:px-6 md:px-10 max-w-[1440px] mx-auto">
        {/* Header + Page Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 sm:gap-4 mb-3 sm:mb-4 shrink-0">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <div className="w-[4px] h-5 sm:h-6 bg-black" />
              <h2 className="text-lg sm:text-xl md:text-2xl font-extrabold m-0 tracking-[0.05em] uppercase text-black">
                CERTIFICATES
              </h2>
              <span className="ml-1 sm:ml-2 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 bg-black text-white tracking-widest uppercase">
                {CERTIFICATES.length} VERIFIED
              </span>
            </div>
            <span className="text-[8px] sm:text-[10px] text-gray-500 tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1 pl-3 font-semibold">
              TAP / CLICK TO ZOOM CERTIFICATE
            </span>
          </div>

          {totalCertPages > 1 && (
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-1.5">
              <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                <button
                  onClick={() => setCertPage(0)}
                  className={`px-2.5 sm:px-3 py-1 text-[9px] sm:text-[11px] font-bold tracking-wider uppercase border transition cursor-pointer ${
                    safeCertPage === 0
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 border-black/15 hover:border-black'
                  }`}
                >
                  Official (6)
                </button>
                <button
                  onClick={() => setCertPage(1)}
                  className={`px-2.5 sm:px-3 py-1 text-[9px] sm:text-[11px] font-bold tracking-wider uppercase border transition cursor-pointer ${
                    safeCertPage === 1
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 border-black/15 hover:border-black'
                  }`}
                >
                  Dicoding &amp; MSIB (6)
                </button>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 sm:ml-2 sm:pl-2 sm:border-l border-black/15">
                <button
                  onClick={() => setCertPage((p) => Math.max(0, p - 1))}
                  disabled={safeCertPage === 0}
                  className="px-2 sm:px-2.5 py-1 text-[9px] sm:text-[10px] font-extrabold uppercase border border-black/20 bg-white hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Prev
                </button>
                <span className="text-[10px] sm:text-[11px] font-extrabold text-black px-1 tracking-widest">
                  {safeCertPage + 1}/{totalCertPages}
                </span>
                <button
                  onClick={() => setCertPage((p) => Math.min(totalCertPages - 1, p + 1))}
                  disabled={safeCertPage === totalCertPages - 1}
                  className="px-2 sm:px-2.5 py-1 text-[9px] sm:text-[10px] font-extrabold uppercase border border-black/20 bg-white hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-black transition cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Zero-Gap Grid */}
        <div
          data-allow-scroll="true"
          className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden pr-0.5 lg:pr-0 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-black/20"
        >
          <div
            className={
              hasPortraitOnCertPage
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:grid-flow-col gap-3 sm:gap-3.5 lg:h-full'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-3 sm:gap-3.5 lg:h-full'
            }
          >
            {visibleCerts.map((cert) => {
              const isPortrait = cert.layout === 'portrait'
              return (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`${
                    isPortrait
                      ? 'lg:row-span-2 aspect-[3/4] lg:aspect-auto'
                      : 'lg:row-span-1 aspect-[4/3] lg:aspect-auto'
                  } bg-white border border-black/15 shadow-sm hover:shadow-xl hover:border-black/45 transition-all duration-300 p-2 flex flex-col cursor-pointer group lg:min-h-0 lg:h-full overflow-hidden`}
                >
                  {/* Uncropped full-fit certificate image frame */}
                  <div className="w-full flex-1 min-h-0 relative bg-neutral-50 border border-black/5 flex items-center justify-center p-1.5 overflow-hidden">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  {/* Caption */}
                  <div className="pt-2 px-1 flex items-center justify-between gap-2 shrink-0">
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-[11px] md:text-xs uppercase text-black truncate">
                        {cert.title}
                      </h3>
                      <p className="text-[10px] text-gray-500 truncate">{cert.issuer}</p>
                    </div>
                    <span className="text-[10px] font-extrabold text-black bg-neutral-100 border border-black/10 px-1.5 py-0.5 shrink-0">
                      {cert.year}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer Line */}
        <div className="flex items-center justify-between gap-3 mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 w-full shrink-0 border-t-[2px] border-black">
          <span className="text-[9px] sm:text-xs font-bold tracking-[0.05em] text-black truncate">
            [Certifications] BNSP, Kemnaker, ISRA, Dicoding, MSIB &amp; TOEFL
          </span>
          <span className="text-[9px] sm:text-[10px] text-gray-500 tracking-widest font-bold shrink-0">
            2024 - 2026
          </span>
        </div>
      </div>
    ),
  ]

  return (
    <div
      className="fixed inset-0 overflow-hidden w-full h-[100dvh] bg-[#fcfcfc]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
    >
      {/* Fixed Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute top-[-20%] left-[-10%] z-0 pointer-events-none w-[140%] h-[140%] bg-[radial-gradient(circle_at_20%_30%,rgba(200,210,255,0.5)_0%,transparent_40%),radial-gradient(circle_at_80%_70%,rgba(230,240,255,0.6)_0%,transparent_40%),radial-gradient(circle_at_50%_50%,rgba(240,240,255,0.4)_0%,transparent_60%)] blur-[80px]" />

      {/* Slide Navigation Dots */}
      <div className="absolute right-2 sm:right-3 md:right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2.5 sm:gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-500 cursor-pointer border border-black/10 ${
              currentSlide === idx ? 'bg-black scale-150' : 'bg-black/20 hover:bg-black/50'
            }`}
          />
        ))}
      </div>

      {/* Presentation Engine */}
      {slides.map((SlideContent, index) => {
        let state = 'hidden'
        if (index === currentSlide) state = 'active'
        else if (index === currentSlide - 1) state = 'prev'

        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              opacity: state === 'active' ? 1 : state === 'prev' ? 0.2 : 0,
              filter:
                state === 'active'
                  ? 'blur(0px)'
                  : state === 'prev'
                    ? 'blur(15px)'
                    : 'blur(0px)',
              scale: state === 'active' ? 1 : state === 'prev' ? 0.95 : 1.05,
              zIndex: state === 'active' ? 10 : state === 'prev' ? 5 : 0,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute inset-0 w-full h-full flex items-center justify-center ${
              state === 'active' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            {SlideContent}
          </motion.div>
        )
      })}

      {/* Project Detail Modal / Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-black max-w-[1040px] w-full max-h-[92dvh] overflow-y-auto shadow-2xl flex flex-col"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-b border-black/15 bg-neutral-50 sticky top-0 z-10">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="hidden sm:inline-block text-[10px] font-extrabold uppercase tracking-widest bg-black text-white px-2 py-0.5 shrink-0">
                    {selectedProject.category}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-black truncate">
                    {selectedProject.title}
                  </h3>
                  <span className="text-[11px] sm:text-xs font-bold text-gray-500 shrink-0">
                    ({selectedProject.year})
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-extrabold uppercase border border-black hover:bg-black hover:text-white transition cursor-pointer shrink-0"
                >
                  Close ✕
                </button>
              </div>

              {/* Uncropped Full UI Preview */}
              <div className="bg-neutral-100 p-2.5 sm:p-4 border-b border-black/10 flex flex-col items-center gap-2.5 sm:gap-3">
                {selectedProject.secondaryImage && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                      onClick={() => setShowSecondaryPreview(false)}
                      className={`px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase border cursor-pointer transition ${
                        !showSecondaryPreview
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/20 hover:border-black'
                      }`}
                    >
                      {selectedProject.primaryLabel || 'Main UI'}
                    </button>
                    <button
                      onClick={() => setShowSecondaryPreview(true)}
                      className={`px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase border cursor-pointer transition ${
                        showSecondaryPreview
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-black border-black/20 hover:border-black'
                      }`}
                    >
                      {selectedProject.secondaryImage.label}
                    </button>
                  </div>
                )}
                <div className="w-full max-h-[42dvh] sm:max-h-[50dvh] flex items-center justify-center bg-white border border-black/10 p-1.5 sm:p-2">
                  <img
                    src={
                      showSecondaryPreview && selectedProject.secondaryImage
                        ? selectedProject.secondaryImage.src
                        : selectedProject.image
                    }
                    alt={selectedProject.title}
                    className="max-w-full max-h-[38dvh] sm:max-h-[46dvh] w-auto h-auto object-contain"
                  />
                </div>
              </div>

              {/* Description, Highlights & Tech Stack */}
              <div className="p-4 sm:p-5 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-black border-l-[3px] border-black pl-2 mb-1.5 sm:mb-2">
                      Deskripsi Project
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-black border-l-[3px] border-black pl-2 mb-1.5 sm:mb-2">
                      Fitur &amp; Kontribusi Utama
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-gray-700">
                      {selectedProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="font-extrabold text-black">▪</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-black border-l-[3px] border-black pl-2 mb-1.5 sm:mb-2">
                      Teknologi yang Digunakan
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-1 bg-neutral-100 border border-black/15 text-black"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-black/10">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Source Reference
                    </span>
                    <span className="text-xs font-semibold text-gray-700 break-words">
                      {selectedProject.sourceFolder}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-2 border-black max-w-[1000px] w-full max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-b border-black/15 bg-neutral-50 shrink-0">
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm md:text-base font-extrabold uppercase text-black truncate">
                    {selectedCert.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-gray-600 truncate">
                    {selectedCert.issuer} • {selectedCert.year} — {selectedCert.credentialNote}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-extrabold uppercase border border-black hover:bg-black hover:text-white transition cursor-pointer shrink-0"
                >
                  Close ✕
                </button>
              </div>
              <div className="flex-1 min-h-0 bg-neutral-100 p-2.5 sm:p-4 flex items-center justify-center overflow-auto">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[76dvh] w-auto h-auto object-contain shadow-md bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
