// 식물과 꿀벌의 크기 기준. unit 은 화면 가로·세로를 곱해 제곱근을 구한 길이 (시안과 같은 계산)
export function getSceneSize() {
  const width = window.innerWidth
  const height = window.innerHeight
  const headerHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--header-height'),
  )
  const tall = width / height < 0.85
  let unit = Math.sqrt(width * height)

  if (height < 480) unit *= 0.72
  else if (tall && width < 600 && height < 700) unit *= 0.64

  return { width, height, headerHeight, tall, unit }
}
