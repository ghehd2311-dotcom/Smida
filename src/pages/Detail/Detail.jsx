import { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { scentDetails } from '@/constants/scentDetails'
import { scents } from '@/constants/scents'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { getIntensity, getMatches } from '@/utils/surveyResult'
import DetailHero from './DetailHero'
import MatchReasons from './MatchReasons'
import styles from './Detail.module.scss'

// 첫 화면 배경색을 CSS 변수로 (radial: 바탕·따뜻한 빛·밝은 빛·그늘 / linear: 위 → 아래 5색 + 아래쪽 빛)
function backdropVars({ type, colors, glow }) {
  const prefix = type === 'linear' ? '--g' : '--t'
  const vars = Object.fromEntries(colors.map((color, i) => [`${prefix}${i}`, color]))
  return glow ? { ...vars, '--glow': glow } : vars
}

function Detail() {
  // 주소 /detail/citrus 에서 'citrus' 를 꺼내 그 향의 정보를 찾음
  const { scentName } = useParams()
  const scent = Object.hasOwn(scentDetails, scentName) ? scentDetails[scentName] : undefined

  // 설문 답변 (추천 결과 페이지와 같은 방식: 아직 답하지 않은 문항은 첫 번째 보기로 채운 예시 답변)
  const { answers } = useOutletContext()
  const isExample = answers.includes(null)
  const picks = surveyQuestions.map((q, i) => answers[i] ?? q.options[0].value)

  // 공유하기 버튼: 주소 복사 결과 ('' | 'done' | 'fail'). 2초 뒤 원래 문구로 돌아감
  const [copyState, setCopyState] = useState('')

  useEffect(() => {
    if (!copyState) return
    const timer = setTimeout(() => setCopyState(''), 2000)
    return () => clearTimeout(timer)
  }, [copyState])

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopyState('done')
    } catch {
      setCopyState('fail')
    }
  }

  const copyLabel = {
    '': '내 답변 공유하기',
    done: '주소를 복사했어요',
    fail: '복사하지 못했어요',
  }[copyState]

  if (!scent) {
    // 목록에는 있지만 상세 내용이 아직 없는 향
    const preparing = scents.find((item) => item.id === scentName)

    if (preparing) {
      return (
        <section className={styles.empty}>
          <img className={styles.emptyImage} src={preparing.image} alt="" />
          <p>
            {preparing.family} · <span lang="en">{preparing.english}</span>
          </p>
          <h1>{preparing.title}</h1>
          <p>{preparing.description.join(' ')}</p>
          <p>{preparing.notes.join(' · ')}</p>
          <p className={styles.preparing}>상세 내용은 준비 중이에요.</p>
          <Link to="/list" className={styles.back}>
            ← 추천 결과로 돌아가기
          </Link>
        </section>
      )
    }

    return (
      <section className={styles.empty}>
        <h1>존재하지 않는 향입니다.</h1>
        <Link to="/list">목록으로 돌아가기</Link>
      </section>
    )
  }

  // 일치율 · 선호 강도는 추천 결과 페이지와 같은 공통 계산 함수 결과
  const match = getMatches(picks)[scent.id]
  const intensity = getIntensity(picks)

  // 향마다 다른 색을 CSS 변수로 넘김
  const colorVars = {
    ...backdropVars(scent.backdrop),
    '--point': scent.colors.point,
  }

  return (
    <article
      className={`${styles.detail} ${scent.backdrop.type === 'linear' ? styles.linear : ''}`}
      style={colorVars}
    >
      <DetailHero scent={scent} match={match} isExample={isExample} />

      {/* 향 소개: 머리말, 페이지 제목(h1), 질문, 설명, 아래 지표 4칸 */}
      <section className={`${styles.inner} ${styles.intro}`}>
        <p className={styles.introLabel}>
          <span lang="en">{scent.nameEn}</span>
          <span aria-hidden="true">/</span>
          <span>{scent.family}</span>
        </p>
        <h1 className={styles.introTitle}>{scent.title}</h1>
        <p className={styles.introQuestion}>{scent.question}</p>
        <p className={styles.introText}>
          {scent.description.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </section>
      <dl className={`${styles.inner} ${styles.metrics}`}>
        {scent.specs.map((spec) => (
          <div key={spec.name}>
            <dt>{spec.name}</dt>
            <dd>{spec.value}</dd>
          </div>
        ))}
      </dl>

      {/* 추천 이유: 실제 설문 답변 기준 */}
      <MatchReasons scent={scent} picks={picks} intensity={intensity} isExample={isExample} />

      {/* 공간: 가운데 문구, 화면 폭 가득 사진(가구 번호), 아래 어울리는 색 4칸 */}
      <section className={styles.space}>
        <h2 className={`${styles.inner} ${styles.spaceLead}`}>{scent.space.lead}</h2>
        <div className={styles.spaceFrame} style={{ '--m-left': scent.space.mobileLeft }}>
          {/* 사진과 번호를 같은 틀에 넣어 화면 폭이 바뀌어도 번호가 가구 위에 머물도록 */}
          <div className={styles.spaceImage}>
            <img src={scent.space.image} alt={scent.space.alt} loading="lazy" />
            {scent.furniture.map((item) => (
              <span
                key={item.no}
                className={styles.spot}
                style={{ left: `${item.spot.left}%`, top: `${item.spot.top}%` }}
                title={item.name}
                aria-hidden="true"
              >
                {item.no}
              </span>
            ))}
          </div>
        </div>
        <ul className={styles.palette} aria-label="어울리는 색">
          {scent.space.palette.map((swatch) => (
            <li key={swatch.name}>
              <span aria-hidden="true" style={{ background: swatch.color }} />
              {swatch.name}
            </li>
          ))}
        </ul>
      </section>

      {/* 가구 추천: 공간 사진 속 가구 3개 (번호는 사진의 번호와 같음) */}
      <section className={`${styles.inner} ${styles.furniture}`}>
        <p className={styles.tag}>
          <span>가구 추천</span>
          <span aria-hidden="true">/</span>
          <span>{scent.space.name}</span>
        </p>
        <h2 className={styles.sectionTitle}>이 향기 곁에 두고 싶은 세 가지</h2>
        <ul className={styles.furnitureList}>
          {scent.furniture.map((item) => (
            <li key={item.no}>
              <div className={styles.furniturePhoto}>
                <img src={item.image} alt={item.alt || item.name} loading="lazy" />
                <span>{item.no}</span>
              </div>
              <h3>{item.name}</h3>
              {/* 연결 향: 데이터가 없거나 숨김(visible: false)이면 표시하지 않음 */}
              {item.scentLink?.visible && (
                <p className={styles.scentLink}>
                  <span aria-hidden="true" style={{ background: item.scentLink.color }} />
                  <span>
                    {item.scentLink.stage} · {item.scentLink.ingredient}
                  </span>
                </p>
              )}
              <p className={styles.furnitureText}>{item.reason}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 향의 구성: 왼쪽 제목, 오른쪽 첫 향 · 중간 향 · 잔향 (단계마다 다른 색 띠) */}
      <section className={`${styles.inner} ${styles.notes}`}>
        <div>
          <p className={styles.tag}>
            <span>향의 구성</span>
          </p>
          <h2 className={styles.sectionTitle}>첫 향부터 잔향까지</h2>
        </div>
        <ul className={styles.noteSteps}>
          {scent.composition.map((step) => (
            <li key={step.stage} style={{ '--line': step.color }}>
              <p className={styles.stage}>
                {step.stage}
                <span aria-hidden="true">/</span>
                {step.time}
              </p>
              <div>
                <h3>{step.notes}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 이런 순간에 어울려요(왼쪽) / 은은하게 즐기는 팁(오른쪽) */}
      <section className={`${styles.inner} ${styles.moments}`}>
        <div>
          <h3>이런 순간에 어울려요</h3>
          <p>{scent.moment}</p>
        </div>
        <div>
          <h3>은은하게 즐기는 팁</h3>
          <p>{scent.tip}</p>
        </div>
      </section>

      {/* 아래 버튼 줄: 추천 결과(/list)로 돌아가기 / 주소 복사 */}
      <div className={`${styles.inner} ${styles.actions}`}>
        <Link to="/list" className={styles.back}>
          ← 추천 결과로 돌아가기
        </Link>
        <button type="button" className={styles.share} onClick={copyAddress} aria-live="polite">
          {copyLabel}
          {!copyState && <span aria-hidden="true">↗</span>}
        </button>
      </div>

      <p className={styles.footnote}>상품은 예시</p>
    </article>
  )
}

export default Detail
