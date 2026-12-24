import { Link, useParams } from 'react-router'
import { scentDetails } from '@/constants/scentDetails'
import styles from './Detail.module.scss'

function Detail() {
  // 주소 /detail/citrus 에서 'citrus' 를 꺼내 그 향의 정보를 찾음
  const { scentName } = useParams()
  const scent = Object.hasOwn(scentDetails, scentName) ? scentDetails[scentName] : undefined

  if (!scent) {
    return (
      <section className={styles.empty}>
        <h1>존재하지 않는 향입니다.</h1>
        <Link to="/list">목록으로 돌아가기</Link>
      </section>
    )
  }

  // 향마다 다른 배경색을 CSS 변수로 넘김
  const [base, warm, light, shade] = scent.colors
  const colorVars = { '--t0': base, '--t1': warm, '--t2': light, '--t3': shade }

  return (
    <article className={styles.detail} style={colorVars}>
      {/* 대표 화면: 사진 4장 사이, 의자 뒤에 큰 영어 계열 이름. 아래에 제목과 설명 */}
      <section className={styles.hero}>
        <img className={styles.right} src={scent.hero.right} alt="" />
        <img className={styles.left} src={scent.hero.left} alt="" />
        <p className={styles.bigName} lang="en" aria-hidden="true">
          {scent.english}
        </p>
        <img className={styles.stool} src={scent.hero.stool} alt={scent.hero.stoolAlt} />
        <img className={styles.near} src={scent.hero.near} alt="" />
        <div className={styles.say}>
          <h1 className={styles.title}>{scent.title}</h1>
          <p className={styles.description}>{scent.description}</p>
        </div>
      </section>

      {/* 향 소개: 가운데 정렬 머리말·제목·설명, 아래 지표 4칸 */}
      <section className={styles.intro}>
        <p className={styles.introLabel} style={{ color: scent.intro.labelColor }}>
          {scent.intro.label}
        </p>
        <h2 className={styles.introTitle}>
          {scent.intro.title.before}
          <mark style={{ '--mark-color': scent.noteColor }}>{scent.intro.title.highlight}</mark>
          {scent.intro.title.after}
        </h2>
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

      {/* 향의 구성: 톱 · 하트 · 베이스 노트. 뒤로 갈수록 색 막대가 옅어짐 */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>향의 구성</h2>
        <div className={styles.noteSteps} style={{ '--note-color': scent.noteColor }}>
          {scent.noteSteps.map((step) => (
            <div key={step.stage}>
              <i aria-hidden="true" />
              <p className={styles.stage}>{step.stage}</p>
              <h3>{step.notes}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 이런 순간에 어울려요(왼쪽) / 사용 팁(오른쪽) */}
      <section className={`${styles.section} ${styles.moments}`}>
        <div>
          <h3>이런 순간에 어울려요</h3>
          <ul>
            {scent.moments.map((moment) => (
              <li key={moment}>{moment}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>사용 팁</h3>
          <p>{scent.tip}</p>
        </div>
      </section>

      {/* 공간 스타일링: 방 사진 카드 3장 */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.label}>공간 스타일링</p>
          <h2 className={styles.sectionTitle}>{scent.styling.title}</h2>
          <p className={styles.sectionText}>{scent.styling.text}</p>
        </div>
        <ul className={styles.cards}>
          {scent.styling.rooms.map((room) => (
            <li key={room.name}>
              <div className={styles.photo}>
                <img src={room.image} alt={room.name} />
              </div>
              <div className={styles.cardBody}>
                <h3>{room.name}</h3>
                <p>{room.text}</p>
                <div className={styles.swatches} aria-hidden="true">
                  {room.colors.map((color) => (
                    <i key={color} style={{ background: color }} />
                  ))}
                </div>
                <p className={styles.cardNote}>배치 팁. {room.tip}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 가구 추천: 가구 카드 4장 */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className={styles.label}>가구 추천</p>
          <h2 className={styles.sectionTitle}>{scent.furniture.title}</h2>
          <p className={styles.sectionText}>{scent.furniture.text}</p>
        </div>
        <ul className={`${styles.cards} ${styles.furniture}`}>
          {scent.furniture.items.map((item) => (
            <li key={item.name}>
              <div className={`${styles.photo} ${styles.object}`}>
                <img src={item.image} alt={item.name} />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardNote}>{item.type}</p>
                <h3>{item.name}</h3>
                <p className={styles.cardNote}>{item.material}</p>
                <div className={styles.price}>
                  <span>가격 미정</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default Detail
