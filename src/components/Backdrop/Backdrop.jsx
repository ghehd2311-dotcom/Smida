import { useEffect, useRef } from 'react'

import styles from './Backdrop.module.scss'

// 가장자리 흐림이 식물 위에 겹치도록, 페이지 내용 뒤(마지막)에 배치합니다
function Backdrop({ motionRef }) {
  const glowRef = useRef(null)

  // 빛 세 덩어리가 시간과 스크롤 위치에 따라 천천히 움직입니다
  useEffect(() => {
    const [a, b, c] = glowRef.current.children
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0

    function move(element, x, y) {
      element.style.transform = `translate3d(${x}vmax, ${y}vmax, 0)`
    }

    function frame(now) {
      const time = calm ? 0 : now / 1000
      const { cur } = motionRef.current

      move(a, Math.sin(time * 0.11) * 6 + cur * 9, cur * 7)
      move(b, Math.cos(time * 0.09) * 7 - cur * 10, -cur * 8)
      move(c, Math.sin(time * 0.07 + 2) * 6 - cur * 5, cur * 10)

      frameId = requestAnimationFrame(frame)
    }

    frameId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(frameId)
  }, [motionRef])

  return (
    <div aria-hidden="true">
      <div className={styles.base}>
        <div ref={glowRef} className={styles.glow}>
          <i />
          <i />
          <i />
        </div>
        <div className={styles.grain} />
      </div>

      <div className={styles.edge}>
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  )
}

export default Backdrop
