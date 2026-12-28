// 상세 페이지에 보여 줄 향 6종 정보 (key 는 주소의 :scentName 과 같음)
// 내용은 최종 디자인 자료(SMIDA_detail_final_v1)의 smida-scents.json 과 참고 화면을 옮긴 것
//
// - colors.point: 작은 네모·단서 첫 줄 색, colors.stages: 첫 향 → 중간 향 → 잔향 색
// - backdrop: 첫 화면 배경 그라데이션 (radial: 바탕·따뜻한 빛·밝은 빛·그늘 / linear: 위 → 아래 5색 + 아래쪽 빛)
// - hero.layers: 첫 화면에 겹쳐 놓는 사진. desktop(1440×832) · mobile(390×786) 시안 기준 px 좌표
//   (x, y: 왼쪽 위, w, h: 크기, z: 겹침 순서, rotate: 회전 각도, furniture: 가운데 대표 가구)
// - hero.word: 큰 영문 이름. desktop 은 가운데 한 줄(parts 사이 gap), mobile 은 두 줄 위치
// - space.mobileLeft: 모바일에서 공간 사진을 155% 로 키운 뒤 옮기는 양
// - furniture[].spot: 공간 사진 위 번호의 가운데 위치 (사진 왼쪽 위 기준 %)
// - furniture[].scentLink: 연결 향 (null 이거나 visible 이 false 면 화면에 표시하지 않음)

// 향별 폴더의 이미지를 한 번에 불러와 파일 이름으로 찾음
const images = import.meta.glob('../assets/detail/*/*.webp', { eager: true, import: 'default' })
const img = (path) => images[`../assets/detail/${path}`]

