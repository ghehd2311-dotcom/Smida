import { Link, useNavigate, useOutletContext } from 'react-router'
import { scents } from '@/constants/scents'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { getIntensity, getMatches, getRanking } from '@/utils/surveyResult'
import styles from './List.module.scss'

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

  function handleRetake() {
    resetAnswers()
    navigate('/')
  }

  return (
    <section className={styles.list}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>추천 결과</p>
          {intensity && <p className={styles.intensity}>어울리는 향의 세기 · {intensity}</p>}
          <h1 className={styles.heading}>당신에게 스며 있던 향기</h1>
          <ul className={styles.answers}>
            <li className={styles.answersLabel}>{isExample ? '예시 답변' : '내 답변'}</li>
            {chips.map((chip) => (
              <li key={chip.id} className={styles.answer} title={chip.text}>
                {chip.text}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.retake} onClick={handleRetake}>
            다시 설문하기
          </button>
        </div>
      </header>

      <ul className={styles.grid}>
        {sortedScents.map((scent, index) => (
          <li
            key={scent.id}
            className={`${styles.card} ${styles[scent.id] ?? ''}`}
            style={{ '--k': index }}
          >
            <div className={styles.visual}>
              <p className={styles.label}>
                {scent.family}
                <span className={styles.separator}> · </span>
                <span className={styles.english} lang="en">
                  {scent.english}
                </span>
              </p>
              <p className={styles.match}>{matches[scent.id]}% 일치</p>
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
              <p className={styles.description}>
                {scent.description.map((line) => (
                  <span key={line}>{line} </span>
                ))}
              </p>
              <p className={styles.meta}>
                <span className={styles.notes}>{scent.notes.join(' · ')}</span>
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
