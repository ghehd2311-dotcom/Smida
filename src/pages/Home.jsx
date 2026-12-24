import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router'
import Backdrop from '@/components/Backdrop/Backdrop'
import Hero from '@/components/Hero/Hero'
import SurveyQuestion from '@/components/SurveyQuestion/SurveyQuestion'
import { surveyQuestions } from '@/constants/surveyQuestions'
import { saveAnswers } from '@/utils/surveyResult'
import { container, survey, progress } from './Home.module.scss'

function Home() {
  const { answers, setAnswers } = useOutletContext()
  const navigate = useNavigate()
  const location = useLocation()
  const surveyRef = useRef(null)

  // 아직 답하지 않은 첫 문항. 모두 답했으면 마지막 문항
  const unanswered = answers.indexOf(null)
  const step = unanswered === -1 ? surveyQuestions.length - 1 : unanswered
  const currentQuestion = surveyQuestions[step]

  // 헤더의 답변 숫자를 누르면 설문 위치로 내려갑니다
  useEffect(() => {
    if (!location.state?.toSurvey) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    surveyRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }, [location])

  function handleSelect(value) {
    const nextAnswers = answers.with(step, value)

    // 마지막 문항까지 답하면 저장하고 추천 결과로 이동
    setAnswers(nextAnswers)

    if (!nextAnswers.includes(null)) {
      saveAnswers(nextAnswers)
      navigate('/list')
    }
  }

  function handleUndo() {
    setAnswers(answers.with(step - 1, null))
  }

  return (
    <div className={container}>
      <Hero />
      <section ref={surveyRef} className={survey}>
        <p key={`progress-${currentQuestion.id}`} className={progress}>
          {step + 1} / {surveyQuestions.length}
        </p>
        <SurveyQuestion
          key={currentQuestion.id}
          question={currentQuestion.question}
          options={currentQuestion.options}
          value={answers[step]}
          onSelect={handleSelect}
          onUndo={handleUndo}
          canUndo={step > 0}
          hint={step === 0 ? '답을 고르면 다음으로 넘어가요' : null}
        />
      </section>
      <Backdrop />
    </div>
  )
}
export default Home
