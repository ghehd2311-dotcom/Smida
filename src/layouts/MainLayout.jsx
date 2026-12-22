import { Link, Outlet } from 'react-router'
import styles from './MainLayout.module.scss'

function MainLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.container}>
          <nav className={styles.nav}>
            <Link to="/">Home</Link>
            <Link to="/list">향 목록</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>Footer</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
