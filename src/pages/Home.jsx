import { useState } from 'react'
import SurveyQuestion from '@/components/SurveyQuestion/SurveyQuestion'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { container, background, progress } from './Home.module.scss'

import Hero from '@/components/Hero/Hero'



function Home() {
  const [answers, setAnswers] = useState([])

  const step = answers.length
  const currentQuestion = surveyQuestions[step]

  function handleSelect(value) {
    setAnswers([...answers, value])
  }

  function handleUndo() {
    setAnswers(answers.slice(0, -1))
  }

  // 8문항을 모두 답한 상태: answers 로 결과를 계산해 결과 화면(다른 팀원 담당)으로 연결 예정
  // 예) getSurveyResult(answers) - src/utils/surveyResult.js
  if (!currentQuestion) {
    return (
      <div className={container}>
        <div className={background} aria-hidden="true" />
      </div>
    )
  }

  return (
    <div className={container}>
      <div className={background} aria-hidden="true" />
      <p key={`progress-${currentQuestion.id}`} className={progress}>
        {step + 1} / {surveyQuestions.length}
      </p>
      <SurveyQuestion
        key={currentQuestion.id}
        question={currentQuestion.question}
        options={currentQuestion.options}
        onSelect={handleSelect}
        onUndo={handleUndo}
        canUndo={step > 0}
        vertical={currentQuestion.type === 'intensity'}
        hint={step === 0 ? '답을 고르면 다음으로 넘어가요' : null}
      />
      <Hero/>
    </div>
  )
}
export default Home
