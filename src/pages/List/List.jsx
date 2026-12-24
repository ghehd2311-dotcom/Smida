import { Link, useNavigate, useOutletContext } from 'react-router'
import { scentDetails } from '@/constants/scentDetails'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { getIntensity, getMatches, getRanking } from '@/utils/surveyResult'
import styles from './List.module.scss'
import calla from '@/assets/scents/calla.webp'
import peach from '@/assets/scents/peach.webp'
import lemon from '@/assets/scents/lemon.webp'
import rosemary from '@/assets/scents/rosemary.webp'
import birch from '@/assets/scents/birch.webp'
import cotton from '@/assets/scents/cotton.webp'

// 일단 목업으로 진행 (id 는 Detail 페이지의 scentName 과 동일)
// english: 카드 사진 속 개체 이름, description: 시안처럼 두 줄로 나눠 보여 줌
const scents = [
  {
    id: 'floral',
    image: calla,
    family: '플로럴',
    english: 'Lavender Calla Lily',
    title: '은은한 꽃 향기',
    description: ['막 피어난 꽃잎처럼', '부드럽고 사랑스러운 향'],
    notes: ['장미', '재스민', '은방울꽃'],
  },
  {
    id: 'fruity',
    image: peach,
    family: '프루티',
    english: 'Flat Peach',
    title: '달콤한 과실 향',
    description: ['잘 익은 복숭아를 한입 베어 문 듯', '달콤하고 촉촉한 향'],
    notes: ['복숭아', '블랙커런트', '배'],
  },
  {
    id: 'citrus',
    image: lemon,
    family: '시트러스',
    english: 'Lemon',
    title: '톡 쏘는 레몬 향',
    description: ['레몬 껍질을 막 깠을 때처럼', '상큼하고 톡 쏘는 향'],
    notes: ['레몬', '베르가못', '자몽'],
  },
  {
    id: 'herb',
    image: rosemary,
    family: '허브',
    english: 'Rosemary',
    title: '싱그러운 풀 내음',
    description: ['정원에서 막 딴 허브처럼', '싱그럽고 맑은 향'],
    notes: ['라벤더', '로즈마리', '민트'],
  },
  {
    id: 'woody',
    image: birch,
    family: '우디',
    english: 'Birch Bark',
    title: '비 머금은 숲 내음',
    description: ['비 온 뒤 숲속 나무처럼', '차분하고 따뜻한 향'],
    notes: ['샌달우드', '시더우드', '베티버'],
  },
  {
    id: 'musk',
    image: cotton,
    family: '머스크',
    english: 'Cotton',
    title: '포근한 코튼 향',
    description: ['갓 세탁한 이불처럼', '깨끗하고 포근한 향'],
    notes: ['화이트 머스크', '코튼', '파우더리'],
  },
]

function List() {
  const { answers, resetAnswers } = useOutletContext()
  const navigate = useNavigate()

  // 아직 답하지 않은 문항은 첫 번째 보기로 채운 예시 답변으로 보여 줌
  const isExample = answers.includes(null)
  const picks = surveyQuestions.map((q, i) => answers[i] ?? q.options[0].value)
  const chips = surveyQuestions.map((q, i) => ({
    id: q.id,
    text: q.options.find((option) => option.value === picks[i]).short,
  }))
  const intensity = getIntensity(picks)
  const matches = getMatches(picks)
  const sortedScents = getRanking(picks).map((id) => scents.find((scent) => scent.id === id))

  function handleEdit() {
    navigate('/', { state: { step: 1 } })
  }

  function handleRetake() {
    resetAnswers()
    navigate('/')
  }

  return (
    <section className={styles.list}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>추천 결과</p>
          <h1 className={styles.heading}>당신에게 스며 있던 향기</h1>
          <ul className={styles.answers}>
            <li className={styles.answersLabel}>{isExample ? '예시 답변' : '내 답변'}</li>
            {chips.map((chip) => (
              <li key={chip.id} className={styles.answer}>
                {chip.text}
              </li>
            ))}
          </ul>
          {intensity && <p className={styles.intensity}>어울리는 향의 세기 · {intensity}</p>}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.edit} onClick={handleEdit}>
            답변 수정하기
          </button>
          <button type="button" className={styles.retake} onClick={handleRetake}>
            다시 설문하기
          </button>
        </div>
      </header>

      <ul className={styles.grid}>
        {sortedScents.map((scent, index) => {
          // 상세 정보가 있는 향만 상세 페이지로 연결
          const hasDetail = Object.hasOwn(scentDetails, scent.id)

          return (
            <li
              key={scent.id}
              className={`${styles.card} ${styles[scent.id] ?? ''} ${hasDetail ? styles.linked : ''}`}
              style={{ '--k': index }}
            >
              <div className={styles.visual}>
                <p className={styles.label}>
                  {scent.family} · <span lang="en">{scent.english}</span>
                </p>
                <p className={styles.match}>{matches[scent.id]}% 일치</p>
                <div className={styles.object}>
                  <img src={scent.image} alt="" />
                </div>
              </div>

              <div className={styles.body}>
                <h2 className={styles.title}>
                  {hasDetail ? (
                    <Link to={`/detail/${scent.id}`} className={styles.link}>
                      {scent.title}
                    </Link>
                  ) : (
                    scent.title
                  )}
                </h2>
                <p className={styles.description}>
                  {scent.description.map((line) => (
                    <span key={line}>{line} </span>
                  ))}
                </p>
                <p className={styles.meta}>
                  <span>{scent.notes.join(' · ')}</span>
                  {hasDetail && (
                    <span className={styles.more} aria-hidden="true">
                      자세히 보기
                    </span>
                  )}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default List
