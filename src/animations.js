import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true })

const EASE_MASK = 'power4.inOut'
const EASE_ENTER = 'expo.out'
const EASE_SUPPORT = 'power3.out'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function maskReveal(targets, trigger, {
  start = 'top 76%',
  y = 120,
  scaleX = 0.58,
  duration = 1.55,
  stagger = 0.12,
} = {}) {
  const elements = gsap.utils.toArray(targets)
  if (!elements.length || !trigger) return

  gsap.fromTo(elements,
    {
      clipPath: 'inset(0 0 100% 0)',
      y,
      scaleX,
      autoAlpha: 0,
      transformOrigin: '0 100%',
      willChange: 'transform, opacity, clip-path',
    },
    {
      clipPath: 'inset(0 0 0% 0)',
      y: 0,
      scaleX: 1,
      autoAlpha: 1,
      duration,
      stagger,
      ease: EASE_ENTER,
      clearProps: 'transform,opacity,visibility,clipPath,willChange',
      scrollTrigger: { trigger, start, once: true },
    },
  )
}

function staggerReveal(root, selector, {
  start = 'top 84%',
  y = 120,
  scale = 0.96,
  duration = 1.35,
  stagger = 0.14,
  batchMax = 4,
} = {}) {
  const items = gsap.utils.toArray(root.querySelectorAll(selector))
  if (!items.length) return

  gsap.set(items, {
    y,
    scale,
    autoAlpha: 0,
    clipPath: 'inset(10% 0 0 0)',
    transformOrigin: '50% 100%',
    willChange: 'transform, opacity, clip-path',
  })

  ScrollTrigger.batch(items, {
    start,
    once: true,
    interval: 0.12,
    batchMax,
    onEnter: (batch) => gsap.to(batch, {
      y: 0,
      scale: 1,
      autoAlpha: 1,
      clipPath: 'inset(0% 0 0 0)',
      duration,
      stagger,
      ease: EASE_ENTER,
      overwrite: 'auto',
      clearProps: 'transform,opacity,visibility,clipPath,willChange',
    }),
  })
}

function imageReveal(imageWrap, image, trigger, start = 'top 84%') {
  if (!imageWrap || !image || !trigger) return

  gsap.set(imageWrap, {
    clipPath: 'inset(0 0 100% 0)',
    willChange: 'clip-path',
  })
  gsap.set(image, {
    scale: 1.14,
    transformOrigin: '50% 50%',
    willChange: 'transform',
  })

  gsap.timeline({
    scrollTrigger: { trigger, start, once: true },
    defaults: { overwrite: 'auto' },
  })
    .to(imageWrap, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 1.5,
      ease: EASE_MASK,
      clearProps: 'clipPath,willChange',
    }, 0)
    .to(image, {
      scale: 1,
      duration: 1.9,
      ease: EASE_ENTER,
      clearProps: 'scale,willChange',
    }, 0)
}

function addImageParallax(items) {
  if (window.innerWidth <= 760) return

  items.forEach(({ wrap, image }, index) => {
    if (!wrap || !image) return
    gsap.fromTo(image,
      { yPercent: index % 2 === 0 ? 3 : 1.5 },
      {
        yPercent: index % 2 === 0 ? -4 : -5.5,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.8,
        },
      },
    )
  })
}

function supportReveal(targets, trigger, {
  start = 'top 78%',
  y = 46,
  duration = 1.05,
  stagger = 0.14,
} = {}) {
  const elements = gsap.utils.toArray(targets)
  if (!elements.length || !trigger) return

  gsap.from(elements, {
    y,
    autoAlpha: 0,
    duration,
    stagger,
    ease: EASE_SUPPORT,
    scrollTrigger: { trigger, start, once: true },
  })
}

