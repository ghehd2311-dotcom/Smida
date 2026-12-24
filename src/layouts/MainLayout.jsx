import { useState } from 'react'
import { Outlet } from 'react-router'

import Header from '@/components/Header/Header'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { loadAnswers } from '@/utils/surveyResult'
import styles from './MainLayout.module.scss'

function MainLayout() {
  // 문항 순서대로 고른 value (아직 답하지 않았으면 null). 다른 메뉴에 다녀와도 남도록 여기에 둡니다
  const [answers, setAnswers] = useState(() => loadAnswers() ?? surveyQuestions.map(() => null))
  const answered = answers.filter((answer) => answer !== null).length

  return (
    <div className={styles.layout}>
      <Header answered={answered} total={surveyQuestions.length} />

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet context={{ answers, setAnswers }} />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
