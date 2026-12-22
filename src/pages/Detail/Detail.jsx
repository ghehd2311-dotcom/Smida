import { Link, useParams } from 'react-router'
import styles from './Detail.module.scss'

//일단 목업으로 진행
const scentNames = {
  floral: '플로럴',
  fruity: '프루티',
  citrus: '시트러스',
  herb: '허브',
  woody: '우디',
  musk: '머스크',
}

function Detail() {
  const { scentName } = useParams()

  const name = Object.hasOwn(scentNames, scentName) ? scentNames[scentName] : undefined

  if (!name) {
    return (
      <section className={styles.detail}>
        <h1>존재하지 않는 향입니다.</h1>
        <Link to="/list">목록으로 돌아가기</Link>
      </section>
    )
  }

  return (
    <section className={styles.detail}>
      <h1>{name} 상세 페이지</h1>
      <p>선택한 향: {scentName}</p>

      <Link to="/list">목록으로 돌아가기</Link>
    </section>
  )
}

export default Detail
