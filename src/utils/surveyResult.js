import { scentKeys, surveyQuestions } from '@/constants/surveyQuestions'

// answers: 1번부터 순서대로 고른 보기의 value 배열 (예: ['b', 'a', 'b', 'e', 'a', 'b', 'a', 'b'])

// 각 문항에서 고른 보기 객체 찾기
function getPickedOptions(answers) {
  return surveyQuestions.map((q, i) => q.options.find((option) => option.value === answers[i]))
}

// 향별 점수 더하기 (강도 문항은 건너뜀)
export function getScores(answers) {
  const picked = getPickedOptions(answers)
  const scores = Object.fromEntries(scentKeys.map((key) => [key, 0]))

  surveyQuestions.forEach((q, i) => {
    const option = picked[i]
    if (q.type === 'intensity' || !option) return
    scores[option.main] += 2
    scores[option.sub] += 1
  })

  return scores
}

// 결과 향 하나 고르기 (동점이면 마지막 질문부터 거꾸로 보며 2점 받은 향)
export function getScent(answers) {
  const picked = getPickedOptions(answers)
  const scores = getScores(answers)
  const top = Math.max(...Object.values(scores))
  const tied = scentKeys.filter((key) => scores[key] === top)

  if (tied.length === 1) return tied[0]

  for (let i = surveyQuestions.length - 1; i >= 0; i--) {
    if (surveyQuestions[i].type === 'intensity' || !picked[i]) continue
    if (tied.includes(picked[i].main)) return picked[i].main
  }

  return null
}

// 원하는 향의 강도 (강도 문항의 level)
export function getIntensity(answers) {
  const index = surveyQuestions.findIndex((q) => q.type === 'intensity')
  if (index === -1) return null

  const option = surveyQuestions[index].options.find((o) => o.value === answers[index])
  return option ? option.level : null
}

// 결과 한 번에 보기: { scent, intensity, scores }
export function getSurveyResult(answers) {
  return {
    scent: getScent(answers),
    intensity: getIntensity(answers),
    scores: getScores(answers),
  }
}
