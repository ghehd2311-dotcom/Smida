import { useEffect, useState } from 'react'

// 문구를 한 글자씩 타이핑합니다.
// 다 쓰면 3초 쉬고, 뒤에서부터 지운 뒤 다시 씁니다 (계속 반복). 움직임 줄이기 설정이면 멈춘 채 다 보여 줍니다
function useTyping(text) {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [count, setCount] = useState(reduced ? text.length : 0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduced) return

    let delay
    let next
    if (!deleting && count < text.length) {
      delay = count === 0 ? 400 : 100
      next = () => setCount(count + 1)
    } else if (!deleting) {
      delay = 3000
      next = () => setDeleting(true)
    } else if (count > 0) {
      delay = 50
      next = () => setCount(count - 1)
    } else {
      delay = 0
      next = () => setDeleting(false)
    }

    const timer = setTimeout(next, delay)
    return () => clearTimeout(timer)
  }, [reduced, count, deleting, text])

  // 커서는 쓰거나 지우는 동안만 보임 (다 쓰고 쉬는 동안은 숨김)
  const caret = !reduced && (deleting || count < text.length)

  return { count, caret }
}

export default useTyping
