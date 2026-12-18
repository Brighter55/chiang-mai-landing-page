import { useEffect, useRef } from 'react'

type Particle = {
  soft: boolean
  radius: number
  x: number
  y: number
  vx: number
  vy: number
  swayA: number
  swayW: number
  phase: number
  alpha: number
}

type SpriteStop = [offset: number, color: string]

function makeSprite(size: number, stops: SpriteStop[]) {
  const sprite = document.createElement('canvas')
  sprite.width = size
  sprite.height = size

  const context = sprite.getContext('2d')
  if (!context) return sprite

  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  for (const [offset, color] of stops) gradient.addColorStop(offset, color)

  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)
  return sprite
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = reduceQuery.matches
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let rafId = 0
    let lastTime = 0
    let elapsed = 0
    let resizeTimer = 0

    const crispSprite = makeSprite(32, [
      [0, 'rgba(255,255,255,1)'],
      [0.6, 'rgba(255,255,255,1)'],
      [0.78, 'rgba(255,255,255,0.6)'],
      [1, 'rgba(255,255,255,0)'],
    ])
    const softSprite = makeSprite(64, [
      [0, 'rgba(255,255,255,0.95)'],
      [0.2, 'rgba(255,255,255,0.85)'],
      [0.45, 'rgba(255,255,255,0.42)'],
      [0.72, 'rgba(255,255,255,0.12)'],
      [1, 'rgba(255,255,255,0)'],
    ])

    const particleCount = (viewportWidth: number, viewportHeight: number) => {
      const phone = viewportWidth < 640
      const count = Math.round((viewportWidth * viewportHeight) / (phone ? 6800 : 4200))
      return Math.max(phone ? 40 : 110, Math.min(phone ? 90 : 300, count))
    }

    const makeParticle = (soft: boolean, randomY: boolean): Particle => {
      const radius = soft ? 2.8 + Math.random() * 1.8 : 0.7 + Math.random() * 1.5
      return {
        soft,
        radius,
        x: Math.random() * (width + 80) - 40,
        y: randomY ? Math.random() * height : Math.random() * (height + 40) - 20,
        vx: (Math.random() - 0.5) * 26,
        vy: soft ? 14 + Math.random() * 26 : 24 + Math.random() * 58,
        swayA: soft ? 8 + Math.random() * 14 : 3 + Math.random() * 9,
        swayW: soft ? 0.25 + Math.random() * 0.45 : 0.35 + Math.random() * 0.75,
        phase: Math.random() * Math.PI * 2,
        alpha: soft ? 0.5 + Math.random() * 0.35 : 0.55 + Math.random() * 0.45,
      }
    }

    const initParticles = () => {
      const total = particleCount(width, height)
      particles = []
      for (let index = 0; index < total; index += 1) {
        particles.push(makeParticle(index % 9 === 0, reduceMotion))
      }
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      for (const particle of particles) {
        const x = particle.x + Math.sin(time * particle.swayW + particle.phase) * particle.swayA
        context.globalAlpha = particle.alpha

        if (particle.soft) {
          const size = particle.radius * 2.3
          context.drawImage(softSprite, x - size, particle.y - size, size * 2, size * 2)
        } else {
          context.drawImage(
            crispSprite,
            x - particle.radius,
            particle.y - particle.radius,
            particle.radius * 2,
            particle.radius * 2,
          )
        }
      }
      context.globalAlpha = 1
    }

    const step = (deltaTime: number) => {
      for (const particle of particles) {
        particle.y += particle.vy * deltaTime
        particle.x += particle.vx * deltaTime

        if (particle.y - particle.radius * 2 > height + 12) {
          particle.y = -particle.radius * 2 - Math.random() * 24
          particle.x = Math.random() * (width + 80) - 40
        }

        if (particle.x < -40) particle.x += width + 80
        else if (particle.x > width + 40) particle.x -= width + 80
      }
    }

    const frame = (now: number) => {
      rafId = 0
      if (document.hidden || reduceMotion) return

      if (!lastTime) lastTime = now
      const deltaTime = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      elapsed += deltaTime
      step(deltaTime)
      draw(elapsed)
      rafId = window.requestAnimationFrame(frame)
    }

    const start = () => {
      if (reduceMotion) {
        draw(0)
        return
      }

      if (!rafId) {
        lastTime = 0
        rafId = window.requestAnimationFrame(frame)
      }
    }

    const stop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const resize = () => {
      const nextWidth = Math.max(1, window.innerWidth)
      const nextHeight = Math.max(1, window.innerHeight)
      const widthChanged = Math.abs(nextWidth - width) > 4

      width = nextWidth
      height = nextHeight
      const devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * devicePixelRatio)
      canvas.height = Math.round(height * devicePixelRatio)
      context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)

      if (widthChanged || particles.length === 0) initParticles()
      if (reduceMotion) draw(0)
    }

    const handleResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 120)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stop()
      else start()
    }

    const handleReduceChange = () => {
      reduceMotion = reduceQuery.matches
      stop()
      initParticles()
      if (reduceMotion) draw(0)
      else start()
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    if (typeof reduceQuery.addEventListener === 'function') {
      reduceQuery.addEventListener('change', handleReduceChange)
    } else {
      reduceQuery.addListener(handleReduceChange)
    }

    resize()
    start()

    return () => {
      stop()
      window.clearTimeout(resizeTimer)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)

      if (typeof reduceQuery.removeEventListener === 'function') {
        reduceQuery.removeEventListener('change', handleReduceChange)
      } else {
        reduceQuery.removeListener(handleReduceChange)
      }
    }
  }, [])

  return <canvas ref={canvasRef} id="snow" aria-hidden="true" />
}