export const scentDetails = {
  citrus: {
    id: 'citrus',
    nameKo: '시트러스',
    nameEn: 'CITRUS',
    family: '시트러스 · 프레시',
    title: '톡 쏘는 레몬 향',
    question: '혹시, 상큼한 향을 맡으면 기분까지 좋아지지 않나요?',
    description: [
      '손끝에 남은 귤껍질 향처럼 은은하게, 부담스럽지 않게.',
      '가까이 다가갔을 때 살짝 느껴지는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '2~4시간' },
      { name: '확산력', value: '선명함' },
      { name: '계절감', value: '봄 · 여름' },
      { name: '무게감', value: '가벼움' },
    ],
    colors: {
      point: '#E9B32C',
      stages: ['#E9B32C', '#F1D07C', '#F8E8C0'],
    },
    backdrop: {
      type: 'radial',
      colors: ['#e6ddcc', '#f6ebcd', '#fbf5e8', '#d3c9b7'],
    },
    hero: {
      word: {
        desktop: {
          parts: ['CITRUS'],
          spacing: 12.9,
        },
        mobile: {
          size: 136.6,
          lines: [
            ['CIT', 17.3, 219.2],
            ['RUS', 89.7, 397.5],
          ],
        },
      },
      alt: '레몬 나무 사이에 떠 있는 노란 체크 스툴',
      layers: [
        {
          image: img('citrus/citrus-hero-01.webp'),
          desktop: { x: 617.3, y: -24.5, w: 1042, h: 569 },
          mobile: { x: -213.6, y: -14.8, w: 630.8, h: 345 },
        },
        {
          image: img('citrus/citrus-hero-02.webp'),
          desktop: { x: -264, y: -21.4, w: 821, h: 900 },
          mobile: { x: -425.2, y: -19.7, w: 753, h: 825 },
        },
        {
          image: img('citrus/citrus-hero-03.webp'),
          desktop: { x: 1004.3, y: 431.2, w: 689.5, h: 453, z: 2 },
          mobile: { x: 95.4, y: 654.7, w: 366.8, h: 241, z: 2 },
        },
        {
          image: img('citrus/citrus-hero-furniture.webp'),
          furniture: true,
          desktop: { x: 578.3, y: 254.5, w: 252, h: 356, z: 2 },
          mobile: { x: 128.6, y: 278.9, w: 148.8, h: 210, z: 2 },
        },
      ],
    },
    space: {
      lead: '오늘은 창가에 조금 더 머물러 볼까요?',
      name: '체크 패브릭 거실',
      image: img('citrus/citrus-space.webp'),
      alt: '햇살이 드는 창가 거실. 노란 체크 쿠션을 올린 크림색 암체어 옆에 오크 테이블과 레몬색 램프가 있다',
      mobileLeft: '-27.5%',
      palette: [
        { name: '크림 화이트', color: '#F4EAD2' },
        { name: '버터 옐로', color: '#E9B32C' },
        { name: '내추럴 오크', color: '#B9803F' },
        { name: '올리브', color: '#5F6B34' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '크림 부클레 암체어',
        image: img('citrus/citrus-01-armchair.webp'),
        alt: '노란 체크 쿠션을 올린 둥근 크림색 부클레 암체어',
        scentLink: { stage: '잔향', ingredient: '깨끗한 면', color: '#F8E8C0', visible: false },
        reason: '햇볕에 잘 말린 깨끗한 면처럼, 보송한 부클레가 몸을 부드럽게 감싸줘요.',
        spot: { left: 28.94, top: 67.12 },
      },
      {
        no: '02',
        name: '오크 사이드 테이블',
        image: img('citrus/citrus-02-table.webp'),
        alt: '둥근 상판과 원통 받침으로 된 밝은 오크 원목 사이드 테이블',
        scentLink: { stage: '잔향', ingredient: '향나무', color: '#F8E8C0', visible: false },
        reason: '향나무의 은은한 잔향처럼, 밝은 나뭇결이 공간에 따뜻함을 더해줘요.',
        spot: { left: 68.48, top: 71.97 },
      },
      {
        no: '03',
        name: '레몬 옐로 테이블 램프',
        image: img('citrus/citrus-03-lamp.webp'),
        alt: '둥근 레몬 옐로 도자기 받침에 리넨 갓을 씌운 테이블 램프',
        scentLink: null,
        reason: '반짝이는 도자기는 레몬 껍질을, 리넨 갓을 통과한 빛은 부드러운 꽃향을 닮았어요.',
        spot: { left: 64.24, top: 31.97 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '레몬 · 귤 · 자몽',
        text: '갓 벗긴 레몬 껍질처럼 톡 쏘아요.',
        color: '#E9B32C',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '오렌지꽃 · 레몬 잎',
        text: '오렌지꽃과 푸른 잎 향이 살짝 번져요.',
        color: '#F1D07C',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '깨끗한 면 · 향나무',
        text: '깨끗한 천과 마른 나무 향이 남아요.',
        color: '#F8E8C0',
      },
    ],
    moment: '아침에 창을 활짝 열고 하루를 시작할 때요.',
    tip: '소량으로 시작해 보송한 잔향까지 천천히 느껴 보세요.',
  },
  woody: {
    id: 'woody',
    nameKo: '우디',
    nameEn: 'WOODY',
    family: '우디 · 어시',
    title: '비 머금은 숲 내음',
    question: '혹시, 비 온 뒤 숲길을 걸으면 마음이 놓이지 않나요?',
    description: [
      '젖은 나무껍질처럼 차분하게, 무겁지 않게.',
      '오래 머물수록 따뜻하게 느껴지는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '6~8시간' },
      { name: '확산력', value: '은은함' },
      { name: '계절감', value: '가을 · 겨울' },
      { name: '무게감', value: '묵직함' },
    ],
    colors: {
      point: '#A9805A',
      stages: ['#A9805A', '#CAB099', '#E5D9CD'],
    },
    backdrop: {
      type: 'radial',
      colors: ['#d4cabe', '#e7e0d6', '#f4efe9', '#cbc3b7'],
    },
    hero: {
      word: {
        desktop: {
          parts: ['WOODY'],
          spacing: 3.5,
        },
        mobile: {
          size: 136.6,
          lines: [
            ['WO', 20.3, 219.2],
            ['ODY', 44.2, 397.5],
          ],
        },
      },
      alt: '단추 장식 등받이와 짙은 원목 프레임의 브라운 가죽 암체어',
      layers: [
        {
          image: img('woody/woody-hero-01.webp'),
          desktop: { x: 1454.4, y: 0, w: 394, h: 832 },
          mobile: { x: 393.9, y: 0, w: 372, h: 786 },
        },
        {
          image: img('woody/woody-hero-02.webp'),
          desktop: { x: -389.6, y: 0, w: 394, h: 832 },
          mobile: { x: -358.4, y: 0, w: 372, h: 786 },
        },
        {
          image: img('woody/woody-hero-03.webp'),
          desktop: { x: 1044.9, y: 0, w: 416, h: 832 },
          mobile: { x: 206.4, y: 0, w: 393, h: 786 },
        },
        {
          image: img('woody/woody-hero-04.webp'),
          desktop: { x: 1345.1, y: 0, w: 116, h: 253.3 },
          mobile: { x: 489.9, y: 0, w: 110, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-05.webp'),
          desktop: { x: 1345.1, y: 0, w: 116, h: 253.3 },
          mobile: { x: 489.9, y: 0, w: 110, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-06.webp'),
          desktop: { x: -11.1, y: 0, w: 338, h: 832 },
          mobile: { x: -372.2, y: 0, w: 319, h: 786 },
        },
        {
          image: img('woody/woody-hero-07.webp'),
          desktop: { x: -11.1, y: 0, w: 131, h: 253.3 },
          mobile: { x: -372.2, y: 0, w: 124, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-08.webp'),
          desktop: { x: 257.1, y: 0, w: 300, h: 253.3 },
          mobile: { x: -99.2, y: 0, w: 284, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-09.webp'),
          desktop: { x: 257.1, y: 0, w: 300, h: 253.3 },
          mobile: { x: -99.2, y: 0, w: 284, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-10.webp'),
          desktop: { x: 257.1, y: 0, w: 300, h: 253.3 },
          mobile: { x: -99.2, y: 0, w: 284, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-11.webp'),
          desktop: { x: 257.1, y: 0, w: 300, h: 253.3 },
          mobile: { x: -99.2, y: 0, w: 284, h: 239.3 },
        },
        {
          image: img('woody/woody-hero-12.webp'),
          desktop: { x: 1176.2, y: 0, w: 285, h: 832 },
          mobile: { x: 330.4, y: 0, w: 269, h: 786 },
        },
        {
          image: img('woody/woody-hero-13.webp'),
          desktop: { x: -11.1, y: 0, w: 338, h: 832 },
          mobile: { x: -336.7, y: 0, w: 319, h: 786 },
        },
        {
          image: img('woody/woody-hero-furniture.webp'),
          furniture: true,
          filter: 'drop-shadow(rgba(62, 44, 30, 0.32) 0px 34px 26px)',
          desktop: { x: 495.2, y: 228.9, w: 377.6, h: 377.6, z: 2 },
          mobile: { x: 77.6, y: 262.3, w: 234.8, h: 234.8, z: 2 },
        },
      ],
      background: img('woody/woody-hero-background.webp'),
    },
    space: {
      lead: '오늘은 책 한 권과 조용한 저녁을 보내볼까요?',
      name: '노을이 머무는 서재',
      image: img('woody/woody-space.webp'),
      alt: '해 질 무렵 따뜻한 빛이 드는 서재. 책을 펼쳐 둔 코냑 브라운 가죽 암체어 옆에 통원목 사이드 테이블이 있고, 그 위에 흙빛 도자기 램프가 켜져 있다',
      mobileLeft: '-24.2%',
      palette: [
        { name: '샌드 베이지', color: '#DCC5AB' },
        { name: '코냑 브라운', color: '#A56337' },
        { name: '내추럴 월넛', color: '#805433' },
        { name: '어스 브라운', color: '#59402D' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '코냑 브라운 가죽 암체어',
        image: img('woody/woody-01-armchair.webp'),
        alt: '단추 장식 등받이와 짙은 원목 프레임의 브라운 가죽 암체어',
        scentLink: { stage: '중간 향', ingredient: '향나무', color: '#CAB099', visible: true },
        reason:
          '향나무의 깊고 따뜻한 향처럼, 부드러운 가죽과 짙은 나뭇결이 하루의 끝을 편안하게 감싸줘요.',
        spot: { left: 40.2, top: 63.6 },
      },
      {
        no: '02',
        name: '통원목 사이드 테이블',
        image: img('woody/woody-02-table.webp'),
        alt: '나이테와 갈라진 결이 그대로 보이는 원통형 통원목 테이블',
        scentLink: { stage: '첫 향', ingredient: '편백나무', color: '#A9805A', visible: true },
        reason: '편백나무 숲에 들어선 듯한 자연스러움을 그대로 살아 있는 나뭇결에 담았어요.',
        spot: { left: 62.4, top: 70 },
      },
      {
        no: '03',
        name: '흙빛 도자기 램프',
        image: img('woody/woody-03-lamp.webp'),
        alt: '둥근 흙빛 도자기 받침에 베이지 리넨 갓을 씌운 램프',
        scentLink: { stage: '잔향', ingredient: '젖은 흙', color: '#E5D9CD', visible: true },
        reason:
          '비가 그친 뒤 은은하게 남는 흙내음처럼, 차분한 도자기와 따뜻한 빛이 공간을 감싸줘요.',
        spot: { left: 64.85, top: 21.6 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '편백나무',
        text: '숲에 들어선 듯 맑고 시원해요.',
        color: '#A9805A',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '향나무',
        text: '마른 나뭇결의 따뜻한 향이 이어져요.',
        color: '#CAB099',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '젖은 흙',
        text: '비 온 뒤 땅처럼 차분한 향이 남아요.',
        color: '#E5D9CD',
      },
    ],
    moment: '조용히 책을 읽으며 저녁을 보낼 때요.',
    tip: '책장이나 원목 가구 가까이에 두면 잘 어울려요.',
  },
  floral: {
    id: 'floral',
    nameKo: '플로럴',
    nameEn: 'FLORAL',
    family: '플로럴 · 파우더리',
    title: '은은한 꽃 향기',
    question: '혹시, 꽃집 앞에서 걸음이 느려지지 않나요?',
    description: [
      '막 피어난 꽃잎처럼 부드럽게, 지나치게 달지 않게.',
      '스쳐 지나간 자리에 살짝 머무는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '4~6시간' },
      { name: '확산력', value: '부드러움' },
      { name: '계절감', value: '봄 · 가을' },
      { name: '무게감', value: '중간' },
    ],
    colors: {
      point: '#A98CC9',
      stages: ['#A98CC9', '#CAB8DE', '#E5DDEF'],
    },
    backdrop: {
      type: 'linear',
      colors: ['#dccde7', '#e9d9e9', '#f7e5e6', '#ffeddd', '#fff3e8'],
      glow: '#fff3e0',
    },
    hero: {
      word: {
        desktop: {
          parts: ['FLO', 'RAL'],
          spacing: 3.5,
          gap: 137.6,
        },
        mobile: {
          size: 136.6,
          lines: [
            ['FLO', 12.7, 219.2],
            ['RAL', 92.8, 397.5],
          ],
        },
      },
      alt: '꽃잎처럼 세로로 골이 진 등받이와 금빛 다리의 라벤더색 벨벳 암체어',
      layers: [
        {
          image: img('floral/floral-hero-01.webp'),
          desktop: { x: 839.7, y: -41.6, w: 776.8, h: 890 },
          mobile: { x: 28.8, y: -39.3, w: 733.9, h: 841 },
        },
        {
          image: img('floral/floral-hero-02.webp'),
          desktop: { x: -161.6, y: -41.6, w: 702.6, h: 890 },
          mobile: { x: -354.6, y: -39.3, w: 663.7, h: 841 },
        },
        {
          image: img('floral/floral-hero-03.webp'),
          desktop: { x: -200.7, y: 419.8, w: 1869.5, h: 428.4, z: 3 },
          mobile: { x: -671.1, y: 396.5, w: 1766.1, h: 405.3 },
        },
        {
          image: img('floral/floral-hero-furniture.webp'),
          furniture: true,
          filter: 'drop-shadow(rgba(84, 48, 70, 0.32) 0px 34px 26px)',
          desktop: { x: 556.2, y: 266.9, w: 348.1, h: 348.1, z: 2 },
          mobile: { x: 93, y: 259.6, w: 229.2, h: 229.2, z: 2 },
        },
      ],
    },
    space: {
      lead: '오늘은 꽃잎 곁에 잠시 앉아 볼까요?',
      name: '꽃향기가 머무는 휴식 공간',
      image: img('floral/floral-space.webp'),
      alt: '부드러운 햇살이 드는 휴식 공간. 라벤더 벨벳 암체어 옆에 꽃잎 모양 크림색 테이블이 있고, 그 위에 은방울꽃 모양 유리 램프가 켜져 있다. 오른쪽 화장대에는 장미 꽃병이 놓여 있다',
      mobileLeft: '-23.0%',
      palette: [
        { name: '라벤더', color: '#A98AB5' },
        { name: '로즈 핑크', color: '#D9A09A' },
        { name: '바닐라 크림', color: '#F0E0CC' },
        { name: '샴페인 골드', color: '#C6A06A' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '라벤더 벨벳 암체어',
        image: img('floral/floral-01-armchair.webp'),
        alt: '꽃잎처럼 세로로 골이 진 등받이와 금빛 다리의 라벤더색 벨벳 암체어',
        scentLink: {
          stage: '중간 향',
          ingredient: '장미 · 재스민',
          color: '#CAB8DE',
          visible: true,
        },
        reason: '활짝 핀 장미 꽃잎을 겹쳐 놓은 듯, 결이 고운 벨벳이 하루를 부드럽게 감싸줘요.',
        spot: { left: 40.9, top: 71.3 },
      },
      {
        no: '02',
        name: '꽃잎형 크림 사이드 테이블',
        image: img('floral/floral-02-table.webp'),
        alt: '꽃잎 모양 상판과 세로 홈이 있는 받침의 크림색 테이블',
        scentLink: { stage: '잔향', ingredient: '바닐라', color: '#E5DDEF', visible: true },
        reason: '바닐라처럼 부드럽고 달콤한 여운을 꽃잎 모양의 크림빛 상판에 담았어요.',
        spot: { left: 66.1, top: 72.2 },
      },
      {
        no: '03',
        name: '은방울꽃 유리 램프',
        image: img('floral/floral-03-lamp.webp'),
        alt: '은방울꽃 모양 유리 갓이 금빛 곡선 기둥에 달린 램프',
        scentLink: { stage: '첫 향', ingredient: '은방울꽃', color: '#A98CC9', visible: true },
        reason: '이슬 맺힌 은방울꽃처럼, 맑은 유리 갓 사이로 은은한 빛이 번져요.',
        spot: { left: 69.2, top: 32.7 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '은방울꽃',
        text: '이슬 맺힌 꽃처럼 맑아요.',
        color: '#A98CC9',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '장미 · 재스민',
        text: '활짝 핀 꽃다발 향이 풍성하게 번져요.',
        color: '#CAB8DE',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '바닐라',
        text: '부드럽고 달콤한 향이 남아요.',
        color: '#E5DDEF',
      },
    ],
    moment: '좋아하는 사람을 집에 초대한 날이요.',
    tip: '꽃병 옆이나 화장대에 두고 은은하게 즐겨 보세요.',
  },
  fruity: {
    id: 'fruity',
    nameKo: '프루티',
    nameEn: 'FRUITY',
    family: '프루티 · 스위트',
    title: '달콤한 과실 향',
    question: '혹시, 잘 익은 복숭아 향에 미소 지은 적 있나요?',
    description: [
      '한입 베어 문 과일처럼 촉촉하게, 끈적이지 않게.',
      '웃으며 다가갔을 때 달콤하게 느껴지는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '3~5시간' },
      { name: '확산력', value: '생기 있음' },
      { name: '계절감', value: '여름 · 가을' },
      { name: '무게감', value: '가벼움' },
    ],
    colors: {
      point: '#E58F74',
      stages: ['#E58F74', '#EFBAA9', '#F7DDD5'],
    },
    backdrop: {
      type: 'linear',
      colors: ['#fbdedd', '#fbdedf', '#fce3e1', '#fde8e1', '#fdeee8'],
      glow: '#fdeae3',
    },
    hero: {
      word: {
        desktop: {
          parts: ['FRUITY'],
          spacing: 12,
        },
        mobile: {
          size: 136.6,
          lines: [
            ['FRU', 12.7, 219.2],
            ['ITY', 126.4, 397.5],
          ],
        },
      },
      alt: '둥근 주름 쿠션을 올린 산딸기 핑크색 격자 와이어 체어',
      layers: [
        {
          image: img('fruity/fruity-hero-01.webp'),
          desktop: { x: 994, y: -41.6, w: 616.2, h: 890 },
          mobile: { x: -10.2, y: -379.3, w: 582.2, h: 841 },
        },
        {
          image: img('fruity/fruity-hero-02.webp'),
          desktop: { x: -170.2, y: -41.6, w: 642.3, h: 890 },
          mobile: { x: -653.3, y: -379.3, w: 606.8, h: 841 },
        },
        {
          image: img('fruity/fruity-hero-03.webp'),
          desktop: { x: -214.7, y: 377.6, w: 1869.5, h: 471.5, z: 3 },
          mobile: { x: -182.1, y: 356.7, w: 1766.1, h: 445.2 },
        },
        {
          image: img('fruity/fruity-hero-furniture.webp'),
          furniture: true,
          filter: 'drop-shadow(rgba(96, 40, 44, 0.3) 26px 34px 24px)',
          desktop: { x: 520.2, y: 232.9, w: 399.5, h: 399.5, z: 2 },
          mobile: { x: 80.9, y: 259.8, w: 228.1, h: 228.1, z: 2 },
        },
      ],
    },
    space: {
      lead: '오늘은 좋아하는 사람과 달콤한 오후를 보내볼까요?',
      name: '과즙처럼 생기 넘치는 오후의 거실',
      image: img('fruity/fruity-space.webp'),
      alt: '밝은 오후 햇살이 드는 거실. 연두색 쿠션을 올린 산딸기 핑크 와이어 체어 옆에 무화과빛 트레이 테이블이 있고, 그 위에 복숭아색 주름 갓과 산딸기색 유리 받침의 램프가 켜져 있다. 왼쪽 벽에는 무화과 그림이 걸려 있다',
      mobileLeft: '-24.9%',
      palette: [
        { name: '산딸기 핑크', color: '#E94F65' },
        { name: '무화과 로즈', color: '#AD5864' },
        { name: '피치 크림', color: '#FFD4AE' },
        { name: '연두', color: '#B6BF55' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '산딸기 핑크 와이어 체어',
        image: img('fruity/fruity-01-armchair.webp'),
        alt: '둥근 주름 쿠션을 올린 산딸기 핑크색 격자 와이어 체어',
        scentLink: { stage: '첫 향', ingredient: '배 · 산딸기', color: '#E58F74', visible: true },
        reason:
          '산딸기를 닮은 선명한 핑크와 풋배 같은 연둣빛 쿠션이 공간에 기분 좋은 생기를 더해줘요.',
        spot: { left: 40.4, top: 29.9 },
      },
      {
        no: '02',
        name: '무화과빛 트레이 사이드 테이블',
        image: img('fruity/fruity-02-table.webp'),
        alt: '얇은 원형 트레이 상판과 가느다란 금속 다리의 무화과빛 테이블',
        scentLink: { stage: '중간 향', ingredient: '무화과', color: '#EFBAA9', visible: true },
        reason: '잘 익은 무화과를 닮은 은은한 로즈빛이 공간에 부드러운 깊이를 더해줘요.',
        spot: { left: 59.5, top: 66 },
      },
      {
        no: '03',
        name: '피치 플리츠 테이블 램프',
        image: img('fruity/fruity-03-lamp.webp'),
        alt: '복숭아색 주름 갓과 물방울 모양 산딸기색 유리 받침의 램프',
        scentLink: { stage: '잔향', ingredient: '복숭아', color: '#F7DDD5', visible: true },
        reason: '복숭아빛 갓을 지나온 따뜻한 빛이 달콤한 잔향처럼 공간에 오래 머물러요.',
        spot: { left: 64.25, top: 28.9 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '배 · 산딸기',
        text: '과즙이 터지듯 상큼하고 달콤해요.',
        color: '#E58F74',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '무화과',
        text: '부드럽고 잘 익은 향이 번져요.',
        color: '#EFBAA9',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '복숭아',
        text: '솜털 같은 달콤함이 남아요.',
        color: '#F7DDD5',
      },
    ],
    moment: '친구들과 모여 웃고 떠드는 오후에요.',
    tip: '거실 테이블에 두고 달콤한 첫 향을 나눠 보세요.',
  },
  herb: {
    id: 'herb',
    nameKo: '허브',
    nameEn: 'HERB',
    family: '허브 · 그린',
    title: '싱그러운 풀 내음',
    question: '혹시, 풀 내음을 맡으면 숨이 깊어지지 않나요?',
    description: [
      '창가 화분을 스친 손끝처럼 싱그럽게, 너무 진하지 않게.',
      '한 걸음 물러섰을 때 맑게 느껴지는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '3~5시간' },
      { name: '확산력', value: '또렷함' },
      { name: '계절감', value: '봄 · 여름' },
      { name: '무게감', value: '가벼움' },
    ],
    colors: {
      point: '#7F9A6B',
      stages: ['#7F9A6B', '#B0C0A3', '#D9E1D3'],
    },
    backdrop: {
      type: 'linear',
      colors: ['#e0e9d5', '#e4ecda', '#ebf0e0', '#f1f3e6', '#f5f6ec'],
      glow: '#f7f6e9',
    },
    hero: {
      word: {
        desktop: {
          parts: ['HERB'],
          spacing: 5,
        },
        mobile: {
          size: 152,
          lines: [
            ['HE', 29.4, 218],
            ['RB', 133.5, 385.3],
          ],
        },
      },
      alt: '둥글게 감싸는 등받이와 짙은 초록 쿠션의 라탄 암체어',
      layers: [
        {
          image: img('herb/herb-hero-01.webp'),
          desktop: { x: 953.9, y: -41.6, w: 656.4, h: 890 },
          mobile: { x: 87.1, y: -212.8, w: 409.3, h: 555 },
        },
        {
          image: img('herb/herb-hero-02.webp'),
          desktop: { x: -274.6, y: -24.1, w: 602.2, h: 890 },
          mobile: { x: -438.1, y: -212.8, w: 375.5, h: 555 },
        },
        {
          image: img('herb/herb-hero-03.webp'),
          desktop: { x: -214.7, y: 230, w: 1869.5, h: 618.5, z: 3 },
          mobile: { x: -199, y: 217.3, w: 1766.1, h: 584.9 },
        },
        {
          image: img('herb/herb-hero-furniture.webp'),
          furniture: true,
          filter: 'drop-shadow(rgba(48, 62, 40, 0.3) 0px 34px 26px)',
          desktop: { x: 543.1, y: 268.9, w: 352.4, h: 352.4, z: 2 },
          mobile: { x: 79.8, y: 258.6, w: 230.3, h: 230.3, z: 2 },
        },
      ],
    },
    space: {
      lead: '창문을 열고, 잠시 깊게 숨을 쉬어볼까요?',
      name: '초록빛이 머무는 아침의 창가',
      image: img('herb/herb-space.webp'),
      alt: '아침 햇살이 드는 창가. 짙은 초록 쿠션을 올린 라탄 암체어 옆에 모스 그린 세라믹 테이블이 있고, 그 위에 라탄 갓과 세이지 그린 도자기 받침의 램프가 켜져 있다. 창가와 책상에 허브 화분이 놓여 있다',
      mobileLeft: '-25.1%',
      palette: [
        { name: '세이지 그린', color: '#A6B192' },
        { name: '모스 그린', color: '#747A46' },
        { name: '내추럴 라탄', color: '#C9A67B' },
        { name: '아이보리', color: '#F3E6CF' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '내추럴 라탄 암체어',
        image: img('herb/herb-01-armchair.webp'),
        alt: '둥글게 감싸는 등받이와 짙은 초록 쿠션의 라탄 암체어',
        scentLink: {
          stage: '중간 향',
          ingredient: '로즈마리 · 라벤더',
          color: '#B0C0A3',
          visible: true,
        },
        reason:
          '바람이 솔솔 통하는 라탄과 초록빛 쿠션에서 허브 정원에 앉아 있는 듯한 편안함이 느껴져요.',
        spot: { left: 39.2, top: 56.3 },
      },
      {
        no: '02',
        name: '모스 그린 세라믹 테이블',
        image: img('herb/herb-02-table.webp'),
        alt: '유약의 얼룩이 살아 있는 항아리 모양 모스 그린 세라믹 테이블',
        scentLink: { stage: '잔향', ingredient: '이끼', color: '#D9E1D3', visible: true },
        reason:
          '숲속 바위에 내려앉은 이끼처럼, 깊은 초록빛과 자연스러운 도자기의 결이 차분하게 남아요.',
        spot: { left: 66.9, top: 69.1 },
      },
      {
        no: '03',
        name: '세이지 라탄 테이블 램프',
        image: img('herb/herb-03-lamp.webp'),
        alt: '마름모 무늬로 엮은 라탄 갓과 세이지 그린 도자기 받침의 램프',
        scentLink: { stage: '첫 향', ingredient: '민트', color: '#7F9A6B', visible: true },
        reason:
          '민트 잎을 스치는 산들바람처럼, 라탄 사이로 새어 나오는 빛이 공간을 한결 편안하게 만들어줘요.',
        spot: { left: 66.3, top: 30.7 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '민트',
        text: '갓 딴 잎을 비빈 듯 시원해요.',
        color: '#7F9A6B',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '로즈마리 · 라벤더',
        text: '초록 잎과 보랏빛 꽃 향이 차분하게 이어져요.',
        color: '#B0C0A3',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '이끼',
        text: '그늘진 정원처럼 촉촉한 향이 남아요.',
        color: '#D9E1D3',
      },
    ],
    moment: '책상을 정리하고 새로 집중하고 싶을 때요.',
    tip: '바람이 드는 창가에 두고 맑은 첫 향을 느껴 보세요.',
  },
  musk: {
    id: 'musk',
    nameKo: '머스크',
    nameEn: 'MUSK',
    family: '머스크 · 코튼',
    title: '포근한 코튼 향',
    question: '혹시, 갓 마른 이불에 얼굴을 묻어 본 적 있나요?',
    description: [
      '막 갈아입은 셔츠처럼 깨끗하게, 티 나지 않게.',
      '가까이 앉았을 때 포근하게 느껴지는 그런 향이 당신과 잘 어울려요.',
    ],
    specs: [
      { name: '지속력', value: '6~8시간' },
      { name: '확산력', value: '은은함' },
      { name: '계절감', value: '사계절' },
      { name: '무게감', value: '포근함' },
    ],
    colors: {
      point: '#A9B4BF',
      stages: ['#A9B4BF', '#CAD0D7', '#E5E9EC'],
    },
    backdrop: {
      type: 'linear',
      colors: ['#d3deeb', '#dbe4ee', '#e8ebee', '#f5f1ea', '#f8f4ec'],
      glow: '#fbf5ea',
    },
    hero: {
      word: {
        desktop: {
          parts: ['MU', 'SK'],
          spacing: 6,
          gap: 88.7,
        },
        mobile: {
          size: 152,
          lines: [
            ['MU', 31.7, 218],
            ['SK', 138.5, 385.3],
          ],
        },
      },
      alt: '한쪽 등받이가 높은 크림색 퍼 암체어와 밝은 나무 다리',
      layers: [
        {
          image: img('musk/musk-hero-01.webp'),
          desktop: { x: 1188, y: -28, w: 406, h: 484 },
          mobile: { x: 284.7, y: 534.4, w: 170.5, h: 203 },
        },
        {
          image: img('musk/musk-hero-02.webp'),
          desktop: { x: 249, y: -19, w: 246, h: 206 },
          mobile: { x: -24.3, y: 6.1, w: 152.5, h: 128 },
        },
        {
          image: img('musk/musk-hero-03.webp'),
          desktop: { x: 1023, y: 260.5, w: 830, h: 731 },
          mobile: { x: 184, y: -68.2, w: 332, h: 292, rotate: -77.9 },
        },
        {
          image: img('musk/musk-hero-04.webp'),
          desktop: { x: -158, y: 136.3, w: 464, h: 840 },
          mobile: { x: -92.7, y: 442.9, w: 213.4, h: 386 },
        },
        {
          image: img('musk/musk-hero-05.webp'),
          desktop: { x: 1236, y: 615, w: 388, h: 526 },
          mobile: { x: 283.7, y: 638.9, w: 240.6, h: 326 },
        },
        {
          image: img('musk/musk-hero-furniture.webp'),
          furniture: true,
          filter: 'drop-shadow(rgba(66, 78, 104, 0.28) 0px 30px 26px)',
          desktop: { x: 579.6, y: 282, w: 309, h: 309, z: 2 },
          mobile: { x: 89, y: 273.8, w: 216, h: 216, z: 2 },
        },
      ],
    },
    space: {
      lead: '오늘도 수고했어요. 이제 편안히 쉬어갈까요?',
      name: '하루를 내려놓는 포근한 침실',
      image: img('musk/musk-space.webp'),
      alt: '저녁 무렵의 아늑한 침실. 크림색 퍼 암체어 옆에 흰색 아치 테이블이 있고, 그 위에 주름진 패브릭 갓의 램프가 켜져 있다. 오른쪽에는 블루 그레이 담요를 덮은 침대가 있다',
      mobileLeft: '-26.4%',
      palette: [
        { name: '코튼 화이트', color: '#F4F2ED' },
        { name: '크림', color: '#E9DCCB' },
        { name: '블루 그레이', color: '#A9B4BF' },
        { name: '웜 베이지', color: '#C9B5A2' },
      ],
    },
    furniture: [
      {
        no: '01',
        name: '크림 퍼 암체어',
        image: img('musk/musk-01-armchair.webp'),
        alt: '한쪽 등받이가 높은 크림색 퍼 암체어와 밝은 나무 다리',
        scentLink: { stage: '잔향', ingredient: '갓 말린 이불', color: '#E5E9EC', visible: true },
        reason: '갓 말린 이불 속에 몸을 맡긴 듯, 보송한 촉감이 하루의 긴장을 부드럽게 풀어줘요.',
        spot: { left: 37.3, top: 53.6 },
      },
      {
        no: '02',
        name: '화이트 아치 사이드 테이블',
        image: img('musk/musk-02-table.webp'),
        alt: '모서리가 둥근 아치 모양의 매끄러운 흰색 테이블',
        scentLink: { stage: '첫 향', ingredient: '비누', color: '#A9B4BF', visible: true },
        reason: '새하얀 비누의 깨끗한 첫인상을 매끄러운 표면과 부드러운 곡선으로 표현했어요.',
        spot: { left: 73.4, top: 53.6 },
      },
      {
        no: '03',
        name: '플리츠 패브릭 램프',
        image: img('musk/musk-03-lamp.webp'),
        alt: '세로 주름 패브릭 갓과 둥근 블루 그레이 받침의 램프',
        scentLink: {
          stage: '중간 향',
          ingredient: '베이비파우더',
          color: '#CAD0D7',
          visible: true,
        },
        reason:
          '베이비파우더의 보드라운 향처럼, 주름진 패브릭 사이로 따뜻한 빛이 은은하게 스며들어요.',
        spot: { left: 66.2, top: 30.5 },
      },
    ],
    composition: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '비누',
        text: '방금 씻은 손처럼 깨끗해요.',
        color: '#A9B4BF',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '베이비파우더',
        text: '보송하고 부드러운 향이 번져요.',
        color: '#CAD0D7',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '갓 말린 이불',
        text: '햇볕에 말린 천의 포근함이 남아요.',
        color: '#E5E9EC',
      },
    ],
    moment: '하루를 마치고 침대에 누울 때요.',
    tip: '침구에서 조금 떨어져 가볍게 뿌려 보세요.',
  },
}
