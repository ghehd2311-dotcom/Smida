import { useEffect, useRef } from 'react'
import styles from './Detail.module.scss'

// 시안 장면의 가로 크기
const SCENE_WIDTH = { desktop: 1440, mobile: 390 }

// 스크롤할 때 밀려날 방향: 왼쪽 -1, 오른쪽 1, 화면을 가로지르는 가운데 사진은 0
function side({ x, w }, sceneWidth) {
  const offset = x + w / 2 - sceneWidth / 2
  return Math.abs(offset) < sceneWidth * 0.05 ? 0 : Math.sign(offset)
}

// 사진 한 장의 PC · 모바일 위치를 CSS 변수로 넘김 (시안 px 값, 실제 크기는 CSS 에서 화면에 맞춰 계산)
function layerVars({ desktop, mobile, filter, furniture }, index) {
  return {
    // 가운데 대표 가구는 움직이지 않음
    '--ds': furniture ? 0 : side(desktop, SCENE_WIDTH.desktop),
    '--ms': furniture ? 0 : side(mobile, SCENE_WIDTH.mobile),
    '--dx': desktop.x,
    '--dy': desktop.y,
    '--dw': desktop.w,
    '--dh': desktop.h,
    '--dz': desktop.z ?? 0,
    '--mx': mobile.x,
    '--my': mobile.y,
    '--mw': mobile.w,
    '--mh': mobile.h,
    '--mz': mobile.z ?? 0,
    '--mr': `${mobile.rotate ?? 0}deg`,
    // 사진마다 움직이는 박자를 다르게
    '--delay': `${index * -2.7}s`,
    filter,
  }
}

// 첫 화면: 향별 사진을 겹쳐 놓고, 대표 가구 뒤에 큰 영문 이름, 위(모바일은 아래)에 일치율
function DetailHero({ scent, match, isExample }) {
  const { layers, word, alt, background } = scent.hero
  const heroRef = useRef(null)

  // 스크롤한 만큼(0~1)을 --spread 로 넘겨 양옆 사진을 벌림
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const hero = heroRef.current
    let frame = 0

    function update() {
      frame = 0
      const progress = Math.min(Math.max(window.scrollY / (hero.offsetHeight * 0.8), 0), 1)
      hero.style.setProperty('--spread', progress.toFixed(3))
    }

    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      style={background ? { '--hero-image': `url(${background})` } : undefined}
    >
      <div className={styles.scene}>
        {layers.map((layer, index) => (
          <img
            key={layer.image ?? index}
            className={layer.furniture ? styles.piece : styles.layer}
            src={layer.image}
            alt={layer.furniture ? alt : ''}
            style={layerVars(layer, index)}
            fetchPriority={layer.furniture ? 'high' : undefined}
          />
        ))}

        {/* PC: 한 줄 (가구가 글자 앞을 가림) */}
        <p
          className={styles.word}
          lang="en"
          aria-hidden="true"
          style={{ '--gap': word.desktop.gap ?? 0, '--spacing': word.desktop.spacing ?? 0 }}
        >
          {word.desktop.parts.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>

        {/* 모바일: 두 줄로 나눠 가구 위아래에 */}
        {word.mobile.lines.map(([text, x, y]) => (
          <p
            key={text}
            className={styles.wordLine}
            lang="en"
            aria-hidden="true"
            style={{ '--x': x, '--y': y, '--size': word.mobile.size }}
          >
            {text}
          </p>
        ))}
      </div>

      {typeof match === 'number' && (
        <p className={styles.match}>
          {isExample ? '예시 답변과 ' : '내 취향과 '}
          <b>{match}</b> % 일치
        </p>
      )}
    </section>
  )
}

export default DetailHero
