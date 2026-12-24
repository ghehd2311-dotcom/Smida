import {
  survey,
  number as numberStyle,
  question as questionStyle,
  options as optionsStyle,
  option,
  undoButton,
  hint as hintStyle,
} from './SurveyQuestion.module.scss'

function SurveyQuestion({
  active,
  number,
  total,
  question,
  options,
  value,
  onSelect,
  onUndo,
  canUndo = true,
  hint,
}) {
  return (
    <section className={survey} data-active={active}>
      <p className={numberStyle} data-bee-avoid>
        {number} / {total}
      </p>
      <h2 className={questionStyle} data-bee-avoid>
        {question}
      </h2>

      <ul className={optionsStyle} data-count={options.length} data-bee-avoid>
        {options.map((item) => (
          <li key={item.value}>
            <button
              type="button"
              className={option}
              aria-pressed={value === item.value}
              onClick={() => onSelect(item.value)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {canUndo && (
        <button type="button" className={undoButton} onClick={onUndo}>
          이전 답 되돌리기
        </button>
      )}

      {hint && <p className={hintStyle}>{hint}</p>}
    </section>
  )
}

export default SurveyQuestion
