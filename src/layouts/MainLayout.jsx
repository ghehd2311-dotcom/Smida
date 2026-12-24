import { Outlet } from 'react-router'

import Header from '@/components/Header/Header'
import styles from './MainLayout.module.scss'

function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
