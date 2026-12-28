import { useState } from 'react'
import { Link, NavLink, matchPath, useLocation, useNavigate } from 'react-router'

import useTheme from '@/hooks/useTheme'
import styles from './Header.module.scss'

// 향 계열 안내는 상세 페이지입니다. 상세는 향마다 주소가 달라서(/detail/:scentName)
// 어느 향이든 활성으로 보이게 match를 둡니다. 연결할 기본 향은 임시로 citrus입니다.
const MENU = [
  { label: '향기 찾기', to: '/', end: true },
  { label: '추천 결과', to: '/list' },
  // { label: '향 계열 안내', to: '/detail/citrus', match: '/detail/*' },
]

// 낮/밤 전환: 점 하나와 글자. 글자는 누르면 바뀔 모드
function ThemeButton({ isDark, onClick, className }) {
  return (
    <button
      type="button"
      className={`${styles.theme} ${isDark ? styles.dark : ''} ${className}`}
      aria-label={isDark ? '낮 모드로 바꾸기' : '밤 모드로 바꾸기'}
      onClick={onClick}
    >
      <i className={styles.dot} aria-hidden="true" />
      <span className={styles.words} aria-hidden="true">
        <b>
          밤<span className={styles.mode}> 모드</span>
        </b>
        <b>
          낮<span className={styles.mode}> 모드</span>
        </b>
      </span>
    </button>
  )
}

function Header({ answered = 0, total = 8, progress = 0 }) {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  function closeMenu() {
    setIsOpen(false)
  }

  // 다 답했으면 추천 결과로, 아니면 다음 문항으로
  function handleCountClick() {
    closeMenu()

    if (answered === total) {
      navigate('/list')
      return
    }

    navigate('/', { state: { toSurvey: true }, replace: pathname === '/' })
  }

  return (
    <header className={`${styles.header} ${isOpen ? styles.open : ''}`}>
      <div className={styles.container}>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? '닫기' : '메뉴'}
        </button>

        <div className={styles.left}>
          <Link to="/" className={styles.logo} aria-label="SMIDA 처음으로" onClick={closeMenu}>
            SMIDA
          </Link>
          <ThemeButton isDark={isDark} onClick={toggleTheme} className={styles.desktopOnly} />
        </div>

        <div className={styles.right}>
          <nav id="main-menu" className={styles.nav} aria-label="주요 메뉴">
            {MENU.map(({ label, to, end, match }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) => {
                  const active = isActive || (match && matchPath(match, pathname))
                  return `${styles.navItem} ${active ? styles.active : ''}`
                }}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
            <ThemeButton isDark={isDark} onClick={toggleTheme} className={styles.mobileOnly} />
          </nav>

          <button
            type="button"
            className={`${styles.count} ${answered === total ? styles.full : ''}`}
            aria-label={`답변 ${answered} / ${total}`}
            title={answered === total ? '추천 결과 보기' : '다음 질문으로 이동'}
            onClick={handleCountClick}
          >
            <span className={styles.countWord}>답변&nbsp;</span>
            {answered} / {total}
          </button>
        </div>
      </div>
      {pathname === '/' && (
        <div
          className={styles.progress}
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      )}
    </header>
  )
}

export default Header
