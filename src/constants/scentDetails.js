import heroLeft from '@/assets/detail/hero-left.webp'
import heroRight from '@/assets/detail/hero-right.webp'
import heroStool from '@/assets/detail/hero-stool.webp'
import heroNear from '@/assets/detail/hero-near.webp'
import room1 from '@/assets/detail/room1.webp'
import room2 from '@/assets/detail/room2.webp'
import room3 from '@/assets/detail/room3.webp'
import table from '@/assets/detail/table.webp'
import lamp from '@/assets/detail/lamp.webp'
import chair from '@/assets/detail/chair.webp'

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
      labelColor: '#8f7b35',
      // 제목: highlight 부분에 형광펜 밑줄
      title: {
        before: '레몬을 자를 때, ',
        highlight: '기분까지 환해지는 순간',
        after: ' 있죠?',
      },
      lines: [
        '톡 터지는 레몬 향 사이로 하얀 오렌지꽃 향이 살며시 고개를 내밀어요.',
        '마지막엔 햇볕에 말린 셔츠처럼 보송한 향이 가볍게 남아요.',
      ],
      metrics: [
        { name: '지속력', value: '2~4시간' },
        { name: '확산력', value: '선명함' },
        { name: '계절감', value: '봄 · 여름' },
        { name: '무게감', value: '가벼움' },
      ],
    },
    // 향의 구성 섹션 (톱 → 하트 → 베이스 순서). noteColor: 노트 색 막대 색
    noteColor: '#e9b32c',
    noteSteps: [
      {
        stage: '톱 노트 · 첫 15분',
        notes: '레몬 · 베르가못 · 자몽',
        text: '뿌린 직후 톡 쏘듯 밝게 시작해요.',
      },
      {
        stage: '하트 노트 · 1~2시간',
        notes: '네롤리 · 레몬 잎',
        text: '맑은 꽃과 풀 내음이 중심을 잡아요.',
      },
      {
        stage: '베이스 노트 · 2시간 이후',
        notes: '화이트 머스크 · 시더우드',
        text: '깨끗한 천과 마른 나무 향이 옅게 남아요.',
      },
    ],
    // 이런 순간에 어울려요 / 사용 팁 섹션
    moments: [
      '창을 열고 하루를 시작하는 아침',
      '요리를 마친 뒤 주방 공기를 바꿀 때',
      '손님이 오기 전 현관과 거실',
    ],
    tip: '시트러스는 가볍게 날아가는 향이에요. 창가나 주방처럼 공기가 움직이는 곳에 두고, 오후에 한 번 더 뿌리면 첫 향을 다시 느낄 수 있어요. 커튼이나 쿠션에는 조금 떨어져서 뿌려 주세요.',
    // 공간 스타일링 섹션
    styling: {
      title: '톡 쏘는 레몬 향이 스민 공간',
      text: '밝은 나무, 크림색 패브릭, 노란 체크 한 점. 햇빛이 잘 드는 공간일수록 향이 더 맑게 느껴져요.',
      // colors: 방에 쓰인 색 견본
      rooms: [
        {
          image: room1,
          name: '볕 드는 레몬 주방',
          text: '둥근 오크 테이블에 체크 스툴을 맞추고, 레몬을 담은 볼 하나로 색을 더해요.',
          colors: ['#f4ead2', '#e9b32c', '#b9803f', '#5f6b34'],
          tip: '싱크대보다 창가 쪽에 디퓨저를 두면 바람을 타고 은은하게 퍼져요.',
        },
        {
          image: room2,
          name: '체크 패브릭 거실',
          text: '크림색 암체어에 노란 체크를 쿠션과 러그로 반복해 가볍게 묶었어요.',
          colors: ['#efe6d5', '#f0c766', '#c98f4e', '#d9cdb8'],
          tip: '소파 옆 낮은 테이블에 두면 앉았을 때 가장 가까이 느껴져요.',
        },
        {
          image: room3,
          name: '화이트 타일 욕실',
          text: '윤기 있는 흰 타일과 나무 수납장 사이에 유약을 입힌 노란 화병을 놓아요.',
          colors: ['#f3efe4', '#e6bb4f', '#a8713a', '#dcd6c8'],
          tip: '수건 위에 가볍게 한 번 뿌리면 쓸 때마다 향이 살아나요.',
        },
      ],
    },
    // 가구 추천 섹션
    furniture: {
      title: '이 향기 곁에 두고 싶은 것들',
      text: '대표 이미지의 체크 스툴을 중심으로 색과 소재를 맞췄어요.',
      items: [
        {
          image: heroStool,
          type: '의자',
          name: '깅엄 체크 스툴',
          material: '노란 체크 패브릭, 오크 원목',
        },
        {
          image: table,
          type: '테이블',
          name: '라운드 오크 테이블',
          material: '둥근 상판, 선반으로 깎은 다리',
        },
        { image: lamp, type: '조명', name: '레몬 글레이즈 램프', material: '유약 도자기, 리넨 갓' },
        {
          image: chair,
          type: '의자',
          name: '크림 부클레 암체어',
          material: '부클레 패브릭, 오크 다리',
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
