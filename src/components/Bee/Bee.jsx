import { useEffect, useRef } from 'react'

import { getSceneSize } from '@/utils/sceneSize'
import styles from './Bee.module.scss'

const APPEAR_DELAY = 2.4 // 첫 화면이 자리 잡은 뒤에 등장 (초)
const GUIDE_DELAY = 3000 // 아무것도 하지 않으면 시작 문구로 안내
const GUIDE_STAY = 3400

const clamp = (x, min, max) => Math.min(Math.max(x, min), max)

// 글 영역(제목·보기)을 가로지르면 그 모서리를 돌아가는 길. 그냥 가도 되면 빈 배열
function findDetour(from, to, panel, size, { width, headerHeight }) {
  const boxes = [...(panel?.querySelectorAll('[data-bee-avoid]') ?? [])]
    .map((element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      return range.getBoundingClientRect()
    })
    .filter((box) => box.width)

  if (!boxes.length) return []

  const margin = size * 0.42
  const edge = size * 0.32
  const left = Math.max(Math.min(...boxes.map((box) => box.left)) - margin, edge)
  const right = Math.min(Math.max(...boxes.map((box) => box.right)) + margin, width - edge)
  const top = Math.max(Math.min(...boxes.map((box) => box.top)) - margin, headerHeight + size * 0.5)
  const bottom = Math.max(...boxes.map((box) => box.bottom)) + margin

  function isClear(a, b) {
    for (let i = 1; i < 30; i++) {
      const x = a[0] + ((b[0] - a[0]) * i) / 30
      const y = a[1] + ((b[1] - a[1]) * i) / 30
      if (x > left + 2 && x < right - 2 && y > top + 2 && y < bottom - 2) return false
    }
    return true
  }

  if (isClear(from, to)) return []

  // 모서리 하나 또는 이웃한 두 모서리를 거치는 길 가운데 가장 짧은 것
  const corners = [
    [left, top],
    [right, top],
    [right, bottom],
    [left, bottom],
  ]
  const paths = corners.map((corner) => [corner])
  corners.forEach((corner, i) => {
    const next = corners[(i + 1) % 4]
    paths.push([corner, next], [next, corner])
  })

  const length = (points) =>
    points.reduce(
      (total, point, i) =>
        total + (i ? Math.hypot(point[0] - points[i - 1][0], point[1] - points[i - 1][1]) : 0),
      0,
    )
  const clearPaths = paths.filter((path) => {
    const full = [from, ...path, to]
    return full.every((point, i) => !i || isClear(full[i - 1], point))
  })

  clearPaths.sort((a, b) => length([from, ...a, to]) - length([from, ...b, to]))
  return clearPaths[0] ?? []
}

