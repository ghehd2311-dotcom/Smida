import { useLayoutEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'

import Header from '@/components/Header/Header'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { clearAnswers, loadAnswers } from '@/utils/surveyResult'
import styles from './MainLayout.module.scss'

// 아직 아무것도 답하지 않은 상태
const emptyAnswers = () => surveyQuestions.map(() => null)

function MainLayout() {
  // 문항 순서대로 고른 value (아직 답하지 않았으면 null). 다른 메뉴에 다녀와도 남도록 여기에 둡니다
  const [answers, setAnswers] = useState(() => loadAnswers() ?? emptyAnswers())
  const answered = answers.filter((answer) => answer !== null).length
  // 설문에서 보고 있는 화면 번호 (헤더 진행 막대)
  const [panelProgress, setPanelProgress] = useState(0)
  const { pathname } = useLocation()

  // 다시 설문하기: 화면의 답과 저장된 답을 함께 지움
  function resetAnswers() {
    clearAnswers()
    setAnswers(emptyAnswers())
  }

  // 다른 페이지로 옮기면 맨 위부터
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className={styles.layout}>
      <Header
        answered={answered}
        total={surveyQuestions.length}
        progress={panelProgress / (surveyQuestions.length + 1)}
      />

      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet context={{ answers, setAnswers, resetAnswers, setPanelProgress }} />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
