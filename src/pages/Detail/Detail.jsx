import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { scentDetails } from '@/constants/scentDetails'
import { scents } from '@/constants/scents'
import styles from './Detail.module.scss'

function Detail() {
  // 주소 /detail/citrus 에서 'citrus' 를 꺼내 그 향의 정보를 찾음
  const { scentName } = useParams()
  const scent = Object.hasOwn(scentDetails, scentName) ? scentDetails[scentName] : undefined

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

  // 향마다 다른 배경색을 CSS 변수로 넘김
  const [base, warm, light, shade] = scent.colors
  const colorVars = {
    '--t0': base,
    '--t1': warm,
    '--t2': light,
    '--t3': shade,
    '--note-color': scent.noteColor,
  }

  return (
    <article className={styles.detail} style={colorVars}>
      {/* 대표 화면: 사진 4장 사이, 의자 뒤에 큰 영어 계열 이름 */}
      <section className={styles.hero}>
        <img className={styles.right} src={scent.hero.right} alt="" />
        <img className={styles.left} src={scent.hero.left} alt="" />
        <p className={styles.bigName} lang="en" aria-hidden="true">
          {scent.english}
        </p>
        <img className={styles.stool} src={scent.hero.stool} alt={scent.hero.stoolAlt} />
        <img className={styles.near} src={scent.hero.near} alt="" />
      </section>

      {/* 향 소개: 머리말, 페이지 제목(h1), 질문, 설명, 아래 지표 4칸 */}
      <section className={styles.intro}>
        <p className={styles.introLabel}>
          <span lang="en">{scent.english}</span>
          <span aria-hidden="true">/</span>
          <span>{scent.intro.label}</span>
        </p>
        <h1 className={styles.introTitle}>{scent.title}</h1>
        <p className={styles.introQuestion}>{scent.intro.question}</p>
        <p className={styles.introText}>
          {scent.intro.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <dl className={styles.metrics}>
          {scent.intro.metrics.map((metric) => (
            <div key={metric.name}>
              <dt>{metric.name}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 거실 사진: 가운데 제목, 화면 폭 가득 사진(번호 표시), 아래 어울리는 색 띠 */}
      <section className={styles.living}>
        <h2 className={styles.livingTitle}>{scent.living.title}</h2>
        <div className={styles.livingPhoto}>
          <div className={styles.livingFrame}>
            <img src={scent.living.image} alt={scent.living.alt} />
            {scent.living.spots.map((spot) => (
              <span
                key={spot.no}
                className={styles.spot}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                title={spot.name}
              >
                {spot.no}
              </span>
            ))}
          </div>
        </div>
        <ul className={styles.palette} aria-label="어울리는 색">
          {scent.living.palette.map((swatch) => (
            <li
              key={swatch.name}
              className={swatch.dark ? styles.paletteDark : undefined}
              style={{ background: swatch.color }}
            >
              {swatch.name}
            </li>
          ))}
        </ul>
      </section>

      {/* 가구 추천: 거실 사진 속 가구 3개 */}
      <section className={styles.furniture}>
        <p className={styles.tag}>
          <span>가구 추천</span>
          <span aria-hidden="true">/</span>
          <span>{scent.furniture.room}</span>
        </p>
        <h2 className={styles.furnitureTitle}>{scent.furniture.title}</h2>
        <ul className={styles.furnitureList}>
          {scent.furniture.items.map((item) => (
            <li key={item.no}>
              <div className={styles.furniturePhoto}>
                <img src={item.image} alt={item.name} />
                <span>{item.no}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 향의 구성: 왼쪽 제목, 오른쪽 첫 향 · 중간 향 · 잔향. 뒤로 갈수록 왼쪽 띠가 옅어짐 */}
      <section className={styles.notes}>
        <div>
          <p className={styles.tag}>
            <span>향의 구성</span>
          </p>
          <h2 className={styles.notesTitle}>{scent.notesTitle}</h2>
        </div>
        <ul className={styles.noteSteps}>
          {scent.noteSteps.map((step) => (
            <li key={step.stage}>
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
      <section className={styles.moments}>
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
      <div className={styles.actions}>
        <Link to="/list" className={styles.back}>
          ← 추천 결과로 돌아가기
        </Link>
        <button type="button" className={styles.share} onClick={copyAddress} aria-live="polite">
          {copyLabel}
          {/* 링크(사슬) 모양 아이콘: 복사 안내 문구가 떠 있을 때는 숨김 */}
          {!copyState && (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
          )}
        </button>
      </div>

      <p className={styles.footnote}>상품·적합도는 예시</p>
    </article>
  )
}

export default Detail
