import { College, Notice, FAQ, CampusFacility } from './types';

export const COLLEGES: College[] = [
  {
    id: 'humanities',
    name: '인문사회대학',
    icon: 'BookOpen',
    description: '인간과 사회에 대한 깊은 이해를 바탕으로 미래 사회를 이끌어갈 통찰력 있는 글로벌 리더와 실용적 지식인을 양성합니다.',
    details: '인문학적 소양과 사회과학적 연구방법론을 융합하여 인류 문화 및 어문학, 역사, 미디어, 법학, 사회복지 등 다양한 분야에서 실용적이고 창의적인 연구를 지속합니다.',
    fields: [
      '국어국문문예창작학과',
      '영어영문학과',
      '동양어문학부 (중국어/일본어)',
      '미디어콘텐츠학부',
      '법학부 (법학/경찰행정학)',
      '사회복지학과',
      '문헌정보학과'
    ],
    gradlink: '소속 학과 자세히 보기'
  },
  {
    id: 'business',
    name: '비즈니스대학',
    icon: 'TrendingUp',
    description: '급변하는 글로벌 경제 환경에 능동적으로 대처할 수 있는 전문 경영인과 창의적인 비즈니스 전문가를 육성합니다.',
    details: '경영, 회계, 무역, 경제, 광고홍보, 호텔관광 등 고도의 현대 비즈니스 도메인에서 실제 현장 프로젝트 및 빅데이터 도구를 바탕으로 최고의 실무 능력을 완비합니다.',
    fields: [
      '경영학부 (경영학/회계세무학)',
      '경제통상학부 (글로벌무역/수출공학)',
      '미디어광고홍보학과',
      '호텔외식경영학과',
      '항공서비스경영학과'
    ],
    gradlink: '소속 학과 자세히 보기'
  },
  {
    id: 'engineering',
    name: '공과대학',
    icon: 'Cpu',
    description: '첨단 기술 혁신을 주도하고 실무 역량과 창의적 문제 해결 능력을 갖춘 미래 지향적 엔지니어를 배출합니다.',
    details: '인공지능(AI), 미래 모빌리티, 기계공학, 나노화학, 조경건축, 소방안전 등 기초 과학 지식에 컴퓨터 비전 및 자동화 최첨단 인프라를 더해 세상을 바꿀 공학적 혁신을 이룹니다.',
    fields: [
      '컴퓨터공학과',
      '인공지능소프트웨어전공',
      '미래형자동차공학과',
      '에너지광기술융합학부',
      '건축공학과',
      '바이오메디컬공학과',
      '도시계획조경학부'
    ],
    gradlink: '소속 학과 자세히 보기'
  },
  {
    id: 'arts',
    name: '예술대학',
    icon: 'Palette',
    description: '풍부한 감성과 독창적인 상상력을 바탕으로 현대 문화 예술을 선도할 창조적인 예술 인재를 키워냅니다.',
    details: '연극, 영화, 디자인, 만화 애니메이션, 공예, 음악 등 순수 예술의 깊이 위에 미디어 테크놀로지를 연결하여 글로벌 대중문화 및 K-Culture를 주도할 시각적 리더를 지향합니다.',
    fields: [
      '디자인조형학부 (시각디자인/산업디자인)',
      '만화애니메이션전공',
      '연극영화학부 (연기/연출)',
      '디지털미디어음악전공',
      '공예디자인전공'
    ],
    gradlink: '소속 학과 자세히 보기'
  },
  {
    id: 'health',
    name: '보건의료과학대학',
    icon: 'HeartPulse',
    description: '국민 건강 증진에 기여하며 전문 지식과 따뜻한 인성을 겸비한 우수한 보건 의료 전문 인력을 양성합니다.',
    details: '임상병리, 간호, 물리치료, 제약공학, 방사선 등 첨단의학 과학의 이론과 시뮬레이션 센서 실습을 통합하여 생명의 존엄성을 지키는 전문 의료진과 과학 전문가를 양성합니다.',
    fields: [
      '간호학과 (국가고시 합격 100% 도전)',
      '임상병리학과',
      '물리치료학과',
      '작업치료학과',
      '방사선학과',
      '제약바이오메디컬공학과'
    ],
    gradlink: '소속 학과 자세히 보기'
  },
  {
    id: 'aviation',
    name: '항공대학',
    icon: 'Plane',
    description: '미래 항공 산업의 중추적인 역할을 수행할 전문 지식과 실무 능력을 갖춘 글로벌 항공 스페셜리스트를 육성합니다.',
    details: '비행기 조종 전문 훈련원 및 정비 실무 가상현실 훈련 등을 기반으로 메이저 항공사 파일럿, 전문 캐빈크루, 항공안전엔지니어를 세계 최고의 기준에 맞춰 교육합니다.',
    fields: [
      '항공운항학과 (조종사 양성)',
      '항공기계공학과',
      '무인항공기학부 (드론공학/UAM)',
      '항공안전전공'
    ],
    gradlink: '소속 학과 자세히 보기'
  }
];

