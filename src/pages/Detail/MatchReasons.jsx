import { getAnswerRows, getClues } from './answerReasons'
import styles from './Detail.module.scss'

// 단서 개수에 맞춘 제목 (0개면 다른 제목)
const countWord = { 1: '한', 2: '두', 3: '세' }

// 추천 이유: 이 향과 이어진 답(최대 3개) + 선호 강도 + 펼쳐 보는 설문 답변 8개
function MatchReasons({ scent, picks, intensity, isExample }) {
  const rows = getAnswerRows(picks, scent, intensity)
  const clues = getClues(rows, scent)
  const linked = rows.filter((row) => row.link).length
  const asked = rows.filter((row) => row.tag !== '세기').length
  const strength = rows.find((row) => row.tag === '세기')

  return (
    <section className={`${styles.inner} ${styles.reasons}`}>
      <p className={styles.tag}>
        <span>추천 이유</span>
        <span aria-hidden="true">/</span>
        <span>{isExample ? '예시 답변' : '내 답변'}</span>
      </p>
      <h2 className={styles.sectionTitle}>
        {clues.length > 0
          ? `당신이 고른 ${countWord[clues.length]} 가지 단서`
          : '당신의 답변에서 찾은 단서'}
      </h2>

      {isExample && (
        <p className={styles.exampleNote}>
          아직 설문을 마치지 않아 예시 답변으로 보여 드려요. 설문을 마치면 내 답변으로 바뀌어요.
        </p>
      )}

      {clues.length > 0 ? (
        <ul className={styles.clues}>
          {clues.map((clue, index) => (
            <li key={clue.id} style={{ '--line': scent.colors.stages[index] }}>
              <h3>{clue.name}</h3>
              <p>{clue.why}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.noClue}>
          이번 답변에서는 {scent.nameKo} 향과 바로 이어진 답이 없었어요. 아래 설문 답변에서 어떤
          향에 더 가까웠는지 살펴보세요.
        </p>
      )}

      <details className={styles.answers}>
        <summary>
          {strength && (
            <span className={styles.strength}>
              선호 강도<span aria-hidden="true">·</span>
              <b>{strength.name}</b>
            </span>
          )}
          <span className={styles.toggle}>
            <span className={styles.whenClosed}>
              설문 답변 {rows.length}개 보기<span aria-hidden="true">+</span>
            </span>
            <span className={styles.whenOpen}>
              설문 답변 접기<span aria-hidden="true">−</span>
            </span>
          </span>
        </summary>
        <p className={styles.answersCount}>
          향과 공간을 묻는 질문 {asked}개 가운데 {linked}개의 답이 이 향과 이어져요.
        </p>
        <ul className={styles.answerList}>
          {rows.map((row) => (
            <li key={row.id}>
              <p>
                <span>질문 {row.no}</span>
                <b>{row.tag}</b>
              </p>
              <h3>{row.name}</h3>
              <p>{row.why}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}

export default MatchReasons
