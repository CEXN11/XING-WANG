import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import BorderGlow from './components/BorderGlow'

const LazyLiquidEther = lazy(() => import('./components/LiquidEther'))
const LazyPlasma = lazy(() => import('./components/Plasma'))

const navItems = [
  ['首页', 'home'],
  ['关于', 'about'],
  ['能力', 'capabilities'],
  ['作品', 'works'],
]

const liquidEtherColors = ['#21102c', '#6d3288', '#d494f3']

const makeGalleryPages = (folder, prefix, pageNumbers, assetRoot = 'graphic') => pageNumbers.map((page) => ({
  image: `/assets/${assetRoot}/${folder}/${prefix}-${String(page).padStart(2, '0')}.webp`,
  page: String(page).padStart(2, '0'),
}))

const graphicProjects = {
  poster: {
    number: '01',
    title: '海报设计',
    enTitle: 'Poster design',
    label: 'POSTER DESIGN ARCHIVE',
    description: '从传统文化视觉实验到当代议题表达，以版式、色彩与图像叙事建立具有传播力的海报语言。',
    layout: 'poster',
    pages: makeGalleryPages('poster', 'poster', [15, 16, 17, 18, 19, 20, 21]),
  },
  font: {
    number: '02',
    title: '字体设计',
    enTitle: 'Font design',
    label: 'TYPOGRAPHY ARCHIVE',
    description: '围绕艺术字形、标题字体与风格化文字展开的字体视觉实验。',
    layout: 'single',
    pages: makeGalleryPages('font', 'font', [46]),
  },
  ui: {
    number: '03',
    title: 'UI 设计',
    enTitle: 'Interface design',
    label: 'INTERFACE DESIGN ARCHIVE',
    description: '以两组移动端产品为线索，呈现从图标、流程与界面系统到完整功能页面的设计推演。',
    layout: 'ui',
    pages: makeGalleryPages('ui', 'ui', [23, 24, 25, 26, 27, 28, 29, 30, 31, 32]),
  },
  logo: {
    number: '04',
    title: '标志设计',
    enTitle: 'Logo design',
    label: 'LOGO DESIGN ARCHIVE',
    description: '通过形态提炼与符号演绎，建立简洁、清晰且可延展的品牌识别记忆。',
    layout: 'single',
    pages: makeGalleryPages('logo', 'logo', [48]),
  },
  vi: {
    number: '05',
    title: 'VI 设计',
    enTitle: 'VI design',
    label: 'VISUAL IDENTITY ARCHIVE',
    description: '从品牌背景与标志概念出发，完整呈现识别规范、色彩系统、应用规则与物料延展。',
    layout: 'vi',
    pages: makeGalleryPages('vi', 'vi', [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
  },
  brand: {
    number: '06',
    title: '品牌设计',
    enTitle: 'Brand design',
    label: 'BRAND DESIGN ARCHIVE',
    description: '围绕桂花糕与烟海小食两组文化品牌，展示从主题提炼、视觉符号到包装和场景应用的系统设计。',
    layout: 'brand',
    pages: makeGalleryPages('brand', 'brand', [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44]),
  },
}

const spaceProjects = {
  shuxiang: {
    number: '01',
    title: '书香木愈阁',
    enTitle: 'Timber Healing Pavilion',
    label: 'PUBLIC SPACE / HEALING DESIGN',
    discipline: 'SPATIAL DESIGN',
    description: '以疗愈体验为核心的社区服务空间更新，整合场地研究、功能分区、自然材料与阅读休憩场景。',
    layout: 'space',
    pages: makeGalleryPages('shuxiang', 'shuxiang', [4, 5, 6, 7, 8], 'space'),
  },
  canal: {
    number: '02',
    title: '运河木造',
    enTitle: 'Canal Timber',
    label: 'CANAL CULTURE / TIMBER SPACE',
    discipline: 'SPATIAL DESIGN',
    description: '以运河文化与木构语言为线索，将旧建筑更新为兼具阅读、交流与文化体验的复合空间。',
    layout: 'space',
    pages: makeGalleryPages('canal', 'canal', [10, 11, 12], 'space'),
  },
  farm: {
    number: '03',
    title: '农耕部落',
    enTitle: 'Agrarian Community',
    label: 'RURAL REVITALIZATION / EXPERIENCE',
    discipline: 'SPATIAL DESIGN',
    description: '立足乡村振兴与农耕文化，把场地规划、景观节点、研学活动和参与式体验组织为完整叙事。',
    layout: 'space',
    pages: makeGalleryPages('farm', 'farm', [14, 15, 16, 17, 18], 'space'),
  },
  timber: {
    number: '04',
    title: '木韵',
    enTitle: 'Timber Rhythm',
    label: 'RESIDENTIAL SPACE / SMART LIVING',
    discipline: 'SPATIAL DESIGN',
    description: '以温润木质、适老尺度与智能家居系统回应居住者需求，形成安静、连续且具有安全感的住宅体验。',
    layout: 'space',
    pages: makeGalleryPages('timber', 'timber', [20, 21, 22, 23], 'space'),
  },
}

const portfolioCollections = {
  graphic: {
    number: '01',
    label: 'GRAPHIC & VISUAL DESIGN',
    title: '平面作品集',
    shortTitle: '平面视觉',
    cover: '/assets/graphic/poster/poster-15.webp',
    description: '围绕海报、文化视觉、UI 与文创延展，探索内容如何形成具有辨识度的图像语言。',
    tags: ['海报设计', '字体设计', 'UI 设计', '标志设计', 'VI 设计', '品牌设计'],
    hideHero: true,
    showPlaceholder: false,
    works: [
      { image: '/assets/graphic/vi/vi-13.webp', href: '#portfolio/graphic/vi', title: 'VI 设计', enTitle: 'VI design', category: 'VISUAL IDENTITY', year: '10 PAGES', description: '从核心识别到应用系统的完整视觉识别设计项目。' },
      { image: '/assets/graphic/poster/poster-15.webp', href: '#portfolio/graphic/poster', title: '海报设计', enTitle: 'Poster design', category: 'POSTER DESIGN', year: '07 PAGES', description: '文化主题、社会议题与实验视觉方向的系列海报作品。' },
      { image: '/assets/graphic/ui/ui-24.webp', href: '#portfolio/graphic/ui', title: 'UI 设计', enTitle: 'Interface design', category: 'INTERFACE DESIGN', year: '10 PAGES', description: '图标系统、交互流程与移动端数字产品体验设计。' },
      { image: '/assets/graphic/brand/brand-36.webp', href: '#portfolio/graphic/brand', title: '品牌设计', enTitle: 'Brand design', category: 'BRAND DESIGN', year: '11 PAGES', description: '品牌策略、视觉语言与多触点应用形成的完整体验。' },
      { image: '/assets/graphic/font/font-46.webp', href: '#portfolio/graphic/font', title: '字体设计', enTitle: 'Font design', category: 'FONT DESIGN', year: '01 PAGE', description: '字体实验、字形系统与定制标题设计的集中呈现。' },
      { image: '/assets/graphic/logo/logo-48.webp', href: '#portfolio/graphic/logo', title: '标志设计', enTitle: 'Logo design', category: 'LOGO DESIGN', year: '01 PAGE', description: '品牌标志、符号推演与识别形态的设计过程。' },
    ],
  },
  space: {
    number: '02',
    label: 'SPATIAL & EXPERIENCE DESIGN',
    title: '空间作品集',
    shortTitle: '空间体验',
    cover: '/assets/space/shuxiang/shuxiang-07.webp',
    description: '从人的行为、场地动线与叙事体验出发，整合空间规划、模型推演和视觉表达。',
    tags: ['书香木愈阁', '运河木造', '农耕部落', '木韵'],
    hideHero: true,
    showPlaceholder: false,
    works: [
      { image: '/assets/space/shuxiang/shuxiang-07.webp', href: '#portfolio/space/shuxiang', title: '书香木愈阁', enTitle: 'Timber Healing Pavilion', category: 'PUBLIC SPACE', year: '05 PAGES', description: '疗愈视角下的社区服务中心更新，整合阅读、休憩与公共服务。' },
      { image: '/assets/space/canal/canal-11.webp', href: '#portfolio/space/canal', title: '运河木造', enTitle: 'Canal Timber', category: 'SPATIAL DESIGN', year: '03 PAGES', description: '运河文化与木构语言共同构成的复合阅读与文化体验空间。' },
      { image: '/assets/space/farm/farm-17.webp', href: '#portfolio/space/farm', title: '农耕部落', enTitle: 'Agrarian Community', category: 'RURAL SPACE', year: '05 PAGES', description: '基于乡村振兴背景的农家体验空间与参与式场景设计。' },
      { image: '/assets/space/timber/timber-23.webp', href: '#portfolio/space/timber', title: '木韵', enTitle: 'Timber Rhythm', category: 'RESIDENTIAL SPACE', year: '04 PAGES', description: '以温和木质语言回应居住空间中的尺度、安全与情绪需求。' },
    ],
  },
}

const capabilities = [
  {
    number: '01',
    title: '项目策划与协同执行能力',
    en: 'PROJECT PLANNING',
    description: '以 VR 场景“供销社”组长经验为基础，统筹空间、交互、界面与视觉，并用标准化文档推动团队落地。',
    tools: '4 大功能区 · 4 类交互机制 · 小组统筹',
  },
  {
    number: '02',
    title: '品牌与文化内容全流程能力',
    en: 'CONTENT PRODUCTION',
    description: '从踏勘访谈、需求归纳到文化 IP、展板、空间建模与汇报交付，完成多类素材整合和多轮迭代。',
    tools: '调研 · IP · 展板 · 建模 · 汇报',
  },
  {
    number: '03',
    title: '公共文化传播适配能力',
    en: 'PUBLIC COMMUNICATION',
    description: '将文化研究与复杂信息转化为严谨、清晰且易理解的视觉表达，适配政务、国企及公共文化项目。',
    tools: '文化考据 · 信息梳理 · 规范化表达',
  },
  {
    number: '04',
    title: '创意策划与视觉创新能力',
    en: 'VISUAL INNOVATION',
    description: '以原创 IP 与触发式交互建立记忆点，把历史文化转化为可感知、可参与的数字体验。',
    tools: '10 张草图 · 60% 采纳率 · 交互叙事',
  },
  {
    number: '05',
    title: 'AI 与多栈工具输出能力',
    en: 'AI-ASSISTED DESIGN',
    description: '用 AI 辅助创意发散和素材探索，再通过多栈设计工具完成筛选、重构、精修与规范交付。',
    tools: 'Photoshop · Illustrator · Procreate · SketchUp · AIGC',
  },
]

function Arrow({ direction = 'diagonal' }) {
  return (
    <span className={`arrow arrow--${direction}`} aria-hidden="true">
      {direction === 'down' ? '↓' : '↗'}
    </span>
  )
}

function useDeferredWebGL(timeout = 600, respectReducedMotion = true) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (respectReducedMotion && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    let idleId
    let timerId
    const enable = () => setReady(true)

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(enable, { timeout })
    } else {
      timerId = window.setTimeout(enable, Math.min(timeout, 300))
    }

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId)
      if (timerId !== undefined) window.clearTimeout(timerId)
    }
  }, [timeout, respectReducedMotion])

  return ready
}

