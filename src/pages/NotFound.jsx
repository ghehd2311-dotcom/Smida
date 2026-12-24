import { Link } from 'react-router'

import peachImage from '@/assets/scents/peach.webp'
import styles from './NotFound.module.scss'

function NotFound() {
  return (
    <section className={styles.notFound}>
      <div className={styles.background} aria-hidden="true" />

      <div className={styles.stage}>
        {/* 벌이 날아온 점선 궤적 */}
        <div className={styles.flight} aria-hidden="true">
          <svg viewBox="780 100 400 160" fill="none">
            <path d="M780 232 C830 150 920 130 950 170 C975 205 920 225 915 185 C910 130 1040 120 1110 190" />
          </svg>
          <span className={styles.bee} />
        </div>
        {/* 가운데 0 자리는 복숭아 이미지가 대신합니다 */}
        <div className={styles.code} role="img" aria-label="404">
          <span>4</span>
          <img className={styles.zero} src={peachImage} alt="" />
          <span>4</span>
        </div>
      </div>

      <h1 className={styles.title}>향기를 따라오다 길을 잃었어요</h1>
      <p className={styles.description}>찾으시는 페이지가 사라졌거나 주소가 바뀌었어요.</p>

      <div className={styles.actions}>
        <Link to="/" className={`${styles.button} ${styles.primary}`}>
          처음으로 돌아가기
        </Link>
      </div>
    </section>
  )
}

export default NotFound
