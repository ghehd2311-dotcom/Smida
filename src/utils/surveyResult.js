import { scentKeys, surveyQuestions } from '@/constants/surveyQuestions'

// answers: 1번부터 순서대로 고른 보기의 value 배열 (예: ['b', 'a', 'b', 'e', 'a', 'b', 'a', 'b'])

const STORAGE_KEY = 'surveyAnswers'

// 상세 페이지에 다녀오거나 새로고침해도 결과가 남도록 탭 단위로 저장
export function saveAnswers(answers) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
}

// 저장된 답변 (설문을 끝낸 적이 없으면 null)
export function loadAnswers() {
  return JSON.parse(sessionStorage.getItem(STORAGE_KEY))
}

// 저장된 답변 지우기 (다시 설문하기, 또는 되돌려서 미완성이 된 경우)
export function clearAnswers() {
  sessionStorage.removeItem(STORAGE_KEY)
}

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

// 향별 적합도 % (디자인 시안의 환산식: 0점 40%, 10점 이상 98%)
export function getMatches(answers) {
  const scores = getScores(answers)

  return Object.fromEntries(
    scentKeys.map((key) => [key, Math.round(40 + 58 * Math.min(scores[key] / 10, 1))]),
  )
}

// 향 순위: 결과 향 → 점수 높은 순 → 뒤쪽 질문에서 2점 받은 향 순 (시안과 같은 규칙)
export function getRanking(answers) {
  const picked = getPickedOptions(answers)
  const scores = getScores(answers)
  const scent = getScent(answers)
  const lastMain = (key) => picked.findLastIndex((option) => option?.main === key)

  return [...scentKeys].sort(
    (a, b) => (b === scent) - (a === scent) || scores[b] - scores[a] || lastMain(b) - lastMain(a),
  )
}

// 결과 한 번에 보기: { scent, intensity, scores }
export function getSurveyResult(answers) {
  return {
    scent: getScent(answers),
    intensity: getIntensity(answers),
    scores: getScores(answers),
  }
}
