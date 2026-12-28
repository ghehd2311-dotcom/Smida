import styles from './Detail.module.scss'

// 사진 한 장의 PC · 모바일 위치를 CSS 변수로 넘김 (시안 px 값, 실제 크기는 CSS 에서 화면에 맞춰 계산)
function layerVars({ desktop, mobile, filter }, index) {
  return {
    '--dx': desktop.x,
    '--dy': desktop.y,
    '--dw': desktop.w,
    '--dh': desktop.h,
    '--dz': desktop.z ?? 0,
    '--mx': mobile.x,
    '--my': mobile.y,
    '--mw': mobile.w,
    '--mh': mobile.h,
    '--mz': mobile.z ?? 0,
    '--mr': `${mobile.rotate ?? 0}deg`,
    // 사진마다 움직이는 박자를 다르게
    '--delay': `${index * -2.7}s`,
    filter,
  }
}

// 첫 화면: 향별 사진을 겹쳐 놓고, 대표 가구 뒤에 큰 영문 이름, 위(모바일은 아래)에 일치율
function DetailHero({ scent, match, isExample }) {
  const { layers, word, alt, background } = scent.hero

  return (
    <section
      className={styles.hero}
      style={background ? { '--hero-image': `url(${background})` } : undefined}
    >
      <div className={styles.scene}>
        {layers.map((layer, index) => (
          <img
            key={layer.image ?? index}
            className={layer.furniture ? styles.piece : styles.layer}
            src={layer.image}
            alt={layer.furniture ? alt : ''}
            style={layerVars(layer, index)}
            fetchPriority={layer.furniture ? 'high' : undefined}
          />
        ))}

        {/* PC: 한 줄 (가구가 글자 앞을 가림) */}
        <p
          className={styles.word}
          lang="en"
          aria-hidden="true"
          style={{ '--gap': word.desktop.gap ?? 0, '--spacing': word.desktop.spacing ?? 0 }}
        >
          {word.desktop.parts.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>

        {/* 모바일: 두 줄로 나눠 가구 위아래에 */}
        {word.mobile.lines.map(([text, x, y]) => (
          <p
            key={text}
            className={styles.wordLine}
            lang="en"
            aria-hidden="true"
            style={{ '--x': x, '--y': y, '--size': word.mobile.size }}
          >
            {text}
          </p>
        ))}
      </div>

      {typeof match === 'number' && (
        <p className={styles.match}>
          {isExample ? '예시 답변과 ' : '내 취향과 '}
          <b>{match}</b> % 일치
        </p>
      )}
    </section>
  )
}

export default DetailHero