export const NOTICES: Notice[] = [
  {
    id: 'notice-1',
    title: '2024학년도 1학기 수강신청 일정 및 유의사항 안내',
    date: '2023.12.15',
    category: '공지사항',
    content: '2024학년도 제1학기 수강신청 세부 일정 및 각 캠퍼스 별 수강 지침을 공고합니다. 학점이월제 및 재수강 기준 강화를 반드시 검토하시고, 배정된 주차 시간 내에 수강 신청을 마쳐 주시기 바랍니다. 미이수 시 등록 및 장학 혜택에 제약이 있을 수 있습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBirJP9Q969z1YsUjWrQf7zsmDPZ1swtpbHbTJsgRvi6Wy5DXY-hvRLEH5Y2DLtoRe6uupADm8CL_gWrVIBzkfwqMM5lsdHH5x-1_eUFfKzbmGBXgb2PVse5wPLiWclP-dcIfGXeTbQbAdkzOEKryxls_rkGCZlLFjXburzcCJLKTacHLo_FCPYO6u5kAhX1ZM32KW4SpYELfn1TWLULkUXRM4dg4CUgZgfQXrldzPozCn7fCbPUxzV3ZGHewVctC3EtY3r9Uwoy-Q',
    author: '교무처 학사지원팀',
    views: 3410,
    highlighted: true
  },
  {
    id: 'notice-2',
    title: '제 75회 전기 학위수여식 개최 안내 및 참여 대상자 명단',
    date: '2023.12.10',
    category: '행사',
    content: '학위수여를 진심으로 축하드립니다. 제 75회 전기 졸업식을 대강당 및 가상 가상융합 메타버스홀에서 양방향 라이브로 개최합니다. 학위복 보증금 반납 절차 및 석박사 우수 논문 시상식 타임테이블을 확인하시고 참여대상이신 분들은 사전에 좌석 지정을 해주시기 바랍니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOHQd_hz7EEEnERLmTXf4LNSOkgvIzAoL2YFLZ9SI8ufNlQ-QDBP7JfxKjyWQIkmXGxjfq2pFaUjHCdXbsylWs8dlbOcWQOomJH6BDetxi1FU0ikCVdPXjoPNcwXva4Go5R-f2i1PKiGqzQoeQTb77JJ6Zt0XdR8gEFlDrrtCVj1XwRTZ64r8i9gadziFgkBucYu3qc1Ci4nl5EkSRPmWCidMwKfqVsowcnEps9_m62mWzuXzEAbXz7LX5eBq5MuF6JS8KJZOgWZE',
    author: '대외협력처 총무팀',
    views: 1823
  },
  {
    id: 'notice-3',
    title: '동계 방학 집중근로 프로그램 장학생 선발 결과 발표',
    date: '2023.12.08',
    category: '학사',
    content: '한국장학재단 협력 동계 방학 보조 장학생의 공정한 정밀 서류 심사 완료로 매칭 선발 결과를 개별 SMS 및 아래 첨부 리스트에 업로드합니다. 선정되신 분들은 사전 온라인 동의서 작성 및 안전 소양 강의 이수를 12월 14일까지 마무리하시기 바랍니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlTl6bQdEqyOYTJRWZx7vAdJtDfVQpQI8cwilVU1pXz_hMnV8UKe4wQTcTPdeljwMMLAR_mx-8GmeqLszxHPKFPLbv-GNdMlM2huPKHPnAkEM8_fyvnS-ki26x1IgcLOl7mAhFKKP4ZYUXzLRdxX2olGLzD0GCKma43uRP75ErrapavjyUNWIxVCzXEbKmfpSd0eW2xSpLsurQzxo5SE6kEFuCiwJ9sWS0SpOVqFOW2ks9zwYsovu-UQl1sa7DXZV7HJr1f0PFkzM',
    author: '학생처 장학팀',
    views: 4120
  },
  {
    id: 'notice-4',
    title: '중앙도서관 동계 방학 중 운영시간 변경 안내',
    date: '2023.12.05',
    category: '공지사항',
    content: '동계 에너지를 절약하고 도서관 스마트 자율 학습 시스템 업그레이드를 하고자 도서관 시설물 운영 시간을 임시 조정합니다. 3층 열람실 및 무인 스터디 라운지는 일일 예약제로 주말을 포함하여 단축 제공되오니 아래 시간표를 필독해 주십시오.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLiMgTDiKkeQqWkECR7oeLVTLfxyKBDrnBTC092bUzCVU_PJMuHF9ouxAwWdUIcr8Hg6goNMTEk1lIIFpLwWC6BI6wprzFpg5NNTdGgmEHMAjWCIVj6iMPiSK9WrVOL6qR49LKlh7PHzLuK3Sr5Ly3YeEVJqtb55cSm09sLHOr7K3WLQgBVJE09wTw6JwTMUIHtoaqBfxwLqpPBSf3FGVzpDPkbnoC0utTjivqR3cX4ps2bSoIphA5hOUrpvisN1MnJe-qrwMe1aQ',
    author: '도서관 학술운영과',
    views: 2988
  },
  {
    id: 'notice-5',
    title: '성적 열람 및 이의신청 기간 안내',
    date: '2023.12.01',
    category: '학사',
    content: '2023학년도 2학기 가채점 공식 열람 및 성적 정정 이의신청 기간입니다. 종합 포털 성적조회 탭에 사전 강의평가를 100% 반영하신 학우들에 한해 실시간 열람이 즉시 해제되며, 기한 경과 시 이의 수정이 불가능합니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLQErslibIVQowsUesCGiuc_1UT0-DTWKeKG9hr9eXmhIipejIfy1kJsZxOBul0vcS6lzUaNfNlJJOVyYZhiUB49qRrhjYi4euJMl98Kk0oeA_Z-c9sm_rDnBqZK6kwIS8YQeJeyRqcRO-F2ibCLpDTDCVg2BOuB-fyXmZpbfr9q8o7I6DyMZb_tAs-WI85Lx789MHYZYbrI7tnigufnX6e2CsX_7VAiT8bNTQdpCmKN-S2Zg1Mf8eccz84zyv-xjut9v2ZjeeN44',
    author: '대학지원실 지원본부',
    views: 5493
  },
  {
    id: 'notice-6',
    title: '청주대 창업 아이디어 경진대회 시상식 개최',
    date: '2023.11.28',
    category: '행사',
    content: '청년 창의성과 스타트업 지원 네트워크 구축을 위해 개최한 창업 경진대회의 영예의 가상 크리에이티브 시상식을 가집니다. 예선과 본선을 뚫은 청주대 5개 핵심 혁신팀의 프로토타입 전시회와 엔젤 투자 매니저 미팅도 준비되어 있습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgkdVg582axeqRhc-nkq2IlH29b8NXHmD1s3rSvXI462K52kt903uDGW9G73QJ5gTp75ukaiRo6-yqUflYaYc6l9hNxpOKBlwejPzRjUztWxIieJpg-Eiv1tKEe_kAgybAWxEydkYLznW1f6NHT8uT-DxVB7OBmSZb0YEK1Qo0p4psyCy5B5F8_bu3ZNwYeaTFSh_Iq0IMFTndqxhGFZDhK42WPWnpPZxnha_fQ5hHgX2pRg2XlxRKBZspu4ZGI79aXj7WBdCKLXc',
    author: '창업교육센터',
    views: 1205
  },
  {
    id: 'notice-featured',
    title: '청주대학교, 2024학년도 신입생 전원 장학금 지급 결정',
    date: '2023.10.24',
    category: '일반공지',
    content: '청주대학교는 급변하는 인구 구조와 경제적 어려움에 적극 맞서 복지 안정망을 강화하고 교육 기회를 평등하게 확대하기 위해 2024학년도에 입학하는 신입생 전원에게 등록금의 상당 부문을 보충할 ‘새내기 희망 장학금’을 조건 없이 전면 지급하기로 최종 결정했습니다. 이를 위해 학교 재원을 효율적으로 최적화 재편했으며 지역 혁신 및 동행 협력 교육 거점의 위상을 굳건히 해 나갑니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgkdVg582axeqRhc-nkq2IlH29b8NXHmD1s3rSvXI462K52kt903uDGW9G73QJ5gTp75ukaiRo6-yqUflYaYc6l9hNxpOKBlwejPzRjUztWxIieJpg-Eiv1tKEe_kAgybAWxEydkYLznW1f6NHT8uT-DxVB7OBmSZb0YEK1Qo0p4psyCy5B5F8_bu3ZNwYeaTFSh_Iq0IMFTndqxhGFZDhK42WPWnpPZxnha_fQ5hHgX2pRg2XlxRKBZspu4ZGI79aXj7WBdCKLXc',
    author: '기획조정실 홍보팀',
    views: 8933,
    highlighted: true
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    category: '수시모집',
    question: '수시모집에서 여러 전형에 복수지원이 가능한가요?',
    answer: '네, 가능합니다. 동일인이라도 고등학교 졸업(예정) 자격 등 유효한 조건에 맞추면 최대 6개 전형까지 상호 중복 지원이 허용됩니다. 예를 들어 ‘일반전형’과 ‘지역인재전형’에 동시 수접을 희망하면 각각 원서 접수가 이루어집니다.'
  },
  {
    id: 'faq-2',
    category: '입시결과',
    question: '전년도 전형별 최종 합격 입시 등급 및 경쟁률은 어디서 볼 수 있나요?',
    answer: '본 입학포털 및 입학지원처 사이트의 [입학도우미] > [전년도 입학결과] 메뉴를 클릭하시면 학생부 전형별 소수점 평균 컷, 실기 동점 합격 등급, 1차 예비 번호 최종 번호 데이터를 엑셀 및 PDF 파일로 투명하게 내려받으실 수 있습니다.'
  },
  {
    id: 'faq-3',
    category: '기숙사/기타',
    question: '우암마을 기숙사 신청 방식과 방 배정 정책은 어떻게 되나요?',
    answer: '기숙사 신청은 정시/수시 정원 등록 완료 이후 기숙사 통합 포털에서 일정 기간 접수가 열립니다. 통학 거리가 먼 원거리(지방 및 수도권 외곽) 거주 학우에게 70%가 우선 자동 우선권 배정되며 학부 수시 성적 및 정시 가산 환산석차에 따라 30%가 충원됩니다.'
  },
  {
    id: 'faq-4',
    category: '등록금/기본',
    question: '청주대학교 장학금 제도는 사전에 자동 연계가 되나요?',
    answer: '국가 장학 연계를 통하여 소득분위 0~8구간에 속하는 학우는 교내 희망 동행 장학과 즉시 자동 매치 감면 처리됩니다. 우수 수능 등급 및 어학우수 입학자는 사전에 개별 통보 후 최초 고지서 출력 단계에서 이미 전액 감면이 반영되어 인쇄됩니다.'
  }
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'cju-main',
    name: '대학 본관 (Administration Hall)',
    description: '청주대학교의 행정 및 정책 결정의 심장부로, 웅장한 화강암 외벽과 현대 통유리 조화가 우수합니다.',
    coordinates: { x: 50, y: 35 },
    details: '교무처, 기획처, 대외협력처 본부가 입주해 대학 행정 및 대외 교류를 통할하는 메인 랜드마크입니다. 조경 정원이 있어 학생들이 상시 머무는 사진 스팟입니다.',
    facilities: ['총장실', '교무과', '학사과', '재무팀 회계실', '글로벌 라운지']
  },
  {
    id: 'cju-library',
    name: '중앙도서관 (Central Library)',
    description: '최첨단 스마트 도서 RFID 복합 검색 기기 및 그룹 자율 토의 학습 공간, 개인형 미디어 캐빈을 보유한 학술의 전당입니다.',
    coordinates: { x: 30, y: 55 },
    details: '디지털 혁신 도서 검색 부스 및 소음 캔슬링이 적용된 자율 학습실, AI 가상융합 스마트 교육실을 보유하여 학습 및 토론 공간으로 연중 항시 인기가 높은 건물입니다.',
    facilities: ['1층 스마트 도서 대출부스', '2층 그룹 스터디 존', '3층 집중학습실', '4층 무제 미디어가상관', '카페 CJU-Lib']
  },
  {
    id: 'cju-student',
    name: '종합학생회관 (Student Union Building)',
    description: '학생 자치단체, 총학생회 및 다채로운 동아리 활동실, 보건 센터 및 복지 복합 상점이 모인 에너지의 구심점입니다.',
    coordinates: { x: 70, y: 65 },
    details: '학생들의 자율적인 문화 활동, 취미 교류, 세미나를 풍성하게 개최할 수 있는 크고 작은 무대와 밴드 연습실, 푸드코트가 입주해 있습니다.',
    facilities: ['학생회실', '중앙 동아리 연합방', '보건소', '구내 서점 및 문구점', '우체국 분국', '푸드코트']
  },
  {
    id: 'cju-engineering',
    name: '이공생명관 (Engineering & Science Center)',
    description: '공대 핵심 컴퓨터 실습실 및 화학, 물리, 바이오 연구 클러스터가 구축된 첨단 미래 기술의 인큐베이터입니다.',
    coordinates: { x: 25, y: 25 },
    details: '인공지능 비전 컴퓨팅 연구실과 미래 자동차 제어 시뮬레이터 실습 장비를 보유해 최우수 산업 역군들의 실무 프로젝트를 활발히 추진하는 공과대학 주력 거점입니다.',
    facilities: ['AI 융합 소프트웨어 실습실', '미래차 기계가공실', '정밀 분석 나노장비실', '산학연 공동연구센터']
  },
  {
    id: 'cju-arts',
    name: '예술융합대관 (Arts & Design Center)',
    description: '시각, 뮤지컬, 산업 디자인 실습실, 오케스트라 녹음실 및 만화 애니메이션 미디어 가상 렌더링 룸을 통합한 거점입니다.',
    coordinates: { x: 85, y: 35 },
    details: '드넓은 전시용 갤러리와 대형 무대 연기 실습관을 보유하여 학생들이 24시간 작품 설계 및 예술 창작열을 꽃피우는 장소입니다.',
    facilities: ['CJU 청정 갤러리', '소극장 (라온홀)', '모션 캡처 VR 스튜디오', '아트숍', '악기 보관실']
  }
];
