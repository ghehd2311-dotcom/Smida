import { useState } from 'react'
import { Link, NavLink, matchPath, useLocation } from 'react-router'

import useTheme from '@/hooks/useTheme'
import styles from './Header.module.scss'

// 향 계열 안내는 상세 페이지입니다. 상세는 향마다 주소가 달라서(/detail/:scentName)
// 어느 향이든 활성으로 보이게 match를 둡니다. 연결할 기본 향은 임시로 citrus입니다.
const MENU = [
  { label: '향기 찾기', to: '/', end: true },
  { label: '추천 결과', to: '/list' },
  { label: '향 계열 안내', to: '/detail/citrus', match: '/detail/*' },
]

function Header({ answered = 0, total = 8 }) {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <header className={`${styles.header} ${isOpen ? styles.open : ''}`}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo} aria-label="SMIDA 처음으로" onClick={closeMenu}>
          SMIDA
        </Link>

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
          </nav>

          <span className={`${styles.count} ${answered === total ? styles.full : ''}`}>
            답변 {answered} / {total}
          </span>

          <button
            type="button"
            className={styles.theme}
            aria-pressed={isDark}
            onClick={toggleTheme}
          >
            {isDark ? '라이트' : '다크'}
          </button>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={isOpen}
            aria-controls="main-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? '닫기' : '메뉴'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
