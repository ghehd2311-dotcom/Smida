// 사용하는 글자만 담은 부분집합 폰트를 만듭니다. 실행: npm run fonts
// 담는 글자 = src·index.html 의 모든 글자 + KS X 1001 한글 2,350자 + 영문·숫자·기본 문장부호
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

const root = fileURLToPath(new URL('..', import.meta.url))
const sourceDir = join(root, 'fonts') // 원본 (배포되지 않음)
const outputDir = join(root, 'public', 'fonts')

const FONTS = [
  'PretendardVariable',
  'noto-serif-kr-v32-korean-300',
  'noto-serif-kr-v32-korean-regular',
  'noto-serif-kr-v32-korean-600',
]

const TEXT_EXTENSIONS = ['.js', '.jsx', '.scss', '.html']

function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('')
}

// KS X 1001 완성형 한글 2,350자: EUC-KR 의 0xB0A1 ~ 0xC8FE 영역
function commonHangul() {
  const bytes = []
  for (let lead = 0xb0; lead <= 0xc8; lead++) {
    for (let trail = 0xa1; trail <= 0xfe; trail++) bytes.push(lead, trail)
  }
  return new TextDecoder('euc-kr').decode(new Uint8Array(bytes))
}

async function sourceText() {
  const entries = await readdir(join(root, 'src'), { recursive: true, withFileTypes: true })
  const files = entries
    .filter((entry) => entry.isFile() && TEXT_EXTENSIONS.includes(extname(entry.name)))
    .map((entry) => join(entry.parentPath, entry.name))

  files.push(join(root, 'index.html'))

  const contents = await Promise.all(files.map((file) => readFile(file, 'utf8')))
  return contents.join('')
}

const text = [
  await sourceText(),
  commonHangul(),
  range(0x20, 0x7e), // 영문·숫자·기호
  range(0xa0, 0xff), // 라틴 보충 (· × 등)
  range(0x2010, 0x2027), // 대시·따옴표·말줄임표
  range(0x3131, 0x318e), // 한글 자모 (ㄱ, ㅏ 등)
].join('')

await mkdir(outputDir, { recursive: true })

for (const name of FONTS) {
  const original = await readFile(join(sourceDir, `${name}.woff2`))
  const subset = await subsetFont(original, text, { targetFormat: 'woff2' })
  await writeFile(join(outputDir, `${name}-subset.woff2`), subset)

  const kb = (buffer) => `${Math.round(buffer.length / 1024)}KB`
  console.log(`${name}: ${kb(original)} → ${kb(subset)}`)
}
