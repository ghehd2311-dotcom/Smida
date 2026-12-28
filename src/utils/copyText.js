// 글자를 클립보드에 복사하고 성공 여부를 돌려줌.
// Clipboard API 를 쓸 수 없는 환경(일부 인앱 브라우저, http 접속)은 예전 방식으로 다시 시도
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return copyWithTextarea(text)
  }
}

function copyWithTextarea(text) {
  const previous = document.activeElement
  const textarea = document.createElement('textarea')
  textarea.value = text
  // 화면에 보이지 않게 두고, 모바일 키보드가 뜨지 않게 읽기 전용으로
  textarea.readOnly = true
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.append(textarea)
  textarea.select()
  textarea.setSelectionRange(0, text.length)

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    textarea.remove()
    previous?.focus({ preventScroll: true })
  }
}
