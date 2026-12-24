import { useState } from 'react'
import { useNavigate } from 'react-router'
import Backdrop from '@/components/Backdrop/Backdrop'
import Hero from '@/components/Hero/Hero'
import SurveyQuestion from '@/components/SurveyQuestion/SurveyQuestion'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { saveAnswers } from '@/utils/surveyResult'
import { container, survey, progress } from './Home.module.scss'

function Home() {
  const [answers, setAnswers] = useState([])
  const navigate = useNavigate()

  const step = answers.length
  const currentQuestion = surveyQuestions[step]

  function handleSelect(value) {
    const nextAnswers = [...answers, value]

    // 마지막 문항까지 답하면 저장하고 추천 결과로 이동
    if (nextAnswers.length === surveyQuestions.length) {
      saveAnswers(nextAnswers)
      navigate('/list')
      return
    }

    setAnswers(nextAnswers)
  }

  function handleUndo() {
    setAnswers(answers.slice(0, -1))
  }

  return (
    <div className={container}>
      <Hero />
      <section className={survey}>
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
      </section>
      <Backdrop />
    </div>
  )
}
export default Home
