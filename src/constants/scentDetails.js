import heroLeft from '@/assets/detail/hero-left.webp'
import heroRight from '@/assets/detail/hero-right.webp'
import heroStool from '@/assets/detail/hero-stool.webp'
import heroNear from '@/assets/detail/hero-near.webp'
import livingRoom from '@/assets/detail/living-room.webp'
import armchair from '@/assets/detail/armchair.webp'
import sideTable from '@/assets/detail/side-table.webp'
import tableLamp from '@/assets/detail/table-lamp.webp'

// 상세 페이지에 보여 줄 향 정보 (key 는 주소의 :scentName 과 같음)
// 내용은 시안(docs/오늘의 향기 테스트 페이지)을 옮긴 것. 시안처럼 지금은 시트러스만 있음
export const scentDetails = {
  citrus: {
    family: '시트러스',
    english: 'Citrus',
    title: '톡 쏘는 레몬 향',
    description: '레몬 껍질을 막 깠을 때처럼 상큼하고 톡 쏘는 향',
    notes: ['레몬', '베르가못', '자몽'],
    // 상세 페이지 첫 화면 배경색: 바탕, 따뜻한 빛, 밝은 빛, 그늘
    colors: ['#e6ddcc', '#f6ebcd', '#fbf5e8', '#d3c9b7'],
    // 향 소개 섹션
    intro: {
      label: '시트러스 · 프레시',
      question: '혹시, 상큼한 향을 맡으면 기분까지 좋아지지 않나요?',
      lines: [
        '손끝에 남은 귤껍질 향처럼 은은하게, 부담스럽지 않게.',
        '가까이 다가갔을 때 살짝 느껴지는 그런 향이 당신과 잘 어울려요.',
      ],
      metrics: [
        { name: '지속력', value: '2~4시간' },
        { name: '확산력', value: '선명함' },
        { name: '계절감', value: '봄 · 여름' },
        { name: '무게감', value: '가벼움' },
      ],
    },
    // 거실 사진 섹션
    living: {
      title: '오늘은 창가에 조금 더 머물러 볼까요?',
      image: livingRoom,
      alt: '햇살이 드는 창가 거실. 노란 체크 쿠션을 올린 크림색 암체어 옆에 오크 테이블과 레몬색 램프가 있다',
      // 사진 위 번호 위치 (사진 왼쪽 위 기준 %)
      spots: [
        { no: '01', name: '크림 부클레 암체어', x: 28.94, y: 67.12 },
        { no: '02', name: '오크 사이드 테이블', x: 68.48, y: 71.97 },
        { no: '03', name: '레몬 옐로 테이블 램프', x: 64.24, y: 31.97 },
      ],
      // 어울리는 색 띠. dark: 바탕이 어두워 흰 글씨를 쓰는 칸
      palette: [
        { name: '크림 화이트', color: '#f4ead2' },
        { name: '버터 옐로', color: '#e9b32c' },
        { name: '내추럴 오크', color: '#b9803f' },
        { name: '올리브', color: '#5f6b34', dark: true },
      ],
    },
    // 향의 구성 섹션 (첫 향 → 중간 향 → 잔향 순서). noteColor: 노란 네모와 왼쪽 띠 색
    noteColor: '#e9b32c',
    notesTitle: '첫 향부터 잔향까지',
    noteSteps: [
      {
        stage: '첫 향',
        time: '처음 15분',
        notes: '레몬 · 베르가못 · 자몽',
        text: '갓 벗긴 레몬 껍질처럼 톡 쏘아요.',
      },
      {
        stage: '중간 향',
        time: '1~2시간',
        notes: '네롤리 · 레몬 잎',
        text: '오렌지꽃과 푸른 잎 향이 살짝 번져요.',
      },
      {
        stage: '잔향',
        time: '2시간 이후',
        notes: '화이트 머스크 · 시더우드',
        text: '깨끗한 천과 마른 나무 향이 남아요.',
      },
    ],
    // 이런 순간에 어울려요 / 은은하게 즐기는 팁 (한 줄씩)
    moment: '아침에 창을 활짝 열고 하루를 시작할 때요.',
    tip: '소량으로 시작해 보송한 잔향까지 천천히 느껴 보세요.',
    // 가구 추천 섹션 (번호는 거실 사진의 번호와 같음)
    furniture: {
      room: '체크 패브릭 거실',
      title: '이 향기 곁에 두고 싶은 세 가지',
      items: [
        {
          no: '01',
          image: armchair,
          name: '크림 부클레 암체어',
          text: '보송한 원단이 햇볕에 말린 셔츠 같은 머스크 잔향을 떠올리게 해요.',
        },
        {
          no: '02',
          image: sideTable,
          name: '오크 사이드 테이블',
          text: '밝은 나뭇결이 시더우드의 따뜻한 느낌을 더하고 노란 조명과도 잘 어울려요.',
        },
        {
          no: '03',
          image: tableLamp,
          name: '레몬 옐로 테이블 램프',
          text: '반짝이는 도자기는 레몬 껍질을, 리넨 갓을 통과한 빛은 부드러운 꽃향을 닮았어요.',
        },
      ],
    },
    // 대표 화면에 겹쳐 놓는 사진 4장
    hero: {
      left: heroLeft,
      right: heroRight,
      stool: heroStool,
      near: heroNear,
      stoolAlt: '레몬 나무 사이에 떠 있는 노란 체크 스툴',
    },
  },
}
