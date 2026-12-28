import calla from '@/assets/images/calla.webp'
import peach from '@/assets/images/peach.webp'
import lemon from '@/assets/images/lemon.webp'
import rosemary from '@/assets/images/rosemary.webp'
import birch from '@/assets/images/birch.webp'
import cotton_minify from '@/assets/images/cotton_minify.webp'

// 일단 목업으로 진행 (id 는 Detail 페이지의 scentName 과 동일)
// english: 카드 사진 속 개체 이름, description: 시안처럼 두 줄로 나눠 보여 줌
export const scents = [
  {
    id: 'floral',
    image: calla,
    family: '플로럴',
    english: 'Lavender Calla Lily',
    title: '은은한 꽃 향기',
    description: ['막 피어난 꽃잎처럼', '부드럽고 사랑스러운 향'],
    notes: ['장미', '재스민', '은방울꽃'],
  },
  {
    id: 'fruity',
    image: peach,
    family: '프루티',
    english: 'Flat Peach',
    title: '달콤한 과실 향',
    description: ['잘 익은 복숭아를 한입 베어 문 듯', '달콤하고 촉촉한 향'],
    notes: ['복숭아', '블랙커런트', '배'],
  },
  {
    id: 'citrus',
    image: lemon,
    family: '시트러스',
    english: 'Lemon',
    title: '톡 쏘는 레몬 향',
    description: ['레몬 껍질을 막 깠을 때처럼', '상큼하고 톡 쏘는 향'],
    notes: ['레몬', '베르가못', '자몽'],
  },
  {
    id: 'herb',
    image: rosemary,
    family: '허브',
    english: 'Rosemary',
    title: '싱그러운 풀 내음',
    description: ['정원에서 막 딴 허브처럼', '싱그럽고 맑은 향'],
    notes: ['라벤더', '로즈마리', '민트'],
  },
  {
    id: 'woody',
    image: birch,
    family: '우디',
    english: 'Birch Bark',
    title: '비 머금은 숲 내음',
    description: ['비 온 뒤 숲속 나무처럼', '차분하고 따뜻한 향'],
    notes: ['샌달우드', '시더우드', '베티버'],
  },
  {
    id: 'musk',
    image: cotton_minify,
    family: '머스크',
    english: 'Cotton',
    title: '포근한 코튼 향',
    description: ['갓 세탁한 이불처럼', '깨끗하고 포근한 향'],
    notes: ['화이트 머스크', '코튼', '파우더리'],
  },
]
