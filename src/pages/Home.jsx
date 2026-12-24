import { useEffect, useRef } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router'
import Backdrop from '@/components/Backdrop/Backdrop'
import Bee from '@/components/Bee/Bee'
import FloatingPlants from '@/components/FloatingPlants/FloatingPlants'
import Hero from '@/components/Hero/Hero'
import SurveyQuestion from '@/components/SurveyQuestion/SurveyQuestion'
import { surveyQuestions } from '@/constants/surveyQuestions'
import useSurveyScroll from '@/hooks/useSurveyScroll'
import { clearAnswers, saveAnswers } from '@/utils/surveyResult'
import { container, stage, panel as panelStyle, active } from './Home.module.scss'

const TOTAL = surveyQuestions.length
// 첫 화면 + 문항 + 마지막 답을 고른 뒤 넘어가는 빈 화면
const PANEL_COUNT = TOTAL + 2

// 아직 답하지 않은 첫 문항의 화면 번호 (모두 답했으면 마지막 문항)
function getOpenPanel(answers) {
  const index = answers.indexOf(null)
  return index === -1 ? TOTAL : index + 1
}

function Home() {
  const { answers, setAnswers, setPanelProgress } = useOutletContext()
  const navigate = useNavigate()
  const location = useLocation()
  const { trackRef, motionRef, panel, setMax, scrollToPanel, jumpToPanel } = useSurveyScroll(
    PANEL_COUNT,
    setPanelProgress,
  )
  const timers = useRef([])
  const answersRef = useRef(answers)
  const lastKey = useRef(null)

  function clearTimers() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  function later(callback, ms) {
    timers.current.push(setTimeout(callback, ms))
  }

  useEffect(() => clearTimers, [])

  // 처음 들어올 때는 바로, Home 에서 메뉴·답변 숫자를 누르면 흘러가듯 이동
  useEffect(() => {
    if (lastKey.current === location.key) return
    const first = lastKey.current === null
    lastKey.current = location.key

    const open = getOpenPanel(answersRef.current)
    const target = location.state?.step ?? (location.state?.toSurvey ? open : 0)

    if (first) {
      setMax(open)
      jumpToPanel(target)
    } else {
      scrollToPanel(target, 1800)
    }
  })

  function updateAnswers(nextAnswers) {
    answersRef.current = nextAnswers
    setAnswers(nextAnswers)

    // 저장값은 다 답한 상태만 남깁니다
    if (nextAnswers.includes(null)) clearAnswers()
    else saveAnswers(nextAnswers)
  }

  function handleSelect(index, value) {
    if (motionRef.current.auto) return

    const nextAnswers = answersRef.current.with(index, value)
    updateAnswers(nextAnswers)

    const complete = !nextAnswers.includes(null)

    const isLast = index === TOTAL - 1
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

    clearTimers()
    setMax(Math.max(motionRef.current.max, index + 2))

    // 고른 선택지를 검정으로 잠깐 보여준 뒤 다음 화면으로
    later(() => scrollToPanel(index + 2, isLast ? 2200 : 2600), calm ? 0 : 520)

    if (!isLast) return

    later(
      () => {
        if (complete) navigate('/list')
        else scrollToPanel(getOpenPanel(answersRef.current), 1800)
      },
      calm ? 50 : 2300,
    )
  }

  // 이전 문항으로 돌아가며 그 문항의 답을 지움
  function handleUndo(index) {
    if (motionRef.current.auto) return

    const previous = index - 1
    updateAnswers(answersRef.current.with(previous, null))
    clearTimers()

    const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1700
    scrollToPanel(index, ms)

    // 뒤에 답한 문항이 없으면, 이동이 끝난 뒤 스크롤 범위를 줄임
    later(() => {
      const rest = answersRef.current.slice(previous)
      if (rest.every((answer) => answer === null)) setMax(getOpenPanel(answersRef.current))
    }, ms + 150)
  }

  return (
    <div className={container}>
      <div ref={trackRef} aria-hidden="true" />

      <div className={stage} data-survey-stage>
        <div className={`${panelStyle} ${panel === 0 ? active : ''}`} inert={panel !== 0}>
          <Hero active={panel === 0} onStart={() => scrollToPanel(1)} />
        </div>

        {surveyQuestions.map((item, index) => {
          const isActive = panel === index + 1

          return (
            <div
              key={item.id}
              className={`${panelStyle} ${isActive ? active : ''}`}
              inert={!isActive}
            >
              <SurveyQuestion
                active={isActive}
                number={index + 1}
                total={TOTAL}
                question={item.question}
                options={item.options}
                value={answers[index]}
                onSelect={(value) => handleSelect(index, value)}
                onUndo={() => handleUndo(index)}
                canUndo={index > 0}
                hint={index === 0 ? '답을 고르면 다음으로 넘어가요' : null}
              />
            </div>
          )
        })}
      </div>

      <FloatingPlants motionRef={motionRef} />
      <Backdrop motionRef={motionRef} />
      <Bee motionRef={motionRef} />
    </div>
  )
}
export default Home
