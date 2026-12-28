import { scentDetails } from '@/constants/scentDetails'
import { surveyQuestions } from '@/constants/surveyQuestions'

// 상세 페이지 "추천 이유" 영역에 보여 줄 문구 만들기
// 점수·일치율 계산은 하지 않음 (공통 함수 getMatches · getIntensity 를 그대로 씀)

const nameOf = (id) => scentDetails[id]?.nameKo ?? id

// 세 가지 단서: 같은 설명이 반복되지 않도록 문항마다 다른 문구 (main 으로 이어진 답)
const mainReason = {
  q1: (scent) => `기분 좋아지는 냄새가 ${scent.nameKo} 향과 닮았어요.`,
  q2: (scent) => `아침에 고른 음료 향이 ${scent.nameKo} 향으로 이어져요.`,
  q4: (scent) => `방에 두고 싶은 향이 ${scent.nameKo} 향의 첫인상과 같아요.`,
  q5: (scent) => `듣고 싶은 말이 ${scent.nameKo} 향의 분위기와 닮았어요.`,
  q6: (scent) => `고른 색감을 ${scent.space.name}에 담아 봤어요.`,
  q7: (scent) => `좋아하는 소재를 ${scent.space.name}의 가구로 옮겨 봤어요.`,
  q8: (scent) => `바라는 분위기를 ${scent.space.name}에 담아 봤어요.`,
}

// 설문 답변 8개: 문항마다 고른 보기와 이 향의 관계
// tag: 일치(main) · 조금 일치(sub) · 세기(강도 문항) · 다른 결(이어지지 않음)
export function getAnswerRows(picks, scent, intensity) {
  return surveyQuestions.map((q, i) => {
    const option = q.options.find((item) => item.value === picks[i])
    const row = { id: q.id, no: i + 1, name: option?.short ?? '답변 없음' }

    if (!option) return { ...row, tag: '', why: '아직 고르지 않은 문항이에요.' }
    if (q.type === 'intensity') {
      return { ...row, tag: '세기', why: `이 답으로 정한 향의 세기 · ${intensity ?? option.level}` }
    }
    if (option.main === scent.id) {
      return {
        ...row,
        tag: '일치',
        link: 'main',
        why: `${scent.nameKo} 향이 가장 먼저 떠오르는 답이에요.`,
      }
    }
    if (option.sub === scent.id) {
      return {
        ...row,
        tag: '조금 일치',
        link: 'sub',
        why: `${scent.nameKo} 향과도 잘 어울리는 답이에요.`,
      }
    }
    return {
      ...row,
      tag: '다른 결',
      why: option.main
        ? `${nameOf(option.main)} 향에 더 가까운 답이에요.`
        : '아직 이어진 향이 없는 답이에요.',
    }
  })
}

// 세 가지 단서: 이 향과 이어진 답 중 main 먼저, 다음 sub. 최대 3개 (없으면 빈 배열)
export function getClues(rows, scent) {
  const main = rows.filter((row) => row.link === 'main')
  const sub = rows.filter((row) => row.link === 'sub')

  return [...main, ...sub].slice(0, 3).map((row) => {
    if (row.link === 'main' && mainReason[row.id]) return { ...row, why: mainReason[row.id](scent) }
    return { ...row, why: subReason[sub.indexOf(row)]?.(scent) ?? row.why }
  })
}

// sub 로 이어진 답이 여러 개일 때 같은 문장이 반복되지 않도록
const subReason = [
  (scent) => `${scent.nameKo} 향과도 잘 어울리는 답이에요.`,
  (scent) => `${scent.nameKo} 향의 분위기와도 이어지는 답이에요.`,
  (scent) => `${scent.nameKo} 향 곁에 두어도 자연스러운 답이에요.`,
]
