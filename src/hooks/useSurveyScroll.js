import { useEffect, useRef, useState } from 'react'

// 손을 뗀 뒤 가까운 화면으로 흘러가기 시작하는 시간
const IDLE_DELAY = 130

// 화면 사이를 자동으로 흘러가는 시간 배율 (1보다 작을수록 빠름). 0.7 = 1.4배 빠르게
const SCROLL_SPEED = 0.7

const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

// 문서 높이를 마지막으로 갈 수 있는 화면(max)까지로 맞춤
function setTrackHeight(track, motion) {
  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
  )
  track.style.height = `${(motion.max + 1) * window.innerHeight - headerHeight}px`
}

function startScroll(motion, panel, ms) {
  const top = panel * window.innerHeight
  motion.idle = 0

  if (prefersCalm()) {
    motion.auto = null
    window.scrollTo(0, top)
    return
  }

  motion.auto = { from: window.scrollY, to: top, start: performance.now(), ms: ms * SCROLL_SPEED }
}

// 화면 하나가 한 장(panel)인 스크롤. panel 0 은 첫 화면, 그 뒤는 문항
function useSurveyScroll(panelCount, onPanelChange) {
  const trackRef = useRef(null)
  // 매 프레임 바뀌는 값. 식물과 배경이 함께 읽습니다
  const motionRef = useRef({
    cur: 0, // 부드럽게 따라가는 현재 위치 (화면 단위)
    vel: 0,
    mx: 0,
    my: 0,
    max: 0,
    auto: null,
    idle: 0,
    plants: [], // FloatingPlants 가 채움
  })
  const [panel, setPanel] = useState(-1)

  useEffect(() => {
    const motion = motionRef.current
    const calm = prefersCalm()
    const last = panelCount - 1
    const pointer = { x: 0, y: 0 }
    let shown = -1
    let touching = false
    let direction = 1
    let lastY = window.scrollY
    let prev = performance.now()
    let frameId = 0

    function handleScroll() {
      if (!motion.auto) {
        if (window.scrollY !== lastY) direction = window.scrollY > lastY ? 1 : -1
        motion.idle = performance.now()
      }
      lastY = window.scrollY
    }

    // 자동 이동 중에 반대로 굴리면 멈춤
    function handleWheel(event) {
      const { auto } = motion
      if (auto && Math.sign(event.deltaY) !== Math.sign(auto.to - auto.from)) motion.auto = null
    }

    function handleTouchStart() {
      touching = true
      motion.auto = null
    }

    function handleTouchEnd() {
      touching = false
      motion.idle = performance.now()
    }

    function handleMove(event) {
      if (event.pointerType !== 'mouse') return
      pointer.x = event.clientX / window.innerWidth - 0.5
      pointer.y = event.clientY / window.innerHeight - 0.5
    }

    function handleResize() {
      setTrackHeight(trackRef.current, motion)
      motion.auto = null
      window.scrollTo(0, Math.max(shown, 0) * window.innerHeight)
    }

    function frame(now) {
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now

      if (motion.auto) {
        const { from, to, start, ms } = motion.auto
        const x = Math.min(Math.max((now - start) / ms, 0), 1)
        window.scrollTo(0, from + (to - from) * ease(x))
        if (x === 1) motion.auto = null
      } else if (motion.idle && !touching && now - motion.idle > IDLE_DELAY) {
        motion.idle = 0
        const position = window.scrollY / window.innerHeight
        const fraction = position - Math.floor(position)

        if (Math.abs(position - Math.round(position)) > 0.004) {
          // 가던 방향으로 조금이라도 넘어갔으면 다음 화면까지
          const forward = direction > 0 ? fraction > 0.06 : fraction >= 0.94
          const target = forward ? Math.ceil(position) : Math.floor(position)
          startScroll(
            motion,
            Math.min(target, motion.max),
            700 + 1500 * Math.abs(target - position),
          )
        }
      }

      const position = window.scrollY / window.innerHeight
      const before = motion.cur
      motion.cur = calm ? position : before + (position - before) * (1 - Math.exp(-dt * 5))
      motion.vel += ((motion.cur - before) / (dt || 0.016) - motion.vel) * 0.08
      motion.mx += (pointer.x - motion.mx) * 0.04
      motion.my += (pointer.y - motion.my) * 0.04

      const next = Math.min(Math.max(Math.round(motion.cur), 0), last)
      if (next !== shown) {
        shown = next
        setPanel(next)
        onPanelChange(next)
      }

      frameId = requestAnimationFrame(frame)
    }

    const restoration = history.scrollRestoration
    history.scrollRestoration = 'manual'

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true })
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('resize', handleResize)
    frameId = requestAnimationFrame(frame)

    return () => {
      history.scrollRestoration = restoration
      motion.auto = null
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameId)
    }
  }, [panelCount, onPanelChange])

  // 갈 수 있는 마지막 화면을 바꿈
  function setMax(max) {
    motionRef.current.max = max
    setTrackHeight(trackRef.current, motionRef.current)
  }

  function scrollToPanel(target, ms = 2600) {
    startScroll(motionRef.current, target, ms)
  }

  // 애니메이션 없이 바로 이동
  function jumpToPanel(target) {
    motionRef.current.auto = null
    motionRef.current.cur = target
    window.scrollTo(0, target * window.innerHeight)
  }

  return { trackRef, motionRef, panel, setMax, scrollToPanel, jumpToPanel }
}

export default useSurveyScroll
