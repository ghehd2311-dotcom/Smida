import { useEffect, useRef, useState } from 'react'
import styles from './Hero.module.scss'

// 마우스가 첫 화면 아래쪽에 있으면 커서를 원형 화살표로 바꾸고, 어디를 눌러도 시작합니다
function useStartCursor(sectionRef, cueRef, cursorRef, textRef) {
  useEffect(() => {
    const section = sectionRef.current
    const cursor = cursorRef.current
    let pointer = null

    function update() {
      const active =
        pointer !== null &&
        window.scrollY < 40 &&
        section.contains(pointer.target) &&
        pointer.y >
          Math.max(window.innerHeight * 0.64, textRef.current.getBoundingClientRect().bottom + 24)

      section.classList.toggle(styles.aiming, active)
      section.toggleAttribute('data-aiming', active)
      if (active) cursor.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`
    }

    function handleMove(event) {
      if (event.pointerType !== 'mouse') return
      pointer = { x: event.clientX, y: event.clientY, target: event.target }
      update()
    }

    function handleLeave() {
      pointer = null
      update()
    }

    function handleClick(event) {
      if (!section.classList.contains(styles.aiming)) return
      if (cueRef.current.contains(event.target)) return
      cueRef.current.click()
    }

    const root = document.documentElement
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('scroll', update, { passive: true })
    root.addEventListener('mouseleave', handleLeave)
    section.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('scroll', update)
      root.removeEventListener('mouseleave', handleLeave)
      section.removeEventListener('click', handleClick)
    }
  }, [sectionRef, cueRef, cursorRef, textRef])
}

const CUE_TEXT = '스크롤해서 내 향기 찾기'

// 시작 안내 문구를 한 글자씩 타이핑합니다.
// 다 쓰면 3초 쉬고, 뒤에서부터 지운 뒤 다시 씁니다 (계속 반복). 움직임 줄이기 설정이면 멈춘 채 다 보여 줍니다
function useTyping(text) {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [count, setCount] = useState(reduced ? text.length : 0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return

    let delay
    let next
    if (!deleting && count < text.length) {
      delay = count === 0 ? 400 : 100
      next = () => setCount(count + 1)
    } else if (!deleting) {
      delay = 3000
      next = () => setDeleting(true)
    } else if (count > 0) {
      delay = 50
      next = () => setCount(count - 1)
    } else {
      delay = 0
      next = () => setDeleting(false)
    }

    const timer = setTimeout(next, delay)
    return () => clearTimeout(timer)
  }, [reduced, count, deleting, text])

  // 커서는 쓰거나 지우는 동안만 보임 (다 쓰고 쉬는 동안은 숨김)
  const caret = !reduced && (deleting || count < text.length)

  return { count, caret }
}

function Hero({ active, onStart }) {
  const sectionRef = useRef(null)
  const cueRef = useRef(null)
  const cursorRef = useRef(null)
  const textRef = useRef(null)

  useStartCursor(sectionRef, cueRef, cursorRef, textRef)
  const typing = useTyping(CUE_TEXT)

  return (
    <section ref={sectionRef} className={styles.hero} data-active={active}>
      <div className={styles.content}>
        <h1 className={styles.title} data-bee-avoid>
          <span>당신에겐 어떤 향기가</span>
          <span>스며 있나요?</span>
        </h1>
        <p ref={textRef} className={styles.description} data-bee-avoid>
          마음 가는 대로 고르다 보면, 나를 닮은 공간이 떠올라요.
        </p>
      </div>

      <button
        ref={cueRef}
        type="button"
        className={styles.cue}
        onClick={onStart}
        aria-label={CUE_TEXT}
      >
        {/* 아직 안 친 글자도 자리는 차지하게 두어(숨김) 글자 폭이 흔들리지 않게 함 */}
        <span className={styles.sheen} data-bee-guide aria-hidden="true">
          {CUE_TEXT.slice(0, typing.count)}
          {typing.caret && <span className={styles.caret} />}
          <span className={styles.untyped}>{CUE_TEXT.slice(typing.count)}</span>
        </span>
      </button>

      <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
        <i>
          <svg viewBox="0 0 24 24">
            <path d="M12 4.5v15M5.8 13.3l6.2 6.2 6.2-6.2" />
          </svg>
        </i>
      </div>
    </section>
  )
}

export default Hero
