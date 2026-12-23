import { useEffect, useState } from 'react'
import {
  survey,
  question as questionStyle,
  options as optionsStyle,
  optionsVertical,
  option,
  undoButton,
  hint as hintStyle,
} from './SurveyQuestion.module.scss'

// 고른 선택지를 검정으로 보여준 뒤 다음 문항으로 넘어가기까지의 시간
const SELECT_DELAY = 520

function SurveyQuestion({
  question,
  options,
  onSelect,
  onUndo,
  canUndo = true,
  vertical = false,
  hint,
}) {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (selected === null) return
    const timer = setTimeout(() => onSelect(selected), SELECT_DELAY)
    return () => clearTimeout(timer)
  }, [selected, onSelect])

  return (
    <section className={survey}>
      <h2 className={questionStyle}>{question}</h2>

      <ul className={vertical ? `${optionsStyle} ${optionsVertical}` : optionsStyle}>
        {options.map((item) => (
          <li key={item.value}>
            <button
              type="button"
              className={option}
              aria-pressed={selected === item.value}
              onClick={() => {
                if (selected === null) setSelected(item.value)
              }}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {canUndo && (
        <button type="button" className={undoButton} onClick={onUndo}>
          Back to previous question
        </button>
      )}

      {hint && <p className={hintStyle}>{hint}</p>}
    </section>
  )
}

export default SurveyQuestion
