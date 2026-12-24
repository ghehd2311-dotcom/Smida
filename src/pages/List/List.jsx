import { Link, useNavigate, useOutletContext } from 'react-router'
import { getMatches, getRanking, loadAnswers } from '@/utils/surveyResult'
import styles from './List.module.scss'
import calla from '@/assets/scents/calla.webp'
import peach from '@/assets/scents/peach.webp'
import lemon from '@/assets/scents/lemon.webp'
import rosemary from '@/assets/scents/rosemary.webp'
import birch from '@/assets/scents/birch.webp'
import cotton from '@/assets/scents/cotton.webp'

// 일단 목업으로 진행 (id 는 Detail 페이지의 scentName 과 동일, match 는 설문 전에 보여줄 예시 값)
const scents = [
  {
    id: 'floral',
    image: calla,
    match: 84,
    family: '플로럴',
    english: 'Floral',
    title: '은은한 꽃 향기',
    description: '막 피어난 꽃잎처럼 부드럽고 사랑스러운 향',
    notes: ['장미', '재스민', '은방울꽃'],
  },
  {
    id: 'fruity',
    image: peach,
    match: 91,
    family: '프루티',
    english: 'Fruity',
    title: '달콤한 과실 향',
    description: '잘 익은 복숭아를 한입 베어 문 듯 달콤하고 촉촉한 향',
    notes: ['복숭아', '블랙커런트', '배'],
  },
  {
    id: 'citrus',
    image: lemon,
    match: 98,
    family: '시트러스',
    english: 'Citrus',
    title: '톡 쏘는 레몬 향',
    description: '레몬 껍질을 막 깠을 때처럼 상큼하고 톡 쏘는 향',
    notes: ['레몬', '베르가못', '자몽'],
  },
  {
    id: 'herb',
    image: rosemary,
    match: 76,
    family: '허브',
    english: 'Herb',
    title: '싱그러운 풀 내음',
    description: '정원에서 막 딴 허브처럼 싱그럽고 맑은 향',
    notes: ['라벤더', '로즈마리', '민트'],
  },
  {
    id: 'woody',
    image: birch,
    match: 61,
    family: '우디',
    english: 'Woody',
    title: '비 머금은 숲 내음',
    description: '비 온 뒤 숲속 나무처럼 차분하고 따뜻한 향',
    notes: ['샌달우드', '시더우드', '베티버'],
  },
  {
    id: 'musk',
    image: cotton,
    match: 68,
    family: '머스크',
    english: 'Musk',
    title: '포근한 코튼 향',
    description: '갓 세탁한 이불처럼 깨끗하고 포근한 향',
    notes: ['화이트 머스크', '코튼', '파우더리'],
  },
]

// 설문 답변이 있으면 적합도와 순위를 계산
function getSortedScents(answers) {
  if (!answers) return [...scents].sort((a, b) => b.match - a.match)

  const matches = getMatches(answers)

  return getRanking(answers).map((id) => ({
    ...scents.find((scent) => scent.id === id),
    match: matches[id],
  }))
}

function List() {
  const { resetAnswers } = useOutletContext()
  const navigate = useNavigate()
  const answers = loadAnswers()
  const sortedScents = getSortedScents(answers)

  function handleRetake() {
    resetAnswers()
    navigate('/')
  }

  return (
    <section className={styles.list}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>추천 결과</p>
        <h1 className={styles.heading}>당신에게 스며 있던 향기</h1>
        <p className={styles.note}>적합도 %는 환산 예시</p>
        {answers && (
          <button type="button" className={styles.retake} onClick={handleRetake}>
            다시 설문하기
          </button>
        )}
      </header>

      <ul className={styles.grid}>
        {sortedScents.map((scent) => (
          <li key={scent.id} className={`${styles.card} ${styles[scent.id]}`}>
            <div className={styles.visual}>
              <p className={styles.label}>
                {scent.family} · <span lang="en">{scent.english}</span>
              </p>
              <p className={styles.match}>{scent.match}% 일치</p>
              <div className={styles.object}>
                <img src={scent.image} alt="" />
              </div>
            </div>

            <div className={styles.body}>
              <h2 className={styles.title}>
                <Link to={`/detail/${scent.id}`} className={styles.link}>
                  {scent.title}
                </Link>
              </h2>
              <p className={styles.description}>{scent.description}</p>
              <p className={styles.meta}>
                <span>{scent.notes.join(' · ')}</span>
                <span className={styles.more} aria-hidden="true">
                  자세히 보기
                </span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default List
