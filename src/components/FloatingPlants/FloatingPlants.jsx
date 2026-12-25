import { useEffect, useRef } from 'react'

import birch2 from '@/assets/images/birch2.webp'
import calla from '@/assets/images/calla.webp'
import calla2 from '@/assets/images/calla2.webp'
import cotton_minify from '@/assets/images/cotton_minify.webp'
import cotton2 from '@/assets/images/cotton2.webp'
import half from '@/assets/images/half.webp'
import lemon from '@/assets/images/lemon.webp'
import peach2 from '@/assets/images/peach2.webp'
import rosemary2 from '@/assets/images/rosemary2.webp'
import birch from '@/assets/images/birch.webp'
import peach from '@/assets/images/peach.webp'
import rosemary from '@/assets/images/rosemary.webp'
import { scenes } from '@/constants/scenes'
import { getSceneSize } from '@/utils/sceneSize'
import styles from './FloatingPlants.module.scss'

const IMAGES = {
  birch,
  birch2,
  calla,
  calla2,
  cotton_minify,
  cotton2,
  half,
  lemon,
  peach,
  peach2,
  rosemary,
  rosemary2,
}

const PLANTS = scenes.flatMap((scene, k) =>
  scene.map((data, i) => ({ k, data, phase: k * 1.7 + i * 2.3, born: 0.25 + i * 0.22 })),
)

const easeOut = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 4)

// 스크롤 위치에 따라 흘러가는 식물. 매 프레임 바뀌므로 state 없이 DOM 에 바로 씁니다
function FloatingPlants({ motionRef }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const images = [...containerRef.current.children]
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    let view = null
    let frameId = 0
    // 꿀벌이 읽는 식물 위치
    const spots = PLANTS.map(({ k, data }) => ({
      k,
      name: data[0],
      visible: false,
      cx: 0,
      cy: 0,
      size: 0,
    }))
    motionRef.current.plants = spots

    function measure() {
      view = getSceneSize()
      const { tall, unit } = view

      PLANTS.forEach(({ data }, i) => {
        images[i].style.width = `${(tall ? data[8] : data[3]) * unit}px`
      })
    }

    function frame(now) {
      const { width, height, headerHeight, tall, unit } = view
      const { cur, vel, mx, my } = motionRef.current
      const time = (now - start) / 1000
      const sway = calm ? 0 : 1

      PLANTS.forEach(({ k, data, phase, born }, i) => {
        const [, x0, yWide, size, tilt, speed, xTall, yTall, sizeTall] = data
        const image = images[i]
        const offset = (k - cur) * speed

        if (Math.abs(offset) > 1.6) {
          image.style.visibility = 'hidden'
          spots[i].visible = false
          return
        }

        // 첫 화면의 식물만 아래에서 올라오며 나타남
        const intro = k || calm ? 1 : easeOut((time - born) / 2.6)
        const depth = speed - 0.8
        const side = (tall ? sizeTall : size) * unit
        const ratioX = tall ? xTall : height < 480 && x0 > 0.3 && x0 < 0.45 ? 0.22 : x0
        const ratioY = tall ? yTall : yWide

        const x =
          ratioX * width -
          side / 2 +
          sway * Math.sin(time * 0.32 + phase) * unit * 0.01 -
          sway * mx * depth * unit * 0.05
        const y =
          (ratioY + offset + (1 - intro) * 0.22) * height +
          headerHeight * (1 - ratioY) * (tall && height < 700 ? 0.35 : 1) -
          side / 2 +
          sway * Math.sin(time * 0.47 + phase * 1.3) * unit * 0.016 -
          sway * my * depth * unit * 0.05
        const rotate =
          tilt +
          sway * Math.sin(time * 0.27 + phase) * 4.5 +
          offset * -16 +
          sway * vel * 3 * (phase % 2 < 1 ? 1 : -1)

        Object.assign(spots[i], { visible: true, cx: x + side / 2, cy: y + side / 2, size: side })

        image.style.visibility = 'visible'
        image.style.opacity = intro
        image.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`
      })

      frameId = requestAnimationFrame(frame)
    }

    measure()
    window.addEventListener('resize', measure)
    frameId = requestAnimationFrame(frame)

    return () => {
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(frameId)
    }
  }, [motionRef])

  return (
    <div ref={containerRef} className={styles.plants} aria-hidden="true">
      {PLANTS.map(({ k, data }, i) => (
        <img key={`${k}-${i}`} className={styles.plant} src={IMAGES[data[0]]} alt="" />
      ))}
    </div>
  )
}

export default FloatingPlants