// 지금 화면의 식물 사이를 오가며 잠깐씩 머무는 꿀벌. 동작 줄이기 설정이면 나타나지 않습니다
function Bee({ motionRef }) {
  const beeRef = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const element = beeRef.current
    const bee = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      direction: 1,
      facing: 1,
      plant: null,
      panel: -1,
      next: 0, // 다른 식물로 옮겨 갈 시각
      path: [],
      replan: false,
      guiding: false,
      side: 0,
      arrived: 0, // 시작 문구 옆에 도착한 시각
    }
    const start = performance.now()
    let prev = start
    let lastInput = start
    let guided = false // 안내는 첫 화면에 올 때마다 한 번
    let view = getSceneSize()
    let frameId = 0

    function handleInput() {
      lastInput = performance.now()
    }

    function handleResize() {
      view = getSceneSize()
    }

    function stopGuiding() {
      bee.guiding = false
      bee.arrived = 0
    }

    // 시작 문구 옆의 머물 자리. 안내 중이 아니면 null
    function getGuideSpot(now, size) {
      const cue = document.querySelector('[data-bee-guide]')
      if (!bee.guiding || !cue) return null

      const box = cue.getBoundingClientRect()
      const x = bee.side < 0 ? box.left - size * 0.62 : box.right + size * 0.62
      const spot = [x, box.top + box.height * 0.4]

      if (!bee.arrived && Math.hypot(spot[0] - bee.x, spot[1] - bee.y) < size * 0.35) {
        bee.arrived = now
      }

      return spot
    }

    function frame(now) {
      frameId = requestAnimationFrame(frame)

      const dt = Math.min((now - prev) / 1000, 0.05)
      const time = (now - start) / 1000
      prev = now
      if (time < APPEAR_DELAY) return

      const { width, height, headerHeight, tall, unit } = view
      const { cur, auto, plants } = motionRef.current
      const size = unit * (tall ? 0.082 : 0.056)
      const panel = Math.round(cur)

      if (panel !== 0) {
        stopGuiding()
        guided = false
        lastInput = now
      }

      const visible = plants.filter((plant) => plant.k === panel && plant.visible)
      if (!visible.length) return

      if (bee.panel < 0) {
        bee.x = -size
        bee.y = height * 0.34
        element.style.visibility = 'visible'
      }
      element.style.width = `${size}px`
      element.style.height = `${size}px`

      if (bee.panel !== panel || time > bee.next) {
        const others = visible.filter((plant) => plant !== bee.plant)
        bee.plant = others[Math.floor(Math.random() * others.length)] ?? visible[0]
        bee.panel = panel
        bee.next = time + 4.5 + Math.random() * 3.5
        bee.replan = true
      }

      const waiting = panel === 0 && !auto && now - lastInput > GUIDE_DELAY
      if (waiting && !guided && !document.querySelector('[data-aiming]')) {
        guided = true
        bee.guiding = true
        bee.arrived = 0
        bee.side = bee.x < width / 2 ? -1 : 1
        bee.replan = true
      }

      let spot = getGuideSpot(now, size)
      if (bee.arrived && now - bee.arrived > GUIDE_STAY) {
        stopGuiding()
        spot = null
        bee.replan = true
        bee.next = time + 5
      }

      // 식물 위쪽, 화면 안쪽에 내려앉음
      const { plant } = bee
      const target = spot ?? [
        clamp(
          plant.cx + (plant.cx < width / 2 ? 1 : -1) * plant.size * 0.1,
          size * 0.6,
          width - size * 0.6,
        ),
        clamp(
          plant.cy - plant.size * (plant.name === 'lemon' ? 0.16 : 0.3),
          headerHeight + size * 0.55,
          height - size * 0.7,
        ),
      ]

      if (bee.replan) {
        bee.replan = false
        const current = document.querySelectorAll('[data-survey-stage] > div')[panel]
        bee.path = findDetour([bee.x, bee.y], target, current, size, view)
      }

      const goal = bee.path[0] ?? target
      if (bee.path.length && Math.hypot(goal[0] - bee.x, goal[1] - bee.y) < unit * 0.035) {
        bee.path.shift()
      }

      const detouring = bee.path.length > 0
      const distance = Math.hypot(goal[0] - bee.x, goal[1] - bee.y)
      const maxSpeed = unit * (detouring ? 0.3 : 0.28) * (spot ? 1.5 : 1)
      const speed = detouring ? maxSpeed : Math.min(maxSpeed, distance * 1.25)
      const follow = 1 - Math.exp(-dt * (detouring ? 5 : 3))

      bee.vx += (((goal[0] - bee.x) / (distance || 1)) * speed - bee.vx) * follow
      bee.vy += (((goal[1] - bee.y) / (distance || 1)) * speed - bee.vy) * follow
      bee.x += bee.vx * dt
      bee.y += bee.vy * dt

      // 느려질수록 제자리에서 맴도는 움직임이 커짐
      const hover = 1 - Math.min(Math.hypot(bee.vx, bee.vy) / (unit * 0.2), 1)
      const x =
        bee.x + Math.sin(time * 1.7) * unit * 0.012 * hover + Math.sin(time * 7.3) * size * 0.05
      const y =
        bee.y + Math.sin(time * 2.3 + 1) * unit * 0.01 * hover + Math.sin(time * 9.1) * size * 0.06

      if (Math.abs(bee.vx) > unit * 0.05) bee.direction = Math.sign(bee.vx)
      bee.facing += (bee.direction - bee.facing) * (1 - Math.exp(-dt * 11))

      const flip = (bee.facing < 0 ? -1 : 1) * Math.max(0.5, Math.abs(bee.facing))
      const lean = clamp(bee.vy / (unit * 0.3), -1, 1) * 16 - 6 * (1 - hover)

      element.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) scaleX(${flip}) rotate(${lean}deg)`
    }

    const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    inputs.forEach((name) => window.addEventListener(name, handleInput, { passive: true }))
    window.addEventListener('resize', handleResize)
    frameId = requestAnimationFrame(frame)

    return () => {
      inputs.forEach((name) => window.removeEventListener(name, handleInput))
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(frameId)
    }
  }, [motionRef])

  return <div ref={beeRef} className={styles.bee} aria-hidden="true" />
}

export default Bee
