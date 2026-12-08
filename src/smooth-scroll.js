const EASE = 0.18

export function enableSmoothScroll() {
  if (window.__carepaySmoothScroll) return
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (motion.matches) return
  window.__carepaySmoothScroll = true

  const scroller = document.scrollingElement
  document.documentElement.style.scrollBehavior = 'auto'

  let target = scroller.scrollTop
  let written = scroller.scrollTop
  let frame = 0

  function limit(value) {
    const max = Math.max(0, scroller.scrollHeight - window.innerHeight)
    return Math.min(max, Math.max(0, value))
  }

  function write(value) {
    written = value
    scroller.scrollTop = value
  }

  function tick() {
    const current = scroller.scrollTop
    const next = current + (target - current) * EASE
    if (Math.abs(target - next) < 0.5) {
      write(target)
      frame = 0
      return
    }
    write(next)
    frame = requestAnimationFrame(tick)
  }

  function go(value) {
    target = limit(value)
    if (!frame) frame = requestAnimationFrame(tick)
  }

  window.addEventListener(
    'wheel',
    (event) => {
      if (motion.matches || event.ctrlKey) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      event.preventDefault()
      const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1
      if (!frame) target = scroller.scrollTop
      go(target + event.deltaY * scale)
    },
    { passive: false },
  )

  window.addEventListener(
    'scroll',
    () => {
      if (Math.abs(scroller.scrollTop - written) < 1) return
      target = scroller.scrollTop
      written = target
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    },
    { passive: true },
  )

  document.addEventListener('click', (event) => {
    if (motion.matches) return
    const origin = event.target instanceof Element ? event.target : event.target.parentElement
    const link = origin?.closest('a[href^="#"]')
    if (!link) return
    const id = link.getAttribute('href').slice(1)
    const destination = id ? document.getElementById(id) : null
    if (!destination) return
    event.preventDefault()
    go(destination.getBoundingClientRect().top + scroller.scrollTop)
  })

  motion.addEventListener('change', () => {
    if (!motion.matches) return
    document.documentElement.style.scrollBehavior = 'auto'
    if (frame) cancelAnimationFrame(frame)
  })
}
