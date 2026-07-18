import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './MagicBento.css'

const MOBILE_BREAKPOINT = 768

export default function MagicBento({
  children,
  className = '',
  glowColor = '214, 160, 255',
  particleCount = 7,
  spotlightRadius = 320,
  enableStars = true,
  enableSpotlight = true,
  enableTilt = true,
  enableMagnetism = true,
  clickEffect = true,
  disableAnimations = false,
}) {
  const cardRef = useRef(null)
  const particlesRef = useRef([])
  const timeoutsRef = useRef([])
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT)
    update()
    window.addEventListener('resize', update, { passive: true })
    return () => window.removeEventListener('resize', update)
  }, [])

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout)
    timeoutsRef.current = []
    particlesRef.current.forEach((particle) => {
      gsap.killTweensOf(particle)
      particle.remove()
    })
    particlesRef.current = []
  }, [])

  useEffect(() => {
    const card = cardRef.current
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const disabled = disableAnimations || isMobile || prefersReducedMotion
    if (!card || disabled) return undefined

    const resetCard = () => {
      card.style.setProperty('--magic-intensity', '0')
      gsap.to(card, {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const createStars = () => {
      if (!enableStars) return
      const { width, height } = card.getBoundingClientRect()
      for (let index = 0; index < particleCount; index += 1) {
        const timeout = window.setTimeout(() => {
          if (!card.matches(':hover')) return
          const particle = document.createElement('i')
          particle.className = 'magic-bento__particle'
          particle.style.left = `${12 + Math.random() * Math.max(width - 24, 1)}px`
          particle.style.top = `${12 + Math.random() * Math.max(height - 24, 1)}px`
          particle.style.setProperty('--particle-size', `${2 + Math.random() * 2.5}px`)
          card.appendChild(particle)
          particlesRef.current.push(particle)

          gsap.fromTo(particle,
            { scale: 0, autoAlpha: 0 },
            { scale: 1, autoAlpha: 0.85, duration: 0.55, ease: 'power3.out' },
          )
          gsap.to(particle, {
            x: (Math.random() - 0.5) * 42,
            y: (Math.random() - 0.5) * 42,
            autoAlpha: 0.2,
            duration: 2.6 + Math.random() * 1.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        }, index * 90)
        timeoutsRef.current.push(timeout)
      }
    }

    const handlePointerEnter = () => {
      card.style.setProperty('--magic-intensity', '1')
      createStars()
    }

    const handlePointerMove = (event) => {
      const rect = card.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const normalizedX = (x - centerX) / Math.max(centerX, 1)
      const normalizedY = (y - centerY) / Math.max(centerY, 1)

      if (enableSpotlight) {
        card.style.setProperty('--magic-x', `${(x / rect.width) * 100}%`)
        card.style.setProperty('--magic-y', `${(y / rect.height) * 100}%`)
      }

      gsap.to(card, {
        x: enableMagnetism ? normalizedX * 5 : 0,
        y: enableMagnetism ? normalizedY * 5 : 0,
        rotateX: enableTilt ? normalizedY * -2.2 : 0,
        rotateY: enableTilt ? normalizedX * 2.2 : 0,
        transformPerspective: 1100,
        duration: 0.48,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const handlePointerLeave = () => {
      clearParticles()
      resetCard()
    }

    const handleClick = (event) => {
      if (!clickEffect) return
      const rect = card.getBoundingClientRect()
      const ripple = document.createElement('i')
      ripple.className = 'magic-bento__ripple'
      ripple.style.left = `${event.clientX - rect.left}px`
      ripple.style.top = `${event.clientY - rect.top}px`
      card.appendChild(ripple)
      gsap.fromTo(ripple,
        { scale: 0, autoAlpha: 0.7 },
        { scale: 1, autoAlpha: 0, duration: 0.95, ease: 'power3.out', onComplete: () => ripple.remove() },
      )
    }

    card.addEventListener('pointerenter', handlePointerEnter)
    card.addEventListener('pointermove', handlePointerMove)
    card.addEventListener('pointerleave', handlePointerLeave)
    card.addEventListener('click', handleClick)

    return () => {
      card.removeEventListener('pointerenter', handlePointerEnter)
      card.removeEventListener('pointermove', handlePointerMove)
      card.removeEventListener('pointerleave', handlePointerLeave)
      card.removeEventListener('click', handleClick)
      clearParticles()
      gsap.killTweensOf(card)
    }
  }, [clickEffect, clearParticles, disableAnimations, enableMagnetism, enableSpotlight, enableStars, enableTilt, isMobile, particleCount])

  return (
    <div
      ref={cardRef}
      className={`magic-bento ${className}`}
      style={{
        '--magic-color': glowColor,
        '--magic-radius': `${spotlightRadius}px`,
      }}
    >
      {children}
    </div>
  )
}