export function initSiteAnimations(root, { playOpening = true } = {}) {
  if (!root) return undefined

  if (prefersReducedMotion()) {
    root.querySelector('.opening-animation')?.remove()
    document.body.classList.remove('is-opening')
    return undefined
  }

  if (playOpening) document.body.classList.add('is-opening')

  const context = gsap.context(() => {
    const opening = root.querySelector('.opening-animation')
    const hero = root.querySelector('.hero')

    if (playOpening) {
      gsap.set('.nav, .hero__kicker, .hero__badge, .hero__intro, .hero__cta, .hero__scroll, .hero__count', {
        autoAlpha: 0,
      })
      gsap.set('.nav', { y: -44 })
      gsap.set('.hero__kicker, .hero__badge, .hero__intro, .hero__cta', { y: 42 })
      gsap.set('.hero__gridlines i', { scaleY: 0, transformOrigin: '50% 0%' })
      gsap.set('.hero__name', {
        clipPath: 'inset(0 0 100% 0)',
        y: 180,
        scaleX: 0.46,
        transformOrigin: '50% 100%',
      })

      const openingTimeline = gsap.timeline({
        defaults: { ease: EASE_MASK },
        onComplete: () => {
          document.body.classList.remove('is-opening')
          opening?.remove()
          ScrollTrigger.refresh()
        },
      })

      openingTimeline
        .fromTo('.opening-animation__line',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.15, transformOrigin: '0 50%' },
          0.08,
        )
        .fromTo('.opening-animation__word span',
          {
            yPercent: 135,
            scaleX: 0.34,
            skewX: 7,
            clipPath: 'inset(0 0 100% 0)',
          },
          {
            yPercent: 0,
            scaleX: 1,
            skewX: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.55,
            stagger: 0.12,
            ease: EASE_ENTER,
          },
          0.22,
        )
        .fromTo('.opening-animation__meta span',
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.14, duration: 0.8, ease: EASE_SUPPORT },
          0.56,
        )
        .fromTo('.opening-animation__progress > *',
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.75, ease: EASE_SUPPORT },
          0.76,
        )
        .fromTo('.opening-animation__progress i',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.25, transformOrigin: '0 50%' },
          0.82,
        )
        .to('.opening-animation__word span:first-child', {
          xPercent: -118,
          scaleX: 1.22,
          duration: 1.05,
          ease: EASE_MASK,
        }, 2.04)
        .to('.opening-animation__word span:last-child', {
          xPercent: 118,
          scaleX: 1.22,
          duration: 1.05,
          ease: EASE_MASK,
        }, 2.04)
        .to('.opening-animation__meta, .opening-animation__progress, .opening-animation__line', {
          autoAlpha: 0,
          duration: 0.48,
          ease: 'power2.out',
        }, 2.18)
        .to('.opening-animation__panel--top', { yPercent: -102, duration: 1.45 }, 2.42)
        .to('.opening-animation__panel--bottom', { yPercent: 102, duration: 1.45 }, 2.42)
        .to('.nav', { autoAlpha: 1, y: 0, duration: 1.05, ease: EASE_SUPPORT }, 3.04)
        .to('.hero__gridlines i', { scaleY: 1, duration: 1.45, stagger: 0.12 }, 3.02)
        .to('.hero__kicker', { autoAlpha: 1, y: 0, duration: 1, ease: EASE_SUPPORT }, 3.12)
        .to('.hero__badge', { autoAlpha: 1, y: 0, duration: 1, ease: EASE_SUPPORT }, 3.24)
        .to('.hero__name', {
          clipPath: 'inset(0 0 0% 0)',
          y: 0,
          scaleX: 1,
          duration: 1.8,
          ease: EASE_ENTER,
        }, 3.02)
        .to('.hero__intro', { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE_SUPPORT }, 3.55)
        .to('.hero__cta', { autoAlpha: 1, y: 0, duration: 1.05, ease: EASE_SUPPORT }, 3.72)
        .to('.hero__scroll, .hero__count', { autoAlpha: 1, duration: 0.9, ease: 'power2.out' }, 4.02)
        .to(opening, { autoAlpha: 0, duration: 0.14, ease: 'none' }, 3.94)
    } else {
      opening?.remove()
      gsap.set('.nav, .hero__kicker, .hero__badge, .hero__intro, .hero__name, .hero__cta, .hero__scroll, .hero__count', {
        clearProps: 'all',
        autoAlpha: 1,
      })
    }

    const aboutStory = root.querySelector('.about-story')
    maskReveal('.about-story h2', aboutStory, { start: 'top 72%', y: 115, scaleX: 0.62, duration: 1.65 })
    supportReveal('.about-story__index, .about-story__copy, .about-story__facts article', aboutStory, {
      start: 'top 69%', y: 58, duration: 1.15, stagger: 0.13,
    })
    staggerReveal(root, '.about-glow', { start: 'top 76%', y: 125, scale: 0.945, duration: 1.45, stagger: 0.18 })

    const profileWrap = root.querySelector('.profile-card__image')
    const profileImage = profileWrap?.querySelector('img')
    imageReveal(profileWrap, profileImage, profileWrap, 'top 80%')

    const capabilities = root.querySelector('.capabilities')
    gsap.fromTo('.strength-title__outline',
      { xPercent: -52, scaleX: 0.38, autoAlpha: 0 },
      {
        xPercent: 0,
        scaleX: 1,
        autoAlpha: 0.18,
        duration: 1.8,
        ease: EASE_ENTER,
        scrollTrigger: { trigger: capabilities, start: 'top 72%', once: true },
      },
    )
    maskReveal('.strength-title h2 > *', root.querySelector('.strength-title'), {
      start: 'top 74%', y: 130, scaleX: 0.46, duration: 1.6, stagger: 0.16,
    })
    supportReveal('.strength-title__meta, .strength-title__footer', root.querySelector('.strength-title'), {
      start: 'top 70%', y: 42, duration: 1.1, stagger: 0.17,
    })
    staggerReveal(root, '.capability-glow', {
      start: 'top 82%', y: 140, scale: 0.945, duration: 1.45, stagger: 0.15, batchMax: 5,
    })

    const works = root.querySelector('.works')
    maskReveal('.portfolio-hub__heading h2 > span', works, {
      start: 'top 74%', y: 150, scaleX: 0.42, duration: 1.75,
    })
    supportReveal('.portfolio-hub__heading .section-index, .portfolio-hub__heading h2 small, .portfolio-hub__heading > p:last-child', root.querySelector('.portfolio-hub__heading'), {
      start: 'top 72%', y: 52, duration: 1.1, stagger: 0.15,
    })
    staggerReveal(root, '.portfolio-category-glow', {
      start: 'top 82%', y: 150, scale: 0.95, duration: 1.5, stagger: 0.2, batchMax: 2,
    })

    const categoryImages = [...root.querySelectorAll('.portfolio-category__image')].map((wrap) => ({
      wrap,
      image: wrap.querySelector('img'),
    }))
    categoryImages.forEach(({ wrap, image }) => imageReveal(wrap, image, wrap, 'top 86%'))

    const contact = root.querySelector('.contact')
    supportReveal('.contact .section-index, .contact .section-note', contact, {
      start: 'top 72%', y: 40, duration: 1.05, stagger: 0.14,
    })
    maskReveal('.contact__main p', root.querySelector('.contact__main'), {
      start: 'top 78%', y: 125, scaleX: 0.56, duration: 1.55, stagger: 0.14,
    })
    supportReveal('.contact__channels, .contact__footer', root.querySelector('.contact__main'), {
      start: 'top 76%', y: 54, duration: 1.15, stagger: 0.2,
    })

    addImageParallax([{ wrap: profileWrap, image: profileImage }, ...categoryImages])

    gsap.to(hero, {
      yPercent: 5,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.9,
      },
    })
  }, root)

  return () => {
    document.body.classList.remove('is-opening')
    context.revert()
  }
}

