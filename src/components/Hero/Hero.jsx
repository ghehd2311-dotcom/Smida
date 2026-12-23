import callaImage from '@/assets/images/calla.webp'
import cottonImage from '@/assets/images/cotton.webp'
import lemonImage from '@/assets/images/lemon.webp'
import styles from './Hero.module.scss'

const PLANTS = [
  { name: 'calla', src: callaImage },
  { name: 'cotton', src: cottonImage },
  { name: 'lemon', src: lemonImage },
]

// 히어로 바로 아래 섹션(설문)으로 내려갑니다. 아래 섹션이 아직 없으면 한 화면만큼 내려갑니다.
function scrollToNext(event) {
  const next = event.currentTarget.closest('section').nextElementSibling
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

  if (next) {
    next.scrollIntoView({ behavior })
  } else {
    window.scrollBy({ top: window.innerHeight, behavior })
  }
}

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.plants} aria-hidden="true">
        {PLANTS.map(({ name, src }) => (
          <img key={name} className={`${styles.plant} ${styles[name]}`} src={src} alt="" />
        ))}
      </div>

      <div className={styles.edge} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>
          <span>당신에겐 어떤 향기가</span>
          <span>스며 있나요?</span>
        </h1>
        <p className={styles.description}>마음 가는 대로 고르다 보면, 나를 닮은 공간이 떠올라요.</p>
      </div>

      <button type="button" className={styles.cue} onClick={scrollToNext}>
        스크롤해서 시작하기
      </button>
    </section>
  )
}

export default Hero