function SiteBackground() {
  const ready = useDeferredWebGL(850)
  const fallback = <div className="site-liquid-ether site-liquid-ether--fallback" aria-hidden="true" />

  if (!ready) return fallback

  return (
    <Suspense fallback={fallback}>
      <LazyLiquidEther
        className="site-liquid-ether"
        colors={liquidEtherColors}
        mouseForce={14}
        cursorSize={72}
        resolution={0.28}
        BFECC
        isViscous={false}
        iterationsPoisson={18}
        isBounce={false}
        autoDemo
        autoSpeed={0.24}
        autoIntensity={1.35}
        takeoverDuration={0.35}
        autoResumeDelay={1800}
        autoRampDuration={1.2}
        maxFps={45}
      />
    </Suspense>
  )
}

function SectionPlasmaBackground({ className = '' }) {
  const containerRef = useRef(null)
  const ready = useDeferredWebGL(350, false)
  const [nearViewport, setNearViewport] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    if (!('IntersectionObserver' in window)) {
      setNearViewport(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => setNearViewport(entry.isIntersecting),
      { rootMargin: '35% 0px', threshold: 0.01 },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={`section-plasma-background ${className}`} aria-hidden="true">
      {ready && nearViewport ? (
        <Suspense fallback={null}>
          <LazyPlasma
            color="#9a5bd1"
            speed={1}
            direction="pingpong"
            scale={1.16}
            opacity={0.66}
            mouseInteractive={false}
            maxFps={40}
          />
        </Suspense>
      ) : null}
    </div>
  )
}

function getPortfolioFromHash() {
  const match = window.location.hash.match(/^#portfolio\/(graphic|space)(?:\/[a-z-]+)?$/)
  return match ? match[1] : null
}

function getGraphicProjectFromHash() {
  const match = window.location.hash.match(/^#portfolio\/graphic\/(poster|font|ui|logo|vi|brand)$/)
  return match ? match[1] : null
}

function getSpaceProjectFromHash() {
  const match = window.location.hash.match(/^#portfolio\/space\/(shuxiang|canal|farm|timber)$/)
  return match ? match[1] : null
}

function PortfolioWorkContent({ work, index }) {
  return (
    <article className="portfolio-work">
      {work.image ? (
        <div className="portfolio-work__image">
          <img
            src={work.image}
            alt={`${work.title}作品图`}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
          />
        </div>
      ) : (
        <div className="portfolio-work__empty" aria-label={`${work.title}待添加作品`}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{work.enTitle}</strong>
          <small>WORKS TO BE ADDED</small>
        </div>
      )}
      <div className="portfolio-work__meta">
        <small>{String(index + 1).padStart(2, '0')} / {work.year}</small>
        <small>{work.category}</small>
      </div>
      <h2>{work.title}{work.enTitle && <span>{work.enTitle}</span>}</h2>
      <p>{work.description}</p>
      {work.href && <b className="portfolio-work__enter">查看完整作品 <Arrow /></b>}
    </article>
  )
}

function PortfolioDetail({ collection, onBack }) {
  const detailRef = useRef(null)

  useEffect(() => {
    let active = true
    let cleanup

    import('./animations').then(({ initPortfolioAnimations }) => {
      if (active && detailRef.current) cleanup = initPortfolioAnimations(detailRef.current)
    })

    return () => {
      active = false
      cleanup?.()
    }
  }, [])

  return (
    <main className={`portfolio-detail has-gsap ${collection.hideHero ? 'portfolio-detail--compact' : ''}`} ref={detailRef}>
      <SiteBackground />
      <header className="portfolio-detail__nav shell">
        <button className="portfolio-detail__brand" onClick={onBack}>
          <strong>CX</strong><span>陈兴</span>
        </button>
        <p>{collection.label}</p>
        <button className="portfolio-detail__back" onClick={onBack}>← 返回作品集</button>
      </header>

      {!collection.hideHero && (
        <section className="portfolio-detail__hero shell">
          <div>
            <p><span>{collection.number}</span> SELECTED PORTFOLIO</p>
            <h1>{collection.title}</h1>
            <div className="portfolio-detail__intro">
              <p>{collection.description}</p>
              <div>{collection.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
          <figure>
            <img
              src={collection.cover}
              alt={`${collection.title}封面`}
              decoding="async"
              fetchPriority="high"
            />
          </figure>
        </section>
      )}

      <section className="portfolio-detail__works shell">
        <div className="portfolio-detail__heading">
          <p>PROJECT INDEX</p>
          <span>{String(collection.works.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div className="portfolio-detail__grid">
          {collection.works.map((work, index) => (
            <BorderGlow
              className="portfolio-work-glow"
              key={work.title}
              edgeSensitivity={28}
              glowColor="278 88 78"
              backgroundColor="#120e16"
              borderRadius={28}
              glowRadius={34}
              glowIntensity={0.62}
              coneSpread={25}
              fillOpacity={0.2}
              colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
            >
              {work.href ? (
                <a className="portfolio-work-link" href={work.href} aria-label={`查看${work.title}完整作品`}>
                  <PortfolioWorkContent work={work} index={index} />
                </a>
              ) : (
                <PortfolioWorkContent work={work} index={index} />
              )}
            </BorderGlow>
          ))}
          {collection.showPlaceholder && (
            <BorderGlow
              className="portfolio-work-glow"
              edgeSensitivity={28}
              glowColor="278 88 78"
              backgroundColor="#120e16"
              borderRadius={28}
              glowRadius={34}
              glowIntensity={0.62}
              coneSpread={25}
              fillOpacity={0.2}
              colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
            >
              <article className="portfolio-work portfolio-work--placeholder">
                <small>NEXT / COMING SOON</small>
                <h2>更多项目<br />持续更新中</h2>
                <p>后续提供的新作品会继续补充在这里。</p>
              </article>
            </BorderGlow>
          )}
        </div>
      </section>

      <footer className="portfolio-detail__footer shell">
        <p>CHEN XING · DESIGN ARCHIVE 2026</p>
        <button onClick={onBack}>返回作品集 ↑</button>
      </footer>
    </main>
  )
}

function ProjectGallery({ project, onBack }) {
  const galleryRef = useRef(null)
  const discipline = project.discipline || 'GRAPHIC DESIGN'
  const hideHero = true
  const backLabel = discipline === 'SPATIAL DESIGN' ? '返回空间作品集' : '返回平面作品集'

  useEffect(() => {
    let active = true
    let cleanup

    import('./animations').then(({ initProjectGalleryAnimations }) => {
      if (active && galleryRef.current) cleanup = initProjectGalleryAnimations(galleryRef.current)
    })

    return () => {
      active = false
      cleanup?.()
    }
  }, [project])

  return (
    <main className={`project-gallery project-gallery--${project.layout} ${hideHero ? 'project-gallery--compact' : ''} has-gsap`} ref={galleryRef}>
      <SiteBackground />
      <header className="portfolio-detail__nav shell project-gallery__nav">
        <button className="portfolio-detail__brand" onClick={() => { window.location.hash = '' }}>
          <strong>CX</strong><span>陈兴</span>
        </button>
        <p>{project.label}</p>
        <button className="portfolio-detail__back" onClick={onBack}>← {backLabel}</button>
      </header>

      {!hideHero && (
        <section className="project-gallery__hero shell">
          <div className="project-gallery__eyebrow">
            <span>{project.number}</span>
            <p>{discipline} / SELECTED WORKS</p>
          </div>
          <h1><span>{project.title}</span>{project.enTitle}</h1>
          <div className="project-gallery__intro">
            <p>{project.description}</p>
            <dl>
              <div><dt>ARCHIVE</dt><dd>2026</dd></div>
              <div><dt>CONTENT</dt><dd>{String(project.pages.length).padStart(2, '0')} PAGES</dd></div>
              <div><dt>FORMAT</dt><dd>EDITORIAL</dd></div>
            </dl>
          </div>
        </section>
      )}

      <section className="project-gallery__works shell">
        <div className="project-gallery__heading">
          <p>PROJECT DOCUMENTATION</p>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
        <div className="project-gallery__grid">
          {project.pages.map((item, index) => (
            <BorderGlow
              className="project-gallery__glow"
              key={item.image}
              edgeSensitivity={26}
              glowColor="278 88 78"
              backgroundColor="#120e16"
              borderRadius={24}
              glowRadius={30}
              glowIntensity={0.58}
              coneSpread={24}
              fillOpacity={0.18}
              colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
            >
              <figure className="project-gallery__item">
                <div className="project-gallery__media">
                  <img
                    src={item.image}
                    alt={`${project.title}作品集第 ${item.page} 页`}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                  />
                </div>
                <figcaption>
                  <span>PAGE / {item.page}</span>
                  <p>{project.enTitle.toUpperCase()}</p>
                </figcaption>
              </figure>
            </BorderGlow>
          ))}
        </div>
      </section>

      <footer className="portfolio-detail__footer shell project-gallery__footer">
        <p>CHEN XING · {discipline} ARCHIVE 2026</p>
        <button onClick={onBack}>返回分类目录 ↑</button>
      </footer>
    </main>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('首页')
  const [menuOpen, setMenuOpen] = useState(false)
  const [navFloating, setNavFloating] = useState(false)
  const [portfolioView, setPortfolioView] = useState(getPortfolioFromHash)
  const [graphicProjectView, setGraphicProjectView] = useState(getGraphicProjectFromHash)
  const [spaceProjectView, setSpaceProjectView] = useState(getSpaceProjectFromHash)
  const siteRef = useRef(null)

  useEffect(() => {
    const updatePortfolioView = () => {
      setPortfolioView(getPortfolioFromHash())
      setGraphicProjectView(getGraphicProjectFromHash())
      setSpaceProjectView(getSpaceProjectFromHash())
    }
    window.addEventListener('hashchange', updatePortfolioView)
    return () => window.removeEventListener('hashchange', updatePortfolioView)
  }, [])

  useEffect(() => {
    if (portfolioView || !siteRef.current) return undefined

    let active = true
    let cleanup

    import('./animations').then(({ initSiteAnimations }) => {
      if (active && siteRef.current) cleanup = initSiteAnimations(siteRef.current, { playOpening: false })
    })

    return () => {
      active = false
      cleanup?.()
    }
  }, [portfolioView, graphicProjectView, spaceProjectView])

  useEffect(() => {
    if (portfolioView) {
      window.scrollTo(0, 0)
      return
    }

    if (window.location.hash !== '#works') return undefined

    const frame = requestAnimationFrame(() => document.getElementById('works')?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [portfolioView, graphicProjectView, spaceProjectView])

  useEffect(() => {
    if (portfolioView) return undefined

    const sections = [...document.querySelectorAll('[data-nav]')]
    const hero = document.getElementById('home')

    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target.dataset.nav) {
              setActiveSection(entry.target.dataset.nav)
            }
          })
        },
        { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
      )
      sections.forEach((section) => sectionObserver.observe(section))

      const heroObserver = hero
        ? new IntersectionObserver(
            ([entry]) => setNavFloating(!entry.isIntersecting && entry.boundingClientRect.top < 0),
            { threshold: 0 },
          )
        : null
      if (hero && heroObserver) heroObserver.observe(hero)

      return () => {
        sectionObserver.disconnect()
        heroObserver?.disconnect()
      }
    }

    let frame = 0
    const updateActiveSection = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        let current = sections[0]
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= window.innerHeight * 0.45) current = section
        })
        if (current?.dataset.nav) setActiveSection(current.dataset.nav)
        if (hero) setNavFloating(window.scrollY >= hero.offsetHeight - 8)
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    updateActiveSection()
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      cancelAnimationFrame(frame)
    }
  }, [portfolioView, graphicProjectView, spaceProjectView])

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const backToPortfolio = () => {
    window.location.hash = 'works'
  }

  const backToGraphicPortfolio = () => {
    window.location.hash = 'portfolio/graphic'
  }

  const backToSpacePortfolio = () => {
    window.location.hash = 'portfolio/space'
  }

  if (graphicProjectView) {
    return (
      <ProjectGallery
        key={graphicProjectView}
        project={graphicProjects[graphicProjectView]}
        onBack={backToGraphicPortfolio}
      />
    )
  }

  if (spaceProjectView) {
    return (
      <ProjectGallery
        key={spaceProjectView}
        project={spaceProjects[spaceProjectView]}
        onBack={backToSpacePortfolio}
      />
    )
  }

  if (portfolioView) {
    return <PortfolioDetail collection={portfolioCollections[portfolioView]} onBack={backToPortfolio} />
  }

  return (
    <main className="site has-gsap" ref={siteRef}>
      <SiteBackground />
      <section className="hero hero--editorial" id="home" data-nav="首页">
        <SectionPlasmaBackground className="section-plasma-background--hero" />
        <header className={navFloating ? 'nav shell is-floating' : 'nav shell'}>
          <button className="wordmark" onClick={() => goTo('home')} aria-label="返回首页">
            <span className="wordmark__short">CX</span>
            <span className="wordmark__cn">陈兴</span>
            <i />
            <small>PORTFOLIO<br />2026</small>
          </button>

          <button
            className="nav__toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="打开导航菜单"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>

          <nav className={menuOpen ? 'nav__links is-open' : 'nav__links'} aria-label="主导航">
            {navItems.map(([label, id], index) => (
              <button
                className={activeSection === label ? 'is-active' : ''}
                key={id}
                onClick={() => goTo(id)}
              >
                <small>0{index + 1}</small>
                {label}
              </button>
            ))}
          </nav>

          <button className="outline-button" onClick={() => goTo('contact')}>
            联系 <Arrow />
          </button>
        </header>

        <div className="hero__content shell">
          <div className="hero__kicker reveal reveal--one">
            <span>/ 空间设计 · 视觉系统 · AI 共创</span>
            <span>作品集 2026</span>
          </div>

          <div className="hero-editorial">
            <div className="hero-editorial__copy">
              <p className="hero__badge">空间设计 / 视觉设计 / AI 设计</p>
              <p className="hero__intro">
                从空间叙事到视觉系统与 AI 共创，建立更清晰、更高效、更具真实体验的设计表达。
              </p>
              <h1 className="hero__name hero__dimension-title" aria-label="DESIGN ACROSS DIMENSIONS">
                <span>DESIGN</span>
                <span>ACROSS</span>
                <span>DIMENSIONS</span>
              </h1>
              <button className="hero__cta" onClick={() => goTo('works')}>
                查看作品 <Arrow />
              </button>
            </div>

            <article className="hero-preview">
              <div className="hero-preview__label">
                <span aria-hidden="true">↖</span>
                <p>精选项目 · 视觉与空间实践</p>
              </div>
              <button className="hero-preview__image" onClick={() => goTo('works')}>
                <img
                  src="/assets/hero-selected-project.jpg"
                  alt="玉鸟主题视觉设计作品"
                  width="1100"
                  height="971"
                  decoding="async"
                  fetchPriority="high"
                />
                <span>查看 ↗</span>
              </button>
              <div className="hero-preview__meta">
                <small>SELECTED WORK / 2026</small>
                <strong>VISUAL · SPATIAL · AI</strong>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="about section" id="about" data-nav="关于">
        <div className="about-showcase shell">
          <div className="about-story">
            <p className="about-story__index"><span>01</span> 个人经历</p>
            <h2>Hi,I am 陈兴!</h2>
            <p className="about-story__copy">
              从环境设计专业到真实公共空间、VR 场景与 AIGC 辅助设计，我更关注设计结果背后的方法：如何把调研转化为策略，让创意更快显现，让团队协作更清晰。
            </p>
            <div className="about-story__facts">
              <article><small>设计定位</small><p>空间 / 视觉 / AI 设计师</p></article>
              <article><small>核心能力</small><p>空间构建 × 视觉系统 × AI 提效</p></article>
              <article><small>工作方式</small><p>调研 → 策略 → 视觉 → 交付</p></article>
            </div>
          </div>

          <BorderGlow
            className="about-glow about-glow--profile"
            edgeSensitivity={24}
            glowColor="278 88 78"
            backgroundColor="#111019"
            borderRadius={30}
            glowRadius={36}
            glowIntensity={0.75}
            coneSpread={28}
            animated
            magicBento={false}
            fillOpacity={0.3}
            colors={['#d6a0ff', '#f08fd4', '#aebfff']}
          >
            <figure className="profile-card">
              <div className="profile-card__image">
                <img
                  src="/assets/chenxing-portrait.jpg"
                  alt="设计师陈兴"
                  width="1399"
                  height="1400"
                  loading="lazy"
                  decoding="async"
                />
                <span>OPEN TO WORK</span>
              </div>
              <figcaption>
                <small>CHEN XING / 陈兴</small>
                <h3>空间 / 视觉 / AI 设计师</h3>
                <p>ENVIRONMENTAL DESIGN · NJUST</p>
                <div className="profile-card__tags">
                  <a href="tel:15665562482">156 6556 2482</a>
                  <a href="mailto:2482439046@qq.com">2482439046@qq.com</a>
                </div>
              </figcaption>
            </figure>
          </BorderGlow>

          <BorderGlow
            className="about-glow about-glow--dashboard"
            edgeSensitivity={28}
            glowColor="278 88 78"
            backgroundColor="#100e16"
            borderRadius={30}
            glowRadius={38}
            glowIntensity={0.7}
            coneSpread={25}
            fillOpacity={0.24}
            colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
          >
            <div className="about-dashboard">
              <div className="about-toolbox">
                <small>工具栈 / TOOLKIT</small>
                <h3>Photoshop / Illustrator / Procreate / SketchUp / Figma / AIGC</h3>
                <p>我擅长在二维视觉、三维空间与 AI 生成之间切换，用更高效的方式组织想法，并把它们转化为更接近真实项目的设计结果。</p>
              </div>

              <div className="about-timeline">
                <article>
                  <time>2026.06 - 至今</time>
                  <div><h3>南京理工大学专职科研岗 · 设计分析师</h3><p>参与公共空间更新研究，将现场调研、空间模型、文化 IP 与展示汇报整合为完整方案。</p></div>
                </article>
                <article>
                  <time>2025.05 - 2025.06</time>
                  <div><h3>VR 场景「供销社」· 小组组长</h3><p>负责 40㎡场景的功能分区、空间建模、交互脚本与历史视觉还原，项目获虚拟仿真优秀奖。</p></div>
                </article>
                <article>
                  <time>2022 - 2026</time>
                  <div><h3>南京理工大学 · 环境设计本科</h3><p>系统学习空间构成、展示创新、环境交互设计与虚拟仿真游戏设计。</p></div>
                </article>
              </div>
            </div>
          </BorderGlow>
        </div>
      </section>

      <section className="capabilities section shell" id="capabilities" data-nav="能力">
        <div className="section-heading">
          <p className="section-index"><span>02</span> PERSONAL STRENGTHS</p>
          <div className="strength-title">
            <span className="strength-title__outline" aria-hidden="true">STRENGTHS</span>
            <p className="strength-title__meta">PERSONAL / STRENGTHS</p>
            <h2 aria-label="个人优势 Personal Strengths">
              <span>个人</span><em>优势</em>
            </h2>
            <div className="strength-title__footer">
              <strong>PERSONAL<br />STRENGTHS</strong>
              <p>从策略到交付，把创意、研究与工具能力转化为真实成果。</p>
            </div>
          </div>
        </div>

        <div className="capability-grid">
          {capabilities.map((capability) => (
            <BorderGlow
              className="capability-glow"
              key={capability.number}
              edgeSensitivity={26}
              glowColor="278 88 78"
              backgroundColor="#120e16"
              borderRadius={28}
              glowRadius={34}
              glowIntensity={0.65}
              coneSpread={26}
              fillOpacity={0.22}
              colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
            >
              <article className="capability-card" tabIndex={0}>
                <div className="capability-card__header">
                  <span>{capability.number}</span>
                  <span>{capability.en}</span>
                </div>
                <h3>
                  {capability.title.endsWith('能力') ? (
                    <>{capability.title.slice(0, -2)}<span className="capability-card__keep">能力</span></>
                  ) : capability.title}
                </h3>
                <p>{capability.description}</p>
                <small>{capability.tools}</small>
              </article>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section className="works section" id="works" data-nav="作品">
        <div className="shell">
          <div className="portfolio-hub__heading">
            <p className="section-index"><span>03</span> SELECTED PORTFOLIOS</p>
            <h2><span>PORTFOLIO</span><small>作品集</small></h2>
            <p>作品分为平面视觉与空间体验两个方向。选择一个分类，进入完整作品集预览。</p>
          </div>

          <div className="portfolio-categories">
            {Object.entries(portfolioCollections).map(([key, collection]) => (
              <BorderGlow
                className="portfolio-category-glow"
                key={key}
                edgeSensitivity={26}
                glowColor="278 88 78"
                backgroundColor="#120e16"
                borderRadius={30}
                glowRadius={36}
                glowIntensity={0.68}
                coneSpread={26}
                fillOpacity={0.24}
                colors={['#d6a0ff', '#ec8bcf', '#9caeff']}
              >
                <a className="portfolio-category" href={`#portfolio/${key}`}>
                  <div className="portfolio-category__image">
                    <img
                      src={collection.cover}
                      alt={`${collection.title}封面`}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="portfolio-category__veil" />
                    <span>{collection.number}</span>
                    <strong>ENTER <Arrow /></strong>
                  </div>
                  <div className="portfolio-category__body">
                    <small>{collection.label}</small>
                    <h3>{collection.shortTitle}</h3>
                    <p>{collection.description}</p>
                    <div>{collection.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <b>查看{collection.title} <Arrow /></b>
                  </div>
                </a>
              </BorderGlow>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact" data-nav="联系">
        <SectionPlasmaBackground className="section-plasma-background--contact" />
        <div className="contact__content shell">
          <div className="section-heading">
            <p className="section-index"><span>04</span> LET'S CREATE TOGETHER</p>
            <p className="section-note">AVAILABLE FOR<br />NEW OPPORTUNITIES</p>
          </div>

          <div className="contact__main">
            <p>让空间被感知</p>
            <p>让视觉被记住</p>
            <p>让技术真正落地</p>

            <div className="contact__channels" aria-label="联系方式">
              <a className="contact-channel" href="mailto:2482439046@qq.com">
                <span className="contact-channel__icon contact-channel__icon--mail" aria-hidden="true" />
                <span><small>EMAIL</small>2482439046@QQ.COM</span>
              </a>
              <div className="contact-channel">
                <span className="contact-channel__icon contact-channel__icon--wechat" aria-hidden="true" />
                <span><small>WECHAT</small>CEXN11</span>
              </div>
            </div>
          </div>

          <footer className="contact__footer">
            <div>
              <small>PHONE</small>
              <a href="tel:15665562482">+86 156 6556 2482</a>
            </div>
            <p>© 2026 CHEN XING<br />VISUAL · AI · SPATIAL DESIGN</p>
            <button onClick={() => goTo('home')}>BACK TO TOP <Arrow direction="down" /></button>
          </footer>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
