// 향 6가지 (List·Detail 페이지의 scentName과 같은 키)
export const scentKeys = ['woody', 'musk', 'floral', 'citrus', 'fruity', 'herb']

// 설문 8문항 (question의 \n 위치에서 줄바꿈되어 2줄로 표시)
// - type 'scent' / 'interior': 고른 보기의 main 향은 2점, sub 향은 1점
// - type 'intensity': 점수 없이 level(원하는 향의 강도)만 기록
export const surveyQuestions = [
  {
    id: 'q1',
    type: 'scent',
    question: '맡으면 기분 좋아지는\n냄새는?',
    options: [
      { value: 'a', label: '갓 세탁한 빨래', main: 'musk', sub: 'citrus' },
      { value: 'b', label: '비 온 뒤 풀냄새', main: 'herb', sub: 'woody' },
      { value: 'c', label: '막 받은 꽃다발', main: 'floral', sub: 'fruity' },
      { value: 'd', label: '달콤한 과일 바구니', main: 'fruity', sub: 'floral' },
    ],
  },
  {
    id: 'q2',
    type: 'scent',
    question: '아침에 맡으면 기분이 좋아질 것\n같은 음료의 향은 무엇인가요?',
    options: [
      { value: 'a', label: '갓 내린 커피의 고소한 향', main: 'woody', sub: 'herb' },
      { value: 'b', label: '신선한 과일 스무디의 달콤한 향', main: 'fruity', sub: 'citrus' },
      { value: 'c', label: '갓 우려낸 허브티의 싱그러운 향', main: 'herb', sub: 'citrus' },
      { value: 'd', label: '따뜻한 우유의 부드러운 향', main: 'musk', sub: 'fruity' },
    ],
  },
  {
    id: 'q3',
    type: 'intensity',
    question: '공간에서 향이 어느 정도 느껴지는 것을\n선호하시나요?',
    options: [
      { value: 'a', label: '가까이에서만 살짝 느껴지는 향', level: '약하게' },
      { value: 'b', label: '공간에 자연스럽게 퍼지는 향', level: '보통' },
      { value: 'c', label: '공간에 들어서면 확실하게 느껴지는 향', level: '강하게' },
    ],
  },
  {
    id: 'q4',
    type: 'scent',
    question: '내 방에 디퓨저를 하나 놓는다면\n어떤 향을 선택하시겠어요?',
    options: [
      { value: 'a', label: '갓 깐 귤껍질처럼 상큼한 향', main: 'citrus', sub: 'fruity' },
      { value: 'b', label: '잘 익은 복숭아처럼 달콤한 향', main: 'fruity', sub: 'floral' },
      { value: 'c', label: '봄날의 꽃집처럼 화사한 향', main: 'floral', sub: 'herb' },
      { value: 'd', label: '갓 세탁한 이불처럼 포근한 향', main: 'musk', sub: 'woody' },
      { value: 'e', label: '원목 가구에서 나는 차분한 나무 향', main: 'woody', sub: 'musk' },
      { value: 'f', label: '싱그러운 허브 정원처럼 산뜻한 향', main: 'herb', sub: 'citrus' },
    ],
  },
  {
    id: 'q5',
    type: 'scent',
    question: '향수를 뿌린 날\n듣고 싶은 말은?',
    options: [
      { value: 'a', label: '"분위기 있다"', main: 'floral', sub: 'woody' },
      { value: 'b', label: '"깨끗한 냄새 난다"', main: 'musk', sub: 'citrus' },
      { value: 'c', label: '"꽃향기 난다"', main: 'floral', sub: 'musk' },
      { value: 'd', label: '"달콤하고 귀엽다"', main: 'fruity', sub: 'floral' },
    ],
  },
  {
    id: 'q6',
    type: 'interior',
    question: '내 방을 새롭게 꾸민다면\n어떤 색감으로 꾸미고 싶나요?',
    options: [
      { value: 'a', label: '화이트·아이보리의 깨끗하고 밝은 색감', main: 'citrus', sub: 'musk' },
      { value: 'b', label: '베이지·브라운의 따뜻한 색감', main: 'woody', sub: 'musk' },
      { value: 'c', label: '핑크·라벤더의 부드러운 파스텔 색감', main: 'fruity', sub: 'floral' },
      { value: 'd', label: '그린·블루의 자연스럽고 시원한 색감', main: 'herb', sub: 'citrus' },
      { value: 'e', label: '블랙·그레이의 차분하고 세련된 색감', main: 'woody', sub: 'floral' },
      { value: 'f', label: '오렌지·옐로우의 생기 있는 색감', main: 'citrus', sub: 'fruity' },
    ],
  },
  {
    id: 'q7',
    type: 'interior',
    question: '가구를 고를 때 가장 마음이 가는 소재는\n무엇인가요?',
    options: [
      { value: 'a', label: '나뭇결이 살아 있는 원목', main: 'woody', sub: 'herb' },
      { value: 'b', label: '부드럽고 포근한 패브릭', main: 'musk', sub: 'floral' },
      { value: 'c', label: '고급스럽고 묵직한 가죽', main: 'woody', sub: 'musk' },
      { value: 'd', label: '맑고 투명한 유리', main: 'citrus', sub: 'herb' },
      { value: 'e', label: '매끄럽고 세련된 금속', main: 'citrus', sub: 'woody' },
      { value: 'f', label: '자연스러운 질감의 라탄', main: 'herb', sub: 'fruity' },
    ],
  },
  {
    id: 'q8',
    type: 'interior',
    question: '하루를 마치고 집에 돌아왔을 때\n어떤 분위기의 공간이 나를 맞이했으면 좋겠나요?',
    options: [
      { value: 'a', label: '햇살이 가득한 밝고 활기찬 공간', main: 'fruity', sub: 'herb' },
      { value: 'b', label: '따뜻하고 아늑한 공간', main: 'musk', sub: 'woody' },
      { value: 'c', label: '감성적이고 로맨틱한 공간', main: 'floral', sub: 'fruity' },
      { value: 'd', label: '깨끗하고 보송한 느낌의 공간', main: 'citrus', sub: 'musk' },
      { value: 'e', label: '자연 속에 있는 듯 편안한 공간', main: 'herb', sub: 'woody' },
      { value: 'f', label: '은은한 조명이 있는 고급스러운 공간', main: 'floral', sub: 'woody' },
    ],
  },
]
