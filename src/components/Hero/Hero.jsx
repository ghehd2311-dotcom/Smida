import { useEffect, useRef } from 'react'
import useTyping from '@/hooks/useTyping'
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