export function initPortfolioAnimations(root) {
  if (!root || prefersReducedMotion()) return undefined

  const context = gsap.context(() => {
    gsap.from('.portfolio-detail__nav', {
      y: -46,
      autoAlpha: 0,
      duration: 1.15,
      ease: EASE_SUPPORT,
    })

    const heroFigure = root.querySelector('.portfolio-detail__hero figure')
    const heroImage = heroFigure?.querySelector('img')
    if (heroFigure) {
      maskReveal('.portfolio-detail__hero h1', root.querySelector('.portfolio-detail__hero'), {
        start: 'top 94%', y: 115, scaleX: 0.54, duration: 1.6,
      })
      supportReveal('.portfolio-detail__hero > div > p, .portfolio-detail__intro', root.querySelector('.portfolio-detail__hero'), {
        start: 'top 94%', y: 48, duration: 1.05, stagger: 0.15,
      })
      imageReveal(heroFigure, heroImage, heroFigure, 'top 94%')
    }

    maskReveal('.portfolio-detail__heading p', root.querySelector('.portfolio-detail__works'), {
      start: 'top 84%', y: 70, scaleX: 0.62, duration: 1.3,
    })
    supportReveal('.portfolio-detail__heading span', root.querySelector('.portfolio-detail__works'), {
      start: 'top 84%', y: 34, duration: 1,
    })
    staggerReveal(root, '.portfolio-work-glow', {
      start: 'top 88%', y: 130, scale: 0.955, duration: 1.4, stagger: 0.16, batchMax: 2,
    })

    const workImages = [...root.querySelectorAll('.portfolio-work__image')].map((wrap) => ({
      wrap,
      image: wrap.querySelector('img'),
    }))
    workImages.forEach(({ wrap, image }) => imageReveal(wrap, image, wrap, 'top 89%'))
    addImageParallax([{ wrap: heroFigure, image: heroImage }, ...workImages])
  }, root)

  return () => context.revert()
}

