import styles from './Backdrop.module.scss'

// 가장자리 흐림이 식물 위에 겹치도록, 페이지 내용 뒤(마지막)에 배치합니다
function Backdrop() {
  return (
    <div aria-hidden="true">
      <div className={styles.base}>
        <div className={styles.glow}>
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