export function initProjectGalleryAnimations(root) {
  if (!root || prefersReducedMotion()) return undefined

  const context = gsap.context(() => {
    gsap.from('.project-gallery__nav', {
      y: -46,
      autoAlpha: 0,
      duration: 1.15,
      ease: EASE_SUPPORT,
    })

    if (root.querySelector('.project-gallery__hero')) {
      supportReveal('.project-gallery__eyebrow', root.querySelector('.project-gallery__hero'), {
        start: 'top 96%', y: 42, duration: 1,
      })
      maskReveal('.project-gallery__hero h1', root.querySelector('.project-gallery__hero'), {
        start: 'top 96%', y: 125, scaleX: 0.5, duration: 1.65,
      })
      supportReveal('.project-gallery__intro > *', root.querySelector('.project-gallery__hero'), {
        start: 'top 94%', y: 48, duration: 1.05, stagger: 0.14,
      })
    }

    maskReveal('.project-gallery__heading p', root.querySelector('.project-gallery__works'), {
      start: 'top 88%', y: 68, scaleX: 0.6, duration: 1.3,
    })
    supportReveal('.project-gallery__heading span', root.querySelector('.project-gallery__works'), {
      start: 'top 88%', y: 32, duration: 1,
    })
    staggerReveal(root, '.project-gallery__glow', {
      start: 'top 90%', y: 125, scale: 0.96, duration: 1.4, stagger: 0.15, batchMax: 3,
    })

    const galleryImages = [...root.querySelectorAll('.project-gallery__media')].map((wrap) => ({
      wrap,
      image: wrap.querySelector('img'),
    }))

    galleryImages.forEach(({ wrap, image }) => imageReveal(wrap, image, wrap, 'top 92%'))
    addImageParallax(galleryImages)
  }, root)

  return () => context.revert()
}
