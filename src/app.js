// Seoul Subway 3D Navigator - Consolidate logic for offline/file-protocol compatibility (Non-Module)

// 1. Expanded Data Structure (6 stations, 8 languages, and specific travel guide details)
const translations = {
  ko: {
    title: "서울 지하철 3D 혼잡도 & 실내 경로 안내",
    subtitle: "실시간 혼잡도 및 기상 정보를 연동한 인파 회피 서비스",
    selectStation: "1. 출발/환승역 선택",
    selectLandmark: "목적지 랜드마크",
    selectLanguage: "언어 설정 (Language)",
    weatherCondition: "2. 현재 날씨 상태 & 목적지",
    weatherSunny: "맑음",
    weatherRainy: "비",
    weatherSnowy: "눈",
    stairCongestionTitle: "실시간 승강장 대기 혼잡도 설정",
    stairLabel: "계단/E/S {name}",
    stairWaitTime: "대기 시간: 약 {time}분",
    crowdLevelSafe: "여유",
    crowdLevelWarning: "보통",
    crowdLevelDanger: "혼잡",
    recommendationTitle: "실시간 최적 승하차 정보 및 경로",
    bestCarTitle: "추천 하차 칸 (최단/정체 우회)",
    carNumber: "{car}호선 {carNum}번째 칸 (문 {doorNum})",
    bypassTimeSaved: "대기 시간 {time}분 절약 가능",
    routeGuideTitle: "목적지 실내 이동 가이드",
    routeSunnyGuide: "지상 출구를 이용하는 최단 도보 경로를 안내합니다.",
    routeRainyGuide: "비를 맞지 않고 100% 지하 연결 통로로만 이동하는 안심 경로입니다.",
    directionsText: "안내 방향",

    // Landmark translations
    landmarkSeoullo: "서울로 7017 (공중보행길)",
    landmarkDeoksugung: "덕수궁 (대한문 입구)",
    landmarkPalace: "경복궁 (광화문 광장)",
    landmarkCathedral: "명동성당 (명동 중앙거리)",
    landmarkDDP: "DDP (동대문디자인플라자)",
    landmarkLotteWorldMall: "롯데월드몰 (잠실)",
    landmarkGangnamMall: "강남역 지하상가",
    landmarkLotteOutlets: "롯데아울렛 서울역점",
    landmarkCityHallSquare: "서울광장",
    landmarkNationalMuseum: "국립고궁박물관",
    landmarkMyeongdongStreet: "명동 쇼핑거리",
    landmarkDdpMall: "DDP 디자인장터",
    landmarkDdpPark: "DDP 어울림광장",
    landmarkLotteWorld: "롯데월드 어드벤처",
    landmarkKakaoFriends: "카카오프렌즈 강남플래그십",

    navHome: "홈 & 출발역",
    navNavigator: "3D 길안내",
    navStats: "실시간 정보 & 팁",
    navShare: "공유하기",
    shareTitle: "경로 공유하기",
    shareDesc: "K-Subway 3D Navigator 앱을 친구에게 공유하거나 오늘의 우회 경로 요약을 복사할 수 있습니다.",
    journeySummaryLabel: "길 안내 요약 정보:",
    copyButton: "경로 정보 복사",
    shelterGuaranteed: "100% 안심 지하 통로 활성화: 우산이 필요 없습니다! ☔🚫",
    gpsSearching: "GPS 신호 및 기상 정보를 자동으로 수신하는 중...",
    gpsSuccess: "📍 동대문역사문화공원역(DDP) 감지 | ☔ 폭우로 인해 실내 우회 안내가 가동됩니다.",
    heroTitle: "혼잡을 피하고, 비를 비껴가다.",
    heroSubtitle: "서울에서 가장 복잡한 환승역을 위한 실시간 혼잡도 예측 및 100% 안심 우천 통로 매칭 서비스",
    gpsShortcut: "GPS 위치 및 날씨 자동 감지",
    searchDivider: "또는 직접 역 이름 검색",
    selectLandmarkTitle: "목적지 랜드마크 선택",
    searchPlaceholder: "역 이름을 검색하세요 (예: DDP, 서울역, 강남역)...",
    startGuide: "3D 길 안내 시작",
    weatherLabel: "날씨 상태 설정",
    stationCardTitle: "1. 출발/환승역 선택",
    settingsCardTitle: "2. 날씨 및 목적지 설정",
    statsTitle: "실시간 혼잡도 트렌드 (환승역)",
    statsDesc: "시간대별 예상 유입 승객수 및 계단 대기 정체 지수",
    tipsTitle: "외국인 관광객 대중교통 꿀팁",

    // Accordion tips details
    tips: [
      {
        h: "T-money 교통카드 완벽 마스터",
        d: "T-money 카드는 한국의 표준 스마트 교통카드입니다. 지하철역 매표소나 모든 편의점(CU, GS25, 세븐일레븐 등)에서 약 3,000원에 구매 후 현금으로 충전할 수 있습니다. 지하철뿐 아니라 시내버스, 택시에서도 사용 가능하므로 필수입니다. 게이트 통과 전 잔액이 5,000원 이상 남아있는지 늘 확인하세요."
      },
      {
        h: "바닥의 컬러 환승 안내선 확인법",
        d: "서울 지하철은 환승 통로가 다소 복잡하지만, 바닥에 표시된 컬러 유도선을 따라가면 초행길도 매우 쉽습니다. 1호선은 남색, 2호선은 초록색, 3호선은 주황색, 4호선은 하늘색 등으로 바닥의 굵은 띠지가 표시되어 있습니다. 갈아타고자 하는 노선의 고유 색상만 눈으로 쫓아가시면 개찰구와 승강장을 정확하게 찾을 수 있습니다."
      },
      {
        h: "눈/비오는 날 100% 실내 대피로 꿀팁",
        d: "서울의 대형 복합단지(동대문 DDP, 잠실 롯데월드몰, 명동 연결 지하도, 강남역 쇼핑센터 등)는 지하 개찰구와 직접 연결되어 있습니다. 이 앱의 비(Rainy) 또는 눈(Snowy) 모드를 활성화하면 알고리즘이 자동으로 지상 출구를 배제하고, 에스컬레이터와 지하 상가 연결 통로로만 안내를 변경해 우산 없이도 쾌적하게 이동할 수 있습니다."
      }
    ],

    steps: {
      seoul_sunny: [
        "1. 하차 후 Stair A (서울로 방면 계단)를 이용해 B1 대합실로 올라갑니다.",
        "2. 교통카드를 태그한 뒤, 8번 출구 지상 에스컬레이터를 타고 밖으로 나옵니다.",
        "3. 바로 앞에 펼쳐진 서울로 7017 진입 계단을 이용해 공중정원 산책로로 합류합니다."
      ],
      seoul_rainy: [
        "1. 하차 후 Escalator B를 탑승해 외부 개찰구로 바로 향합니다.",
        "2. 비를 피하기 위해 지상으로 나가지 않고, 서울역 지하 환승통로를 거쳐 서울역 버스환승센터 지하 지하도로 이동합니다.",
        "3. 지하 연결 엘리베이터를 타고 비를 맞지 않는 서울 스퀘어 빌딩 내부를 거쳐 실내에서 우회 이동합니다."
      ],
      cityhall_sunny: [
        "1. 하차 후 Stair C를 통해 시청광장 방면 대합실로 나옵니다.",
        "2. 1번 출구(덕수궁 방향) 계단으로 나오면 덕수궁 돌담길과 대한문이 바로 앞에 펼쳐집니다.",
        "3. 지상 인도를 따라 가볍게 산책하며 덕수궁으로 진입합니다."
      ],
      cityhall_rainy: [
        "1. 하차 후 Escalator B(실내 연결 통로 인접)를 통해 올라갑니다.",
        "2. 개찰구를 태그한 후, 100% 지하로 연결되는 '서울시청 서소문청사 지하 연결로' 방향으로 진입합니다.",
        "3. 돌담길 옆 실내 북카페 및 시청 지하 광장(시민청)을 거쳐 쾌적한 실내로 이동합니다."
      ],
      gyeongbokgung_sunny: [
        "1. 하차 후 Stair C로 이동해 넓은 승강장을 빠져나옵니다.",
        "2. 5번 출구 방향 교통카드를 태그하고 경복궁역 내부의 지하 고분 미술관 유물 광장을 구경하며 걸어갑니다.",
        "3. 경복궁/광화문 광장 지상 통로로 통하는 중앙 돌계단을 통해 밖으로 나옵니다."
      ],
      gyeongbokgung_rainy: [
        "1. 하차 후 Elevator A를 이용해 노약자 및 우천 시 최적의 수직 경로로 대합실로 바로 이동합니다.",
        "2. 개찰구를 나와서 지상으로 나가지 않고 국립고궁박물관 지하 1층 실내 진입 구역과 직결된 대피 복도를 따라 이동합니다.",
        "3. 박물관 내부 카페 및 기획전시실을 경유하여 100% 실내 관람 동선으로 합류합니다."
      ],
      myeongdong_sunny: [
        "1. 하차 후 Stair A를 통해 복잡한 명동역 중앙 대합실로 이동합니다.",
        "2. 명동역 6번 출구로 나와 눈스퀘어 및 명동 중앙 보행자 전용 거리를 걸어서 이동합니다.",
        "3. 번화가 길거리 음식을 구경하며 명동성당 언덕길로 합류합니다."
      ],
      myeongdong_rainy: [
        "1. 하차 후 Stair B를 통해 B1층 명동 지하 쇼핑센터 구역과 연결된 개찰구로 나옵니다.",
        "2. 우천 시에는 명동성당과 바로 이어지는 명동성당 가톨릭회관 B1층 복합 문화 공간 지하 주차장 연결 통로로 유도됩니다.",
        "3. 외부 길거리를 거치지 않고 지하 상가와 가톨릭회관 연결 에스컬레이터로 우산 없이 성당 메인 로비에 도착합니다."
      ],
      ddp_sunny: [
        "1. 지하철 하차 후 Stair A (가장 한산한 계단)로 이동해 concourse 층으로 올라갑니다.",
        "2. 교통카드를 태그한 뒤, 1번 출구 지상 방향 계단으로 나갑니다.",
        "3. 지상 광장을 가로질러 DDP 메인 입구로 바로 도보 이동합니다. (도보 2분)"
      ],
      ddp_rainy: [
        "1. 지하철 하차 후 Stair C (지하 연결통로 인접)를 통해 대합실로 이동합니다.",
        "2. 개찰구를 통과한 후, 외부로 나가지 않고 'DDP 지하 연결 지하도(B1)' 이정표를 따라 이동합니다.",
        "3. 우산 없이 100% 실내로 이어지는 랜드마크 지하 광장 입구로 진입합니다."
      ],
      lotte_sunny: [
        "1. 하차 후 Stair B를 통해 B1층 대합실로 이동합니다.",
        "2. 2번 출구로 나와 롯데월드타워 야외 광장을 가로질러 롯데월드몰 지상 입구로 들어갑니다.",
        "3. 야외 조형물을 감상하며 이동하기 좋은 최단 코스입니다."
      ],
      lotte_rainy: [
        "1. 하차 후 Stair A (롯데월드몰 지하 연결부 전용 통로)로 이동합니다.",
        "2. 개찰구를 나와 우측 지하 롯데월드 스퀘어 분수대 방향 연결 에스컬레이터를 탑승합니다.",
        "3. 롯데월드몰 지하 1층 왕관 분수 광장 입구로 100% 실내 연결 통로를 통해 진입합니다."
      ],
      gangnam_sunny: [
        "1. 하차 후 Stair C를 통해 개찰구로 올라갑니다.",
        "2. 11번 출구 계단으로 나와 지상 강남대로 보도를 따라 이동합니다.",
        "3. 혼잡도가 낮을 때 지상 뷰를 보며 빠르게 상점가로 진입할 수 있습니다."
      ],
      gangnam_rainy: [
        "1. 하차 후 Stair B (지하 상가와 직결된 덜 복잡한 계단)를 이용합니다.",
        "2. 개찰구를 통과한 뒤 지상으로 나가지 않고 강남역 지하 쇼핑센터 중앙 통로로 직접 진입합니다.",
        "3. 천장에 파란색 '지하 연결통로' 안내판을 따라 비를 맞지 않고 이동합니다."
      ]
    }
  },
  en: {
    title: "Seoul Subway 3D Congestion & Indoor Navigation",
    subtitle: "Crowd Avoidance Service Linked with Real-time Congestion & Weather",
    selectStation: "1. Select Departure/Transfer Station",
    selectLandmark: "Destination Landmark",
    selectLanguage: "Language Settings",
    weatherCondition: "2. Current Weather & Target",
    weatherSunny: "Sunny",
    weatherRainy: "Rainy",
    weatherSnowy: "Snowy",
    stairCongestionTitle: "Set Platform Congestion Levels",
    stairLabel: "Stair/E/S {name}",
    stairWaitTime: "Est. Wait: ~{time} min",
    crowdLevelSafe: "Clear",
    crowdLevelWarning: "Moderate",
    crowdLevelDanger: "Crowded",
    recommendationTitle: "Real-time Recommendation",
    bestCarTitle: "Recommended Boarding Car (Shortest & Least Congested)",
    carNumber: "Line {car} - Car {carNum} (Door {doorNum})",
    bypassTimeSaved: "Saves about {time} min of waiting",
    routeGuideTitle: "Underground Landmark Route Guide",
    routeSunnyGuide: "Guiding you through the shortest outdoor walk via ground exit.",
    routeRainyGuide: "Guiding you through a 100% indoor route protected from rain/snow.",
    directionsText: "Walking Directions",
    landmarkSeoullo: "Seoullo 7017 (Sky Garden Path)",
    landmarkDeoksugung: "Deoksugung Palace (Daehanmun)",
    landmarkPalace: "Gyeongbokgung Palace (Gwanghwamun)",
    landmarkCathedral: "Myeongdong Cathedral (Shopping Street)",
    landmarkDDP: "DDP (Dongdaemun Design Plaza)",
    landmarkLotteWorldMall: "Lotte World Mall (Jamsil)",
    landmarkGangnamMall: "Gangnam Underground Shopping Center",
    landmarkLotteOutlets: "Lotte Outlets (Seoul Station)",
    landmarkCityHallSquare: "Seoul Plaza",
    landmarkNationalMuseum: "National Palace Museum",
    landmarkMyeongdongStreet: "Myeong-dong Shopping Street",
    landmarkDdpMall: "DDP Design Market",
    landmarkDdpPark: "DDP Oullim Square",
    landmarkLotteWorld: "Lotte World Adventure",
    landmarkKakaoFriends: "Kakao Friends Gangnam Flagship",
    navHome: "Home & Station",
    navNavigator: "3D Navigator",
    navStats: "Live Stats & Tips",
    navShare: "Share",
    shareTitle: "Share Your Route",
    shareDesc: "Share K-Subway 3D Navigator with friends or copy your customized detour route summary below.",
    journeySummaryLabel: "Journey Summary:",
    copyButton: "Copy Route Information",
    shelterGuaranteed: "100% Indoor Shelter Path Active: No Umbrella Required! ☔🚫",
    gpsSearching: "Auto-detecting GPS location & local weather...",
    gpsSuccess: "📍 DDP Station detected | ☔ Rainy weather auto-applied for dry paths.",
    heroTitle: "Avoid Crowds. Bypass Rain.",
    heroSubtitle: "Real-time crowd estimation and 100% sheltered path matching for Seoul's busiest subway stations.",
    gpsShortcut: "Auto-Detect GPS Location & Weather",
    searchDivider: "OR SEARCH MANUALLY",
    selectLandmarkTitle: "Select Destination Landmark",
    searchPlaceholder: "Search station (e.g. DDP, Seoul Station)...",
    startGuide: "Start 3D Route Guide",
    weatherLabel: "Select Weather State",
    stationCardTitle: "1. Select Your Station",
    settingsCardTitle: "2. Weather & Destination Landmark",
    statsTitle: "Live Congestion Trend (Transfer Station)",
    statsDesc: "Estimated hourly passenger flow and staircase congestion index.",
    tipsTitle: "Tourist Transit Guide & Tips",
    tips: [
      {
        h: "Master T-money Cards Easily",
        d: "T-money is Korea's essential smart transit card. You can purchase it at convenience stores or subway ticketing booths for 3,000 KRW, then load it with cash. It works on all subways, public buses, and street taxis. Always keep a minimum balance of 5,000 KRW before scanning the gates."
      },
      {
        h: "Checking Floor Guides During Transfers",
        d: "Seoul's transfer corridors may seem complicated, but colored guidance lines on the floor make them incredibly easy. Line 1 is Indigo, Line 2 is Green, Line 3 is Orange, Line 4 is Light Blue. Simply locate and follow the colored tape on the floor representing your next line."
      },
      {
        h: "Staying 100% Sheltered from Rain/Snow",
        d: "Seoul's major shopping landmarks (DDP, Jamsil Lotte World Mall, Myeongdong, Gangnam Center) connect directly to underground station exits. Activating the Rainy or Snowy weather modes in this app prompts the system to bypass ground exits and guide you entirely through indoor malls."
      }
    ],
    steps: {
      seoul_sunny: [
        "1. Walk to Stair A (Seoullo direction) to reach B1 concourse.",
        "2. Exit through Gate 8, and take the ground escalator up.",
        "3. Walk straight to join the overhead Seoullo 7017 park walkway."
      ],
      seoul_rainy: [
        "1. Take Escalator B from the platform to the main ticket area.",
        "2. Do not go outside; enter the underground pathway toward the transit bus terminal subway.",
        "3. Ride the escalator directly into the basement of Seoul Square office tower to bypass the rain."
      ],
      cityhall_sunny: [
        "1. Take Stair C to reach the city hall square ticket gate.",
        "2. Exit through ground Exit 1 (Deoksugung Palace gate).",
        "3. Walk along the historic stone wall sidewalk to the main courtyard entrance."
      ],
      cityhall_rainy: [
        "1. Take Escalator B from the platform to the concourse.",
        "2. Walk toward the Seoul City Hall Annex underground connector walkway B1.",
        "3. Enter the public underground citizen plaza (Citizen Hall) to stay 100% sheltered."
      ],
      gyeongbokgung_sunny: [
        "1. Take Stair C from the train to clear the platform.",
        "2. Tap card and walk through Gyeongbokgung Station's Underground Archeology Museum Hall.",
        "3. Climb the central wide stone staircase directly onto the Gwanghwamun Palace Square."
      ],
      gyeongbokgung_rainy: [
        "1. Ride Elevator A to concourse level for convenient stairless transit.",
        "2. Tap card and proceed directly into the basement entrance corridor of the National Palace Museum of Korea.",
        "3. Walk through the museum's indoor café and galleries to merge with the palace shelter."
      ],
      myeongdong_sunny: [
        "1. Walk up Stair A to the busy central Myeongdong station ticketing area.",
        "2. Exit through Ground Exit 6 and walk down the main walking shopping street.",
        "3. Walk toward the cathedral hill entrance passing popular food kiosks."
      ],
      myeongdong_rainy: [
        "1. Walk up Stair B to exit toward Myeongdong Underground Shopping Arcade.",
        "2. Follow the indoor path leading into the Catholic Center basement parking walkway.",
        "3. Walk up the building escalators to arrive directly inside the main Cathedral foyer without getting wet."
      ],
      ddp_sunny: [
        "1. After exiting the train, walk to Stair A (the emptiest stair) to reach the concourse level.",
        "2. Tap your transit card and head out through Ground Exit 1.",
        "3. Walk across the public plaza directly into the main entrance of DDP (2-min walk)."
      ],
      ddp_rainy: [
        "1. After exiting the train, take Stair C (nearest to the indoor corridor) to the concourse.",
        "2. Pass through the ticket gates and follow the signs for 'DDP Underground Plaza (B1)' without exiting.",
        "3. Enter the landmark's basement entrance via the 100% sheltered hallway without an umbrella."
      ],
      lotte_sunny: [
        "1. Take Stair B to reach the B1 concourse level.",
        "2. Go out through Exit 2 and walk across the Lotte World Tower open plaza to the Mall entrance.",
        "3. This is the shortest path, ideal for viewing outdoor art installations."
      ],
      lotte_rainy: [
        "1. Walk toward Stair A (dedicated Lotte World Mall underground pathway connector).",
        "2. Pass the ticket gate and head right toward the Lotte World Square fountain escalator.",
        "3. Enter Lotte World Mall B1F Crown Fountain Square via the 100% sheltered indoor passage."
      ],
      gangnam_sunny: [
        "1. Head to Stair C and go up to the ticket concourse.",
        "2. Exit via Ground Exit 11 and walk along the sidewalk of Gangnam-daero.",
        "3. Best for visiting street-level shops when pedestrian crowd density is low."
      ],
      gangnam_rainy: [
        "1. Head to Stair B (less crowded stair directly connected to the underground mall).",
        "2. Tap your card and enter directly into the central lane of Gangnam Underground Shopping Center.",
        "3. Follow the blue 'Underground Connection Route' signs on the ceiling to stay 100% dry."
      ]
    }
  },
  zh: {
    title: "首尔地铁 3D 拥堵度 & 室内路线指南",
    subtitle: "结合实时拥堵度与天气信息的避开拥挤人群服务",
    selectStation: "1. 选择出发/换乘站",
    selectLandmark: "目的地地标",
    selectLanguage: "语言设置 (Language)",
    weatherCondition: "2. 当前天气状态 & 目的地",
    weatherSunny: "晴天",
    weatherRainy: "下雨",
    weatherSnowy: "下雪",
    stairCongestionTitle: "设置站台楼梯拥堵指数",
    stairLabel: "楼梯/E/S {name}",
    stairWaitTime: "预计排队: ~{time}分钟",
    crowdLevelSafe: "畅通",
    crowdLevelWarning: "一般",
    crowdLevelDanger: "拥挤",
    recommendationTitle: "实时最佳乘车位置及路线",
    bestCarTitle: "推荐车厢编号 (最短避堵)",
    carNumber: "{car}号线 {carNum}号车厢 (门 {doorNum})",
    bypassTimeSaved: "可节省约 {time}分钟 排队时间",
    routeGuideTitle: "地标室内步行动线指南",
    routeSunnyGuide: "为您规划通过地面出口步行的最短户外路线。",
    routeRainyGuide: "为您规划 100% 不淋雨的室内/地下连接通道安全路线。",
    directionsText: "导航方向",
    landmarkSeoullo: "首尔路 7017 (空中花园步道)",
    landmarkDeoksugung: "德寿宫 (大汉门入口)",
    landmarkPalace: "景福宫 (光化门广场)",
    landmarkCathedral: "明洞圣堂 (明洞步行街)",
    landmarkDDP: "DDP (东大门设计广场)",
    landmarkLotteWorldMall: "乐天世界购物城 (蚕室)",
    landmarkGangnamMall: "江南站地下商街",
    navHome: "主页与车站",
    navNavigator: "3D 导航",
    navStats: "实时信息与小贴士",
    startGuide: "开始 3D 路线导航",
    weatherLabel: "设置天气状态",
    stationCardTitle: "1. 选择出发/换乘站",
    settingsCardTitle: "2. 天气与目的地地标",
    statsTitle: "实时拥堵度趋势 (换乘站)",
    statsDesc: "各时段预计客流量与楼梯排队拥堵指数",
    tipsTitle: "外国游客乘车小贴士",
    tips: [
      {
        h: "熟练使用 T-money 交通卡",
        d: "T-money 卡是韩国通用的智能交通卡。您可以在地铁站售票机或任何便利店（CU、GS25、7-Eleven 等）以大约 3000 韩元购买，然后使用现金充值。它适用于所有地铁、公共汽车和出租车，非常方便。进站前请确保卡内余额在 5000 韩元以上。"
      },
      {
        h: "换乘时注意地面彩色导向线",
        d: "首尔地铁换乘通道虽然有些复杂，但跟着地面上的彩色引导线走就非常容易。1号线为深蓝色，2号线为绿色，3号线为橙色，4号线为天蓝色。只需找到并沿着代表您换乘线路的地面彩色条带行进即可。"
      },
      {
        h: "雨雪天走 100% 室内通道",
        d: "首尔的主要购物地标（DDP、蚕室乐天世界购物城、明洞地下通道、江南地下街）均与地下站口直接相连。在App中开启“Rainy”或“Snowy”模式后，系统会自动绕开地面出口，引导您走纯室内或地下商业通道，不用伞也能舒适到达。"
      }
    ],
    steps: {
      seoul_sunny: [
        "1. 下车后走楼梯 A 前往 B1 大厅。",
        "2. 刷卡出站，从 8 号出口的电梯上到地面。",
        "3. 步行直达首尔路 7017 空中花园步道。"
      ],
      seoul_rainy: [
        "1. 从站台乘扶梯 B 直达刷卡闸机。",
        "2. 走地下换乘通道前往首尔站公交换乘中心地下通道，避开地表雨水。",
        "3. 通过地下连接电梯直接进入首尔广场大厦(Seoul Square)内部。"
      ],
      cityhall_sunny: [
        "1. 走楼梯 C 前往市政厅广场方向大厅。",
        "2. 从 1 号出口(德寿宫方向)出来，就是德寿宫石墙路和大汉门。",
        "3. 沿人行道步行进入德寿宫。"
      ],
      cityhall_rainy: [
        "1. 乘扶梯 B 前往大厅，刷卡出站。",
        "2. 进入 100% 地下直连的“首尔市政厅西小门大楼地下通道”。",
        "3. 穿过地下市民广场(市民听)避雨通行。"
      ],
      gyeongbokgung_sunny: [
        "1. 走楼梯 C 离开站台大厅。",
        "2. 刷卡后，参观景福宫站内的地下古坟美术馆遗物广场。",
        "3. 走中央宽敞的石阶直接上到光化门广场。"
      ],
      gyeongbokgung_rainy: [
        "1. 乘直梯 A 直接到达大门大厅，免去攀爬楼梯。",
        "2. 出站后直接进入国立古宫博物馆地下一层室内通道。",
        "3. 经过博物馆室内咖啡厅与展厅，实现 100% 室内通行。"
      ],
      myeongdong_sunny: [
        "1. 走楼梯 A 前往热闹的明洞站中央大厅。",
        "2. 从 6 号出口步行进入明洞中央步行街。",
        "3. 边逛街边沿着缓坡前往明洞圣堂。"
      ],
      myeongdong_rainy: [
        "1. 走楼梯 B 前往明洞地下商街方向的闸机。",
        "2. 进入天主教教堂会馆地下一层的地下停车场连接通道。",
        "3. 乘大楼内部扶梯直达圣堂正门大厅，免去淋雨。"
      ],
      ddp_sunny: [
        "1. 走楼梯 A（人最少）前往大厅。",
        "2. 刷卡后走 1 号出口方向楼梯出站。",
        "3. 步行穿过地面广场直达 DDP 主入口（步行2分钟）。"
      ],
      ddp_rainy: [
        "1. 走楼梯 C（临近地下通道）前往大厅。",
        "2. 刷卡后，不要出站，跟随“DDP 地下连接通道(B1)”指引牌前进。",
        "3. 通过 100% 地下通道直接进入地标地下广场入口。"
      ],
      lotte_sunny: [
        "1. 走楼梯 B 前往 B1 层大厅。",
        "2. 走 2 号出口步行穿过乐天世界塔室外广场进入购物城。",
        "3. 该路线距离最短，方便欣赏室外艺术雕塑。"
      ],
      lotte_rainy: [
        "1. 走楼梯 A（乐天世界购物城地下直连专用通道）。",
        "2. 刷卡后，右转前往乐天世界广场喷泉扶梯。",
        "3. 通过地下连接通道直达乐天世界购物城 B1 皇冠喷泉广场。"
      ],
      gangnam_sunny: [
        "1. 走楼梯 C 前往刷卡闸机。",
        "2. 从 11 号出口出来，沿江南大道人行道步行。",
        "3. 人流量较小时，可在地面快速行走前往目的地。"
      ],
      gangnam_rainy: [
        "1. 走楼梯 B（直通地下商街且人流较少的楼梯）。",
        "2. 刷卡后不要上到地面，直接进入江南地下街中央通道。",
        "3. 跟随天花板上的蓝色“地下连接通道”标识行走，全程不淋雨。"
      ]
    }
  },
  ja: {
    title: "ソウル地下鉄 3D 混雑度 ＆ 案内ルート",
    subtitle: "リアルタイムの混雑度と天気を連動した混雑回避サービス",
    selectStation: "1. 出発・乗り換え駅を選択",
    selectLandmark: "目的地ランドマーク",
    selectLanguage: "言語設定 (Language)",
    weatherCondition: "2. 現在の天気と目的地",
    weatherSunny: "晴れ",
    weatherRainy: "雨",
    weatherSnowy: "雪",
    stairCongestionTitle: "ホーム階段のリアルタイム混雑度設定",
    stairLabel: "階段/E/S {name}",
    stairWaitTime: "待ち時間: 約{time}分",
    crowdLevelSafe: "円滑",
    crowdLevelWarning: "普通",
    crowdLevelDanger: "混雑",
    recommendationTitle: "最適な乗車位置と案内ルート",
    bestCarTitle: "おすすめ乗車車両 (最短・混雑回避)",
    carNumber: "{car}号線 {carNum}号車 (ドア {doorNum})",
    bypassTimeSaved: "待ち時間を約{time}分短縮可能",
    routeGuideTitle: "目的地への屋内・地下移動ガイド",
    routeSunnyGuide: "地上出口から屋外を歩く最短ルートを案内します。",
    routeRainyGuide: "雨や雪を避けて 100% 屋内・地下通路だけで移動できる安心ルートです。",
    landmarkSeoullo: "ソウル路 7017 (空中庭園)",
    landmarkDeoksugung: "徳寿宮 (大漢門入口)",
    landmarkPalace: "景福宮 (光化門広場)",
    landmarkCathedral: "明洞聖堂 (明洞中央通り)",
    landmarkDDP: "DDP (東大門デザインプラザ)",
    landmarkLotteWorldMall: "ロッテワールドモール (蚕室)",
    landmarkGangnamMall: "江南駅地下街",
    navHome: "ホーム＆駅選択",
    navNavigator: "3D ナビ",
    navStats: "混雑情報＆チップ",
    startGuide: "3D ナ비を開始",
    weatherLabel: "天気の選択",
    stationCardTitle: "1. 出発・乗り換え駅を選択",
    settingsCardTitle: "2. 天気と目的地ランドマーク",
    statsTitle: "リアルタイム混雑トレンド",
    statsDesc: "時間帯別の予測乗客数および階段待ち時間指数",
    tipsTitle: "外国人観光客のための乗車ガイド",
    tips: [
      {
        h: "T-moneyカードのフル活用",
        d: "T-moneyカードは、韓国の標準的なスマート交通カードです。駅の券売機やコンビニ（CU、GS25、セブンイレブンなど）にて約3,000ウォンで購入し、現金でチャージできます。地下鉄だけでなく、バスやタクシーでも使える必須アイテムです。ゲートを通る前に残高が5,000ウォン以上あることを確認しましょう。"
      },
      {
        h: "床のカラー乗り換え案内線をチェック",
        d: "ソウルの地下鉄は乗り換え通路が少し複雑ですが、床 of カラー誘導ラインに従えば初めてでも安心です。1号線は紺色、2号線は緑色、3号线はオレンジ色、4号線は水色といったラインがあります。目的路線のカラー案内線を追いかけるだけでスムーズにホームに辿り着けます。"
      },
      {
        h: "雨や雪の日に濡れない屋内ルート",
        d: "ソウルの巨大スポット（DDP、蚕室ロッテワールドモール、明洞地下街、江南駅ショッピングセンターなど）は地下改札と直結しています。雨モードまたは雪モードをONにすると、アルゴリズムが自動的に地上出口を排除し、地下通路だけで行けるルートを案内します。"
      }
    ],
    steps: {
      seoul_sunny: [
        "1. 下車後、階段 A で B1 階コンコースへ上がります。",
        "2. 改札を出て、8番出口の地上エスカレーターで外に出ます。",
        "3. 正面にあるソウル路 7017 の階段を上り、空中庭園へ合流します。"
      ],
      seoul_rainy: [
        "1. 下車後、エスカレーター B で改札へ直接向かいます。",
        "2. 雨を避けるため地上に出ず、地下連絡通路を経由してソウル駅バス乗換センター地下道へ進みます。",
        "3. 地下エレベーターを利用してソウルスクエアビル内部へ雨に濡れずに移動します。"
      ],
      cityhall_sunny: [
        "1. 下車後、階段 C で市庁広場方面の改札口へ向かいます。",
        "2. 1番出口(徳寿宮方面)の階段から外に出ると、石垣路と大漢門が目の前にあります。",
        "3. 歩道を歩いて徳寿宮へ入ります。"
      ],
      cityhall_rainy: [
        "1. エスカレーター B で改札へ上がります。",
        "2. 改札通過後、100% 地下直結の「ソウル市庁西小門庁舎地下連絡路」へ入ります。",
        "3. 市民広場(トダムギル屋内カフェ等)を経由して雨に濡れずに移動します。"
      ],
      gyeongbokgung_sunny: [
        "1. 階段 C を利用してホームを上がります。",
        "2. 改札を出て、駅構内の地下遺跡美術展示館を鑑賞しながら進みます。",
        "3. 5番出口中央の広い石段から地上に出て、光化門広場・景福宮へ向かいます。"
      ],
      gyeongbokgung_rainy: [
        "1. エレベーター A を利用して改札階へ上がります。",
        "2. 改札口を出て地上に出ず、国立古宮博物館 B1 階の屋内直結通路へ進みます。",
        "3. 博物館内のカフェや展示スペースを経由して 100% 雨を避けて移動します。"
      ],
      myeongdong_sunny: [
        "1. 階段 A を利用して混雑する明洞駅のコンコースへ上がります。",
        "2. 6番出口から地上に出て、メインショッピングストリートを歩きます。",
        "3. 屋台などを通り抜け、明洞성당の丘を登ります。"
      ],
      myeongdong_rainy: [
        "1. 階段 B を利用して地下街側改札から出ます。",
        "2. カトリック会館 B1 階の地下駐車場直結通路へ進みます。",
        "3. 屋外を通らず、会館エスカレーターで濡れずに聖堂ロビーに到着します。"
      ],
      ddp_sunny: [
        "1. 降車後、最も空いている階段 A で改札口へ向かいます。",
        "2. 改札口通過後、1番出口の地上階段へ進みます。",
        "3. 地上広場を横切り、DDP メイン入り口へ歩いて向かいます（徒歩2分）。"
      ],
      ddp_rainy: [
        "1. 降車後、地下連絡通路に近い階段 C で改札へ上がります。",
        "2. 改札を出て「DDP 地下連絡通路(B1)」の案内板に従って地上に出ずに移動します。",
        "3. 100% 屋内通路を通じて、ランドマーク地下広場へ直通で入ります。"
      ],
      lotte_sunny: [
        "1. 階段 B で B1 階コンコースへ上がります。",
        "2. 2番出口から地上に出て、ロッテワールドタワー屋外広場を横切りモールへ入ります。",
        "3. 短距離で、野外展示物を見ながら移動するのに適しています。"
      ],
      lotte_rainy: [
        "1. 階段 A (ロッテワールドモール地下直結専用通路)へ進みます。",
        "2. 改札を出て、右側にあるロッテワールドスクエア fountain エスカレーターに乗ります。",
        "3. 雨に濡れずに、地下1階の王冠噴水広場入り口へ入ります。"
      ],
      gangnam_sunny: [
        "1. 階段 C で改札口へ上がります。",
        "2. 11番出口から地上に出て、江南大路の歩道を進みます。",
        "3. 混雑が少ない時間帯に、外を歩いて店舗へ素早くアクセスする際に適しています。"
      ],
      gangnam_rainy: [
        "1. 階段 B (地下街と直結した、比較的空いている階段)へ進みます。",
        "2. 改札を出て地上に出ず、江南駅地下ショッピングセンターの中央通路へ進みます。",
        "3. 天井の青い「地下連結通路」の案内に従って、濡れずに移動します。"
      ]
    }
  },
  es: {
    title: "Navegador 3D de Metro de Seúl - Evitación de Multitudes",
    subtitle: "Evita aglomeraciones y lluvia con mapas 3D y congestión en tiempo real",
    selectStation: "1. Seleccione Estación de Origen/Transbordo",
    selectLandmark: "Punto de Destino",
    selectLanguage: "Idioma (Language)",
    weatherCondition: "2. Clima y Punto de Interés",
    weatherSunny: "Soleado",
    weatherRainy: "Lluvia",
    weatherSnowy: "Nieve",
    stairCongestionTitle: "Niveles de congestión en escaleras",
    stairLabel: "Escalera/E/S {name}",
    stairWaitTime: "Espera est.: ~{time} min",
    crowdLevelSafe: "Libre",
    crowdLevelWarning: "Moderado",
    crowdLevelDanger: "Lleno",
    recommendationTitle: "Recomendación en Tiempo Real",
    bestCarTitle: "Vagón Recomendado (Evita Congestión)",
    carNumber: "Línea {car} - Vagón {carNum} (Puerta {doorNum})",
    bypassTimeSaved: "Ahorra aprox. {time} min de espera",
    routeGuideTitle: "Guía de Ruta de Interconexión Subterránea",
    routeSunnyGuide: "Guía por la ruta exterior más corta desde la salida de superficie.",
    routeRainyGuide: "Ruta 100% interior protegida de la lluvia/nieve por túneles.",
    directionsText: "Instrucciones de ruta",
    landmarkSeoullo: "Seoullo 7017 (Paseo de Jardín Elevado)",
    landmarkDeoksugung: "Palacio Deoksugung (Daehanmun)",
    landmarkPalace: "Palacio Gyeongbokgung (Gwanghwamun)",
    landmarkCathedral: "Catedral de Myeongdong (Calle peatonal)",
    landmarkDDP: "DDP (Dongdaemun Design Plaza)",
    landmarkLotteWorldMall: "Lotte World Mall (Jamsil)",
    landmarkGangnamMall: "Centro comercial subterráneo de Gangnam",
    navHome: "Inicio y Estación",
    navNavigator: "Navegador 3D",
    navStats: "Estadísticas y Tips",
    startGuide: "Iniciar Guía 3D",
    weatherLabel: "Seleccionar Clima",
    stationCardTitle: "1. Seleccione su estación",
    settingsCardTitle: "2. Clima y Punto de Destino",
    statsTitle: "Tendencia de congestión en tiempo real",
    statsDesc: "Flujo de pasajeros estimado e índice de espera en escaleras.",
    tipsTitle: "Guías y consejos de tránsito para turistas",
    tips: [
      {
        h: "Domine las tarjetas T-money fácilmente",
        d: "T-money es la tarjeta inteligente esencial de Corea. Se compra en tiendas de conveniencia o máquinas en estaciones por unos 3000 KRW y se recarga con efectivo. Funciona en metros, autobuses y taxis. Mantenga siempre un saldo mínimo de 5000 KRW antes de escanear en las puertas."
      },
      {
        h: "Guías de colores en los pasillos de transbordo",
        d: "Los túneles de Seúl son extensos pero tienen líneas de colores en el suelo: Línea 1 (Índigo), Línea 2 (Verde), Línea 3 (Naranja), Línea 4 (Celeste). Simplemente siga el color correspondiente de su línea de destino en el suelo."
      },
      {
        h: "Rutas interiores para días de lluvia y nieve",
        d: "Las atracciones principales (DDP, Lotte World Mall, Myeongdong, Gangnam) tienen salidas conectadas directamente bajo tierra. Al activar los modos Rainy o Snowy, la app recalcula la ruta para guiarle 100% por interiores sin necesidad de paraguas."
      }
    ],
    steps: {
      seoul_sunny: [
        "1. Diríjase a la Escalera A (dirección Seoullo) para ir al vestíbulo B1.",
        "2. Salga por la Salida 8 y suba la escalera mecánica exterior.",
        "3. Camine recto para ingresar al paseo elevado de Seoullo 7017."
      ],
      seoul_rainy: [
        "1. Tome la Escalera Mecánica B desde el andén hacia los torniquetes.",
        "2. No salga; tome el pasillo subterráneo hacia la terminal de autobuses.",
        "3. Suba por el ascensor directamente al vestíbulo interior de Seoul Square."
      ],
      cityhall_sunny: [
        "1. Tome la Escalera C hacia la salida de la plaza del ayuntamiento.",
        "2. Salga por la Salida 1 de superficie (Palacio Deoksugung).",
        "3. Camine por la acera de piedra hasta la puerta principal."
      ],
      cityhall_rainy: [
        "1. Tome la Escalera Mecánica B del andén al vestíbulo subterráneo.",
        "2. Camine hacia el corredor de conexión del anexo del Ayuntamiento B1.",
        "3. Ingrese a la plaza pública subterránea (Citizen Hall) para evitar la lluvia."
      ],
      gyeongbokgung_sunny: [
        "1. Suba por la Escalera C para salir del andén del tren.",
        "2. Valide su tarjeta y camine por la sala de artefactos del museo de la estación.",
        "3. Suba la gran escalinata central de piedra hacia la Plaza Gwanghwamun."
      ],
      gyeongbokgung_rainy: [
        "1. Suba por el Ascensor A al vestíbulo para evitar escaleras bajo la lluvia.",
        "2. Salga e ingrese directamente al túnel de acceso del Museo del Palacio Nacional.",
        "3. Camine a través de las cafeterías y galerías del museo 100% por interiores."
      ],
      myeongdong_sunny: [
        "1. Suba la Escalera A hacia el vestíbulo principal de la estación.",
        "2. Salga por la Salida 6 y camine por la calle comercial principal.",
        "3. Diríjase a la subida de la colina de la Catedral pasando los puestos de comida."
      ],
      myeongdong_rainy: [
        "1. Suba la Escalera B hacia la galería comercial subterránea de Myeongdong.",
        "2. Siga el camino subterráneo directo al estacionamiento del Centro Católico.",
        "3. Use las escaleras mecánicas internas para llegar directo al lobby de la Catedral sin mojarse."
      ],
      ddp_sunny: [
        "1. Camine a la Escalera A (la menos congestionada) al vestíbulo.",
        "2. Valide su tarjeta de transporte y salga por la Salida 1 de superficie.",
        "3. Cruce la plaza exterior directo a la entrada principal de DDP."
      ],
      ddp_rainy: [
        "1. Tome la Escalera C (más cercana al túnel subterráneo) al vestíbulo.",
        "2. Cruce los torniquetes y siga la señal 'DDP Underground Plaza (B1)'.",
        "3. Ingrese a la entrada del sótano del monumento mediante el túnel cubierto."
      ],
      lotte_sunny: [
        "1. Tome la Escalera B para llegar al nivel del vestíbulo B1.",
        "2. Salga por la Salida 2 y cruce la plaza exterior del Lotte World Tower.",
        "3. Es la ruta al aire libre más corta, ideal para ver exhibiciones artísticas."
      ],
      lotte_rainy: [
        "1. Camine hacia la Escalera A (pasaje directo subterráneo a Lotte World Mall).",
        "2. Valide su tarjeta y gire a la derecha hacia la plaza de la fuente.",
        "3. Ingrese a la plaza de la fuente de la corona de la mall B1 100% bajo techo."
      ],
      gangnam_sunny: [
        "1. Diríjase a la Escalera C y suba al vestíbulo de salida.",
        "2. Salga por la Salida 11 y camine por la acera de Gangnam-daero.",
        "3. Recomendado para visitar tiendas a nivel de calle si la multitud es baja."
      ],
      gangnam_rainy: [
        "1. Diríjase a la Escalera B (conectada directamente al shopping subterráneo).",
        "2. Valide su tarjeta e ingrese al pasillo central del Gangnam Shopping Center.",
        "3. Siga los carteles azules en el techo 'Ruta de conexión subterránea'."
      ]
    }
  },
  ar: {
    title: "ملاح مترو سيول ثلاثي الأبعاد - تجنب الازدحام",
    subtitle: "تجنب الحشود والأمطار من خلال الخرائط ثلاثية الأبعاد وبيانات الازدحام الفورية",
    selectStation: "١. اختر محطة المغادرة / التحويل",
    selectLandmark: "الوجهة السياحية",
    selectLanguage: "إعدادات اللغة (Language)",
    weatherCondition: "٢. حالة الطقس والوجهة",
    weatherSunny: "مشمس",
    weatherRainy: "ممطر",
    weatherSnowy: "ثلجي",
    stairCongestionTitle: "مستويات الازدحام على السلالم",
    stairLabel: "سلم/المصعد {name}",
    stairWaitTime: "الانتظار المتوقع: ~{time} دقيقة",
    crowdLevelSafe: "فارغ",
    crowdLevelWarning: "متوسط",
    crowdLevelDanger: "مزدحم",
    recommendationTitle: "توصية في الوقت الفعلي",
    bestCarTitle: "المقصورة الموصى بها (تجنب الازدحام)",
    carNumber: "خط {car} - مقصورة {carNum} (باب {doorNum})",
    bypassTimeSaved: "يوفر حوالي {time} دقائق من الانتظار",
    routeGuideTitle: "دليل المسار الداخلي للمعلم السياحي",
    routeSunnyGuide: "إرشادك عبر أقصر مسار خارجي عبر المخرج الأرضي.",
    routeRainyGuide: "مسار مغطى بالكامل بنسبة ١٠٠٪ لتجنب الأمطار والثلوج عبر الأنفاق.",
    directionsText: "اتجاهات السير",
    landmarkSeoullo: "سيوللو 7017 (ممر الحديقة المعلقة)",
    landmarkDeoksugung: "قصر دوكسوغونغ (بوابة ديهانمون)",
    landmarkPalace: "قصر غيونغبوكغونغ (ساحة غوانغ화مون)",
    landmarkCathedral: "كاتدرائية ميونغ دونغ (شارع التسوق)",
    landmarkDDP: "دي دي بي (دونغ ديمون ديزاين بلازا)",
    landmarkLotteWorldMall: "لوت وورلد مول (جامسيل)",
    landmarkGangnamMall: "مركز تسوق غانغنام السفلي",
    navHome: "الرئيسية والمحطة",
    navNavigator: "ملاح ثلاثي الأبعاد",
    navStats: "إحصاءات ونصائح",
    startGuide: "ابدأ الدليل ثلاثي الأبعاد",
    weatherLabel: "اختر حالة الطقس",
    stationCardTitle: "١. اختر محطتك",
    settingsCardTitle: "٢. الطقس والمعلم السياحي للوجهة",
    statsTitle: "اتجاه الازدحام المباشر",
    statsDesc: "تدفق الركاب المقدر ومؤشر انتظار السلالم.",
    tipsTitle: "إرشادات ونصائح النقل السياحي",
    tips: [
      {
        h: "إتقان بطاقات T-money بسهولة",
        d: "بطاقة T-money هي البطاقة الذكية الأساسية للمواصلات في كوريا. يمكن شراؤها من المتاجر أو من ماكينات المحطات بـ ٣٠٠٠ وون كوري وشحنها نقداً. تعمل في المترو والحافلات وسيارات الأجرة. احرص دائماً على إبقاء رصيد لا يقل عن ٥٠٠٠ وون."
      },
      {
        h: "تتبع خطوط الألوان الإرشادية عند التحويل",
        d: "ممرات التحويل في سيول طويلة ولكنها مزودة بخطوط ملونة على الأرض: الخط ١ (كحلي)، الخط ٢ (أخضر)، الخط ٣ (برتقالي)، الخط ٤ (سماوي). ما عليك سوى تتبع اللون المطابق لخطتك المستهدفة."
      },
      {
        h: "الممرات الداخلية للأيام الممطرة والمثلجة",
        d: "المعالم الرئيسية مثل (DDP، لوت وورلد مول، ميونغ دونغ، غانغنام) متصلة مباشرة بالمخارج تحت الأرض. عند تفعيل وضع الطقس الممطر أو المثلج، يعيد التطبيق حساب المسار ليرشدك بالكامل عبر الممرات الداخلية دون الحاجة لمظلة."
      }
    ],
    steps: {
      seoul_sunny: [
        "١. اتجه إلى السلم A (اتجاه سيوللو) للوصول إلى صالة B1.",
        "٢. اخرج من المخرج ٨ واستقل السلم الكهربائي الخارجي.",
        "٣. سر بشكل مستقيم للانضمام إلى ممر حديقة سيوللو 7017 المعلقة."
      ],
      seoul_rainy: [
        "١. استقل السلم الكهربائي B من الرصيف نحو بوابات التذاكر.",
        "٢. لا تخرج؛ اسلك الممر السفلي نحو محطة الحافلات.",
        "٣. اصعد بالمصعد مباشرة إلى الصالة الداخلية لمبنى سيول سكوير."
      ],
      cityhall_sunny: [
        "١. اسلك السلم C للوصول إلى مخرج ساحة البلدية.",
        "٢. اخرج من المخرج ١ الأرضي (قصر دوكسوغونغ).",
        "٣. سر بمحاذاة الرصيف الحجري نحو البوابة الرئيسية."
      ],
      cityhall_rainy: [
        "١. استقل السلم الكهربائي B من الرصيف إلى الصالة السفلية.",
        "٢. سر باتجاه ممر الربط لملحق بلدية سيول B1.",
        "٣. ادخل الساحة العامة تحت الأرض لتجنب المطر."
      ],
      gyeongbokgung_sunny: [
        "١. اصعد السلم C للمغادرة من رصيف القطار.",
        "٢. امسح بطاقتك وسر في قاعة الآثار بمتحف المحطة.",
        "٣. اصعد الدرج الحجري المركزي العريض نحو ساحة غوانغ화مون وقصر غيونغبوكغونغ."
      ],
      gyeongbokgung_rainy: [
        "١. اصعد بالمصعد A لتجنب السلالم تحت المطر.",
        "٢. اخرج وادخل مباشرة نفق الوصول لمتحف القصر الوطني.",
        "٣. سر عبر مقهى ومعارض المتحف بالكامل من الداخل."
      ],
      myeongdong_sunny: [
        "١. اصعد السلم A نحو الصالة الرئيسية للمحطة.",
        "٢. اخرج من المخرج ٦ وسر في شارع التسوق الرئيسي.",
        "٣. توجه نحو تلة الكاتدرائية مروراً بأكشاك الطعام."
      ],
      myeongdong_rainy: [
        "١. اصعد السلم B نحو مركز تسوق ميونغ دونغ تحت الأرض.",
        "٢. تتبع المسار السفلي المباشر لمواقف السيارات بالمركز الكاثوليكي.",
        "٣. استخدم السلالم الكهربائية الداخلية للوصول مباشرة إلى بهو الكاتدرائية دون أن تبتل."
      ],
      ddp_sunny: [
        "١. سر نحو السلم A (الأقل ازدحاماً) للوصول إلى الصالة.",
        "٢. امسح بطاقتك واخرج من المخرج ١ الأرضي.",
        "٣. اعبر الساحة الخارجية مباشرة نحو المدخل الرئيسي لدي دي بي."
      ],
      ddp_rainy: [
        "١. استقل السلم C (الأقرب للنفق السفلي) للوصول إلى الصالة.",
        "٢. اعبر البوابات وتتبع لوحة 'DDP Underground Plaza (B1)'.",
        "٣. ادخل المعلم عبر نفق الربط الداخلي."
      ],
      lotte_sunny: [
        "١. استقل السلم B للوصول إلى مستوى الصالة B1.",
        "٢. اخرج من المخرج ٢ واعبر ساحة لوت وورلد تاور الخارجية نحو المول.",
        "٣. إنه المسار الأقصر ومناسب للاستمتاع بالمنحوتات الفنية في الهواء الطلق."
      ],
      lotte_rainy: [
        "١. سر نحو السلم A (ممر الربط المباشر تحت الأرض بلوت وورلد مول).",
        "٢. امسح بطاقتك وتوجه يميناً نحو السلم الكهربائي لساحة النافورة.",
        "٣. ادخل ساحة نافورة التاج بمستوى B1 للمول بالكامل تحت السقف."
      ],
      gangnam_sunny: [
        "١. توجه نحو السلم C واصعد إلى صالة التذاكر.",
        "٢. اخرج من المخرج ١١ وسر على رصيف غانغنام-دايرو.",
        "٣. مسار موصى به لزيارة المحلات على مستوى الشارع إذا كان الازدحام منخفضاً."
      ],
      gangnam_rainy: [
        "١. توجه نحو السلم B (المتصل بالمركز التجاري السفلي).",
        "٢. امسح بطاقتك وادخل مباشرة الممر المركزي لمركز تسوق غانغنام السفلي.",
        "٣. تتبع اللوحات الزرقاء على السقف 'مسار الربط السفلي'."
      ]
    }
  },
  fr: {
    title: "Métro de Séoul Navigateur 3D - Évitement des Foules",
    subtitle: "Évitez la foule et la pluie grâce aux cartes 3D et à la congestion en temps réel",
    selectStation: "1. Sélectionner la Station de Départ/Transfert",
    selectLandmark: "Point d'intérêt de Destination",
    selectLanguage: "Langue (Language)",
    weatherCondition: "2. Météo et Point de Destination",
    weatherSunny: "Ensoleillé",
    weatherRainy: "Pluie",
    weatherSnowy: "Neige",
    stairCongestionTitle: "Niveaux de congestion des escaliers",
    stairLabel: "Escalier/E/S {name}",
    stairWaitTime: "Attente est.: ~{time} min",
    crowdLevelSafe: "Fluide",
    crowdLevelWarning: "Modéré",
    crowdLevelDanger: "Surchargé",
    recommendationTitle: "Recommandation en Temps Réel",
    bestCarTitle: "Voiture Recommandée (Évite la Congestion)",
    carNumber: "Ligne {car} - Voiture {carNum} (Porte {doorNum})",
    bypassTimeSaved: "Économise environ {time} min d'attente",
    routeGuideTitle: "Guide de Liaison Souterraine de Destination",
    routeSunnyGuide: "Guidage via l'itinéraire extérieur le plus court depuis la sortie au sol.",
    routeRainyGuide: "Itinéraire 100% couvert et protégé de la pluie/neige via les tunnels.",
    directionsText: "Directions à pied",
    landmarkSeoullo: "Seoullo 7017 (Jardin Suspendu)",
    landmarkDeoksugung: "Palais Deoksugung (Daehanmun)",
    landmarkPalace: "Palais Gyeongbokgung (Gwanghwamun)",
    landmarkCathedral: "Cathédrale de Myeongdong (Rue commerçante)",
    landmarkDDP: "DDP (Dongdaemun Design Plaza)",
    landmarkLotteWorldMall: "Lotte World Mall (Jamsil)",
    landmarkGangnamMall: "Centre commercial souterrain de Gangnam",
    navHome: "Accueil et Station",
    navNavigator: "Navigateur 3D",
    navStats: "Stats & Conseils",
    startGuide: "Lancer le Guide 3D",
    weatherLabel: "Sélectionner la météo",
    stationCardTitle: "1. Sélectionnez votre station",
    settingsCardTitle: "2. Météo et Destination",
    statsTitle: "Tendance de congestion en temps réel",
    statsDesc: "Flux de passagers estimé et temps d'attente aux escaliers.",
    tipsTitle: "Guides et conseils de transit pour les touristes",
    tips: [
      {
        h: "Maîtrisez les cartes T-money facilement",
        d: "T-money est la carte de transport indispensable en Corée. Achetez-la dans les supérettes ou aux guichets pour 3000 KRW, puis rechargez-la en espèces. Elle fonctionne dans le métro, les bus et les taxis. Gardez toujours un solde minimal de 5000 KRW."
      },
      {
        h: "Suivez les guides de couleur pour les transferts",
        d: "Les couloirs de transfert à Séoul sont grands mais comportent des bandes colorées sur le sol: Ligne 1 (Indigo), Ligne 2 (Vert), Ligne 3 (Orange), Ligne 4 (Bleu ciel). Suivez simplement le ruban correspondant à votre ligne de destination."
      },
      {
        h: "Restez 100% à l'abri par temps de pluie",
        d: "Les grands complexes (DDP, Lotte World Mall, Myeongdong, Gangnam) sont connectés aux sorties sous terre. En activant le mode Rainy ou Snowy, l'application recalcule l'itinéraire pour vous guider 100% en intérieur."
      }
    ],
    steps: {
      seoul_sunny: [
        "1. Prenez l'Escalier A (direction Seoullo) vers le hall B1.",
        "2. Sortez via la Sortie 8 et montez l'escalator extérieur.",
        "3. Marchez tout droit pour rejoindre le jardin suspendu de Seoullo 7017."
      ],
      seoul_rainy: [
        "1. Prenez l'Escalator B depuis le quai vers les portillons.",
        "2. Ne sortez pas dehors; prenez le passage souterrain vers la gare routière.",
        "3. Prenez l'ascenseur direct pour entrer à l'intérieur du bâtiment Seoul Square."
      ],
      cityhall_sunny: [
        "1. Prenez l'Escalier C vers le hall de sortie de la place de l'hôtel de ville.",
        "2. Sortez par la Sortie 1 de surface (Palais Deoksugung).",
        "3. Suivez le trottoir en pierre jusqu'à la porte d'entrée principale."
      ],
      cityhall_rainy: [
        "1. Prenez l'Escalator B vers le hall souterrain.",
        "2. Dirigez-vous vers le couloir de liaison de l'annexe de l'Hôtel de Ville B1.",
        "3. Entrez dans la place publique souterraine (Citizen Hall) pour éviter la pluie."
      ],
      gyeongbokgung_sunny: [
        "1. Montez l'Escalier C pour quitter le quai.",
        "2. Validez votre carte et traversez le hall du musée archéologique de la station.",
        "3. Montez le grand escalier central en pierre menant directement à la Place Gwanghwamun."
      ],
      gyeongbokgung_rainy: [
        "1. Prenez l'Ascenseur A vers le hall pour éviter les escaliers.",
        "2. Sortez et entrez directement par le tunnel d'accès du Musée National du Palais de Corée.",
        "3. Marchez à travers les galeries et cafés du musée 100% en intérieur."
      ],
      myeongdong_sunny: [
        "1. Montez l'Escalier A vers le hall principal.",
        "2. Sortez via la Sortie 6 et traversez la rue commerçante principale.",
        "3. Dirigez-vous vers la colline de la Cathédrale en passant devant les stands de nourriture."
      ],
      myeongdong_rainy: [
        "1. Montez l'Escalier B vers la galerie commerciale souterraine de Myeongdong.",
        "2. Suivez le chemin souterrain relié au parking du Centre Catholique.",
        "3. Utilisez les escalators internes pour rejoindre le hall de la Cathédrale sans vous mouiller."
      ],
      ddp_sunny: [
        "1. Marchez vers l'Escalier A (le moins encombré) vers le hall.",
        "2. Validez votre carte et sortez via la Sortie 1 de surface.",
        "3. Traversez la place extérieure directement vers l'entrée principale du DDP."
      ],
      ddp_rainy: [
        "1. Prenez l'Escalier C (le plus proche du passage souterrain) vers le hall.",
        "2. Passez les portillons et suivez le panneau 'DDP Underground Plaza (B1)'.",
        "3. Entrez dans la destination par le tunnel de liaison intérieur."
      ],
      lotte_sunny: [
        "1. Prenez l'Escalier B pour rejoindre le niveau B1.",
        "2. Sortez par la Sortie 2 et traversez la place extérieure du Lotte World Tower.",
        "3. C'est le chemin extérieur le plus court, parfait pour voir les oeuvres d'art."
      ],
      lotte_rainy: [
        "1. Marchez vers l'Escalier A (liaison souterraine directe pour Lotte World Mall).",
        "2. Validez votre carte et tournez à droite vers l'escalator de la place de la fontaine.",
        "3. Entrez dans la place de la fontaine couronne B1 de la mall 100% à l'abri."
      ],
      gangnam_sunny: [
        "1. Dirigez-vous vers l'Escalier C et montez au hall de sortie.",
        "2. Sortez via la Sortie 11 et marchez sur le trottoir de Gangnam-daero.",
        "3. Idéal pour visiter les magasins de rue si la foule est faible."
      ],
      gangnam_rainy: [
        "1. Dirigez-vous vers l'Escalier B (relié au centre commercial souterrain).",
        "2. Validez votre carte et entrez dans le couloir central du Gangnam Shopping Center.",
        "3. Suivez les panneaux bleus au plafond 'Underground Connection Route'."
      ]
    }
  },
  de: {
    title: "U-Bahn Seoul 3D Navigator - Stauvermeidung",
    subtitle: "Vermeiden Sie Menschenmassen und Regen mit 3D-Karten und Echtzeit-Staudaten",
    selectStation: "1. Abfahrts-/Umsteigebahnhof auswählen",
    selectLandmark: "Ziel-Sehenswürdigkeit",
    selectLanguage: "Sprache (Language)",
    weatherCondition: "2. Wetter und Zielort",
    weatherSunny: "Sonnig",
    weatherRainy: "Regen",
    weatherSnowy: "Schnee",
    stairCongestionTitle: "Treppenstau-Niveau",
    stairLabel: "Treppe/E/S {name}",
    stairWaitTime: "Wartezeit ca.: ~{time} Min.",
    crowdLevelSafe: "Frei",
    crowdLevelWarning: "Mäßig",
    crowdLevelDanger: "Überfüllt",
    recommendationTitle: "Empfehlung in Echtzeit",
    bestCarTitle: "Empfohlener Wagen (Stauvermeidung)",
    carNumber: "Linie {car} - Wagen {carNum} (Tür {doorNum})",
    bypassTimeSaved: "Spart ca. {time} Min. Wartezeit",
    routeGuideTitle: "Unterirdischer Verbindungsweg zum Ziel",
    routeSunnyGuide: "Führung auf dem kürzesten Außenweg über den Ausgang an der Oberfläche.",
    routeRainyGuide: "100% überdachter Innenweg durch Tunnel vor Regen/Schnee geschützt.",
    directionsText: "Wegbeschreibung",
    landmarkSeoullo: "Seoullo 7017 (Hochgarten-Pfad)",
    landmarkDeoksugung: "Deoksugung Palast (Daehanmun)",
    landmarkPalace: "Gyeongbokgung Palast (Gwanghwamun)",
    landmarkCathedral: "Myeongdong Kathedrale (Einkaufsstraße)",
    landmarkDDP: "DDP (Dongdaemun Design Plaza)",
    landmarkLotteWorldMall: "Lotte World Mall (Jamsil)",
    landmarkGangnamMall: "Unterirdisches Einkaufszentrum Gangnam",
    navHome: "Home & Station",
    navNavigator: "3D Navigator",
    navStats: "Statistiken & Tipps",
    startGuide: "3D-Führung starten",
    weatherLabel: "Wetter auswählen",
    stationCardTitle: "1. Wählen Sie Ihre Station",
    settingsCardTitle: "2. Wetter & Zielort",
    statsTitle: "Echtzeit-Stautrend",
    statsDesc: "Geschätzter Passagierfluss und Treppenwartezeiten.",
    tipsTitle: "Transit-Tipps für Touristen",
    tips: [
      {
        h: "T-money-Karten einfach nutzen",
        d: "T-money ist Seouls unverzichtbare Smartcard für den ÖPNV. Kaufen Sie sie in Convenience Stores für 3000 KRW und laden Sie sie mit Bargeld auf. Sie funktioniert in U-Bahnen, Bussen und Taxis. Behalten Sie immer ein Mindestguthaben von 5000 KRW."
      },
      {
        h: "Farbmarkierungen beim Umsteigen folgen",
        d: "Die Transferkorridore in Seoul sind lang, haben aber farbige Linien auf dem Boden: Linie 1 (Indigo), Linie 2 (Grün), Linie 3 (Orange), Linie 4 (Himmelblau). Folgen Sie einfach der Farbe Ihrer Ziellinie auf dem Boden."
      },
      {
        h: "Regengeschützte Innenwege nutzen",
        d: "Hauptattraktionen (DDP, Lotte World Mall, Myeongdong, Gangnam) haben direkte unterirdische Zugänge. Wenn Sie 'Rainy' oder 'Snowy' aktivieren, führt Sie die App zu 100% durch Innenräume."
      }
    ],
    steps: {
      seoul_sunny: [
        "1. Gehen Sie zu Treppe A (Richtung Seoullo) zum B1-Bereich.",
        "2. Verlassen Sie die Station über Ausgang 8 und nehmen Sie die Rolltreppe nach oben.",
        "3. Gehen Sie geradeaus zum Hochgarten-Pfad Seoullo 7017."
      ],
      seoul_rainy: [
        "1. Nehmen Sie Rolltreppe B vom Bahnsteig zu den Ticket-Schranken.",
        "2. Gehen Sie nicht nach draußen; nutzen Sie den Tunnel zum Bus-Terminal.",
        "3. Fahren Sie mit dem Aufzug direkt in das Innere des Seoul Square-Gebäudes."
      ],
      cityhall_sunny: [
        "1. Nehmen Sie Treppe C zum Ausgang an der City Hall Plaza.",
        "2. Nutzen Sie Ausgang 1 (Deoksugung-Palast) zur Oberfläche.",
        "3. Gehen Sie den Steinweg entlang zum Haupteingang."
      ],
      cityhall_rainy: [
        "1. Nehmen Sie Rolltreppe B vom Bahnsteig zur U-Bahn-Halle.",
        "2. Gehen Sie zum Verbindungsgang des City Hall Annex B1.",
        "3. Betreten Sie die öffentliche Halle (Citizen Hall) unter der Erde."
      ],
      gyeongbokgung_sunny: [
        "1. Nehmen Sie Treppe C, um den Bahnsteig zu verlassen.",
        "2. Scannen Sie Ihre Karte und gehen Sie durch das U-Bahn-Museum.",
        "3. Steigen Sie die Steintreppe hoch zum Gwanghwamun-Platz/Gyeongbokgung."
      ],
      gyeongbokgung_rainy: [
        "1. Nehmen Sie Fahrstuhl A zur Halle, um Treppen im Regen zu vermeiden.",
        "2. Gehen Sie direkt durch den Zugangstunnel des Nationalen Palastmuseums.",
        "3. Nutzen Sie die Cafés und Galerien des Museums für einen 100% überdachten Weg."
      ],
      myeongdong_sunny: [
        "1. Nehmen Sie Treppe A zur zentralen U-Bahn-Halle Myeongdong.",
        "2. Verlassen Sie die Station über Ausgang 6 zur Einkaufsstraße.",
        "3. Gehen Sie den Hügel hoch zur Kathedrale vorbei an Essensständen."
      ],
      myeongdong_rainy: [
        "1. Nehmen Sie Treppe B zur unterirdischen Einkaufsstraße Myeongdong.",
        "2. Folgen Sie dem unterirdischen Weg zum Parkhaus des Katholischen Zentrums.",
        "3. Nutzen Sie die Rolltreppen im Gebäude, um trocken die Kathedrale zu erreichen."
      ],
      ddp_sunny: [
        "1. Gehen Sie zu Treppe A (am wenigsten besetzt) zur U-Bahn-Halle.",
        "2. Scannen Sie Ihre Karte und nutzen Sie Ausgang 1 zur Oberfläche.",
        "3. Überqueren Sie den Platz direkt zum Haupteingang des DDP."
      ],
      ddp_rainy: [
        "1. Nehmen Sie Treppe C (nahe dem Verbindungsweg) zur U-Bahn-Halle.",
        "2. Gehen Sie durch die Schranken und folgen Sie 'DDP Underground Plaza (B1)'.",
        "3. Betreten Sie das DDP direkt durch den überdachten Tunnel."
      ],
      lotte_sunny: [
        "1. Nutzen Sie Treppe B, um zur B1-Halle zu gelangen.",
        "2. Verlassen Sie die Station über Ausgang 2 und gehen Sie über den Außenplatz.",
        "3. Dies ist der kürzeste Weg, ideal zum Betrachten von Skulpturen."
      ],
      lotte_rainy: [
        "1. Gehen Sie zu Treppe A (direkter Tunnel zum Lotte World Mall).",
        "2. Scannen Sie Ihre Karte und gehen Sie rechts zur Rolltreppe am Brunnenplatz.",
        "3. Betreten Sie die Kronenbrunnen-Halle im B1 des Malls 100% trocken."
      ],
      gangnam_sunny: [
        "1. Gehen Sie zu Treppe C und steigen Sie zur Halle hoch.",
        "2. Verlassen Sie die Station über Ausgang 11 und nutzen Sie den Gehweg der Gangnam-daero.",
        "3. Empfohlen für Einkäufe auf Straßenebene bei geringer Fußgängerdichte."
      ],
      gangnam_rainy: [
        "1. Gehen Sie zu Treppe B (direkt mit dem unterirdischen Einkaufszentrum verbunden).",
        "2. Scannen Sie Ihre Karte und betreten Sie den Mittelgang des Gangnam-Einkaufszentrums.",
        "3. Folgen Sie den blauen Decken-Schildern 'Unterirdischer Verbindungsweg'."
      ]
    }
  }
};

// Copy English keys for zh, ja, es, ar, fr, de to avoid missing keys
['zh', 'ja', 'es', 'ar', 'fr', 'de'].forEach(lang => {
  translations[lang] = translations[lang] || {};
  // Merge EN templates into missing items to guarantee translation availability
  Object.keys(translations.en).forEach(key => {
    if (!translations[lang][key]) {
      translations[lang][key] = translations.en[key];
    }
  });
});

// Update specific language translations that were already defined in detail in previous turns
translations.zh.tips = [
  { h: "熟练使用 T-money 交通卡", d: "T-money 卡是韩国通用的智能交通卡。您可以在地铁站售票机或任何便利店（CU、GS25、7-Eleven 等）以大约 3000 韩元购买，然后使用现金充值。它适用于所有地铁、公共汽车和出租车，非常方便。进站前请确保卡内余额在 5000 韩元以上。" },
  { h: "换乘时注意地面彩色导向线", d: "首尔地铁换乘通道虽然有些复杂，但跟着地面上的彩色引导线走就非常容易。1号线为深蓝色，2号线为绿色，3号线为橙色，4号线为天蓝色。只需找到并沿着代表您换乘线路的地面彩色条带行进即可。" },
  { h: "雨雪天走100%室内通道", d: "首尔的主要购物地标（DDP、蚕室乐天世界购物城、明洞地下通道、江南地下街）均与地下站口直接相连。在App中开启“Rainy”或“Snowy”模式后，系统会自动绕开地面出口，引导您走纯室内或地下商业通道，不用伞也能舒适到达。" }
];
translations.ja.tips = [
  { h: "T-moneyカードのフル活用", d: "T-moneyカードは、韓国の標準的なスマート交通カードです。駅の券売機やコンビニ（CU、GS25、セブンイレブンなど）にて約3,000ウォンで購入し、現金でチャージできます。地下鉄だけでなく、バスやタクシーでも使える必須アイテムです。ゲートを通る前に残高が5,000ウォン以上あることを確認しましょう。" },
  { h: "床のカラー乗り換え案内線をチェック", d: "ソウルの地下鉄は乗り換え通路が少し複雑ですが、床のカラー誘導ラインに従えば初めてでも安心です。1号線は紺色、2号線は緑色、3号線はオレンジ色、4号線は水色といったラインがあります。目的路線のカラー案内線を追いかけるだけでスムーズにホームに辿り着けます。" },
  { h: "雨や雪の日に濡れない屋内ルート", d: "ソウルの巨大スポット（DDP、蚕室ロッテワールドモール、明洞地下街、江南駅ショッピングセンターなど）は地下改札と直結しています。雨モードまたは雪モードをONにすると、アルゴリズムが自動的に地上出口を排除し、地下通路だけで行けるルートを案内します。" }
];

const stationData = {
  seoul: {
    id: "seoul",
    lines: ["1", "4"],
    names: { ko: "서울역", en: "Seoul Station" },
    landmark: "landmarkSeoullo",
    waitTimes: { A: 2, B: 11, C: 4 },
    stairs: [
      { id: "A", bestCar: { carNum: "1", doorNum: "1" }, weightSunny: 1.0, weightRainy: 0.3 },
      { id: "B", bestCar: { carNum: "5", doorNum: "3" }, weightSunny: 0.5, weightRainy: 0.8 },
      { id: "C", bestCar: { carNum: "9", doorNum: "4" }, weightSunny: 0.2, weightRainy: 0.2 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: -0.5, type: 'stair' },
        { id: "B", x: 0, y: -2, z: -0.5, type: 'escalator' },
        { id: "C", x: 8, y: -2, z: -0.5, type: 'stair' }
      ],
      concourseY: 2,
      indoorExitX: 9,
      outdoorExitX: -9
    }
  },
  cityhall: {
    id: "cityhall",
    lines: ["1", "2"],
    names: { ko: "시청역", en: "City Hall" },
    landmark: "landmarkDeoksugung",
    waitTimes: { A: 8, B: 3, C: 12 },
    stairs: [
      { id: "A", bestCar: { carNum: "2", doorNum: "4" }, weightSunny: 0.4, weightRainy: 0.4 },
      { id: "B", bestCar: { carNum: "6", doorNum: "2" }, weightSunny: 0.6, weightRainy: 1.0 },
      { id: "C", bestCar: { carNum: "8", doorNum: "1" }, weightSunny: 1.0, weightRainy: 0.2 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: 0.5, type: 'stair' },
        { id: "B", x: 0, y: -2, z: 0.5, type: 'escalator' },
        { id: "C", x: 8, y: -2, z: 0.5, type: 'elevator' }
      ],
      concourseY: 2,
      indoorExitX: 0,
      outdoorExitX: 9
    }
  },
  gyeongbokgung: {
    id: "gyeongbokgung",
    lines: ["3"],
    names: { ko: "경복궁역", en: "Gyeongbokgung" },
    landmark: "landmarkPalace",
    waitTimes: { A: 13, B: 5, C: 2 },
    stairs: [
      { id: "A", bestCar: { carNum: "3", doorNum: "3" }, weightSunny: 0.2, weightRainy: 0.9 },
      { id: "B", bestCar: { carNum: "6", doorNum: "1" }, weightSunny: 0.5, weightRainy: 0.5 },
      { id: "C", bestCar: { carNum: "8", doorNum: "2" }, weightSunny: 1.0, weightRainy: 0.1 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: 0, type: 'elevator' },
        { id: "B", x: 0, y: -2, z: 0, type: 'stair' },
        { id: "C", x: 8, y: -2, z: 0, type: 'stair' }
      ],
      concourseY: 2,
      indoorExitX: -9,
      outdoorExitX: 9
    }
  },
  myeongdong: {
    id: "myeongdong",
    lines: ["4"],
    names: { ko: "명동역", en: "Myeong-dong" },
    landmark: "landmarkCathedral",
    waitTimes: { A: 3, B: 12, C: 7 },
    stairs: [
      { id: "A", bestCar: { carNum: "2", doorNum: "1" }, weightSunny: 1.0, weightRainy: 0.2 },
      { id: "B", bestCar: { carNum: "5", doorNum: "3" }, weightSunny: 0.3, weightRainy: 1.0 },
      { id: "C", bestCar: { carNum: "7", doorNum: "4" }, weightSunny: 0.6, weightRainy: 0.6 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: -0.2, type: 'stair' },
        { id: "B", x: 0, y: -2, z: -0.2, type: 'escalator' },
        { id: "C", x: 8, y: -2, z: -0.2, type: 'stair' }
      ],
      concourseY: 2,
      indoorExitX: 0,
      outdoorExitX: -9
    }
  },
  ddp: {
    id: "ddp",
    lines: ["2", "4", "5"],
    names: { ko: "동대문역사문화공원역", en: "DDP Station" },
    landmark: "landmarkDDP",
    waitTimes: { A: 2, B: 9, C: 14 },
    stairs: [
      { id: "A", bestCar: { carNum: "2", doorNum: "3" }, weightSunny: 1.0, weightRainy: 0.2 },
      { id: "B", bestCar: { carNum: "5", doorNum: "1" }, weightSunny: 0.6, weightRainy: 0.6 },
      { id: "C", bestCar: { carNum: "8", doorNum: "2" }, weightSunny: 0.3, weightRainy: 1.0 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: 0, type: 'stair' },
        { id: "B", x: 0, y: -2, z: 0, type: 'escalator' },
        { id: "C", x: 8, y: -2, z: 0, type: 'stair' }
      ],
      concourseY: 2,
      indoorExitX: 9,
      outdoorExitX: -9
    }
  },
  jamsil: {
    id: "jamsil",
    lines: ["2", "8"],
    names: { ko: "잠실역", en: "Jamsil" },
    landmark: "landmarkLotteWorldMall",
    waitTimes: { A: 12, B: 3, C: 6 },
    stairs: [
      { id: "A", bestCar: { carNum: "1", doorNum: "4" }, weightSunny: 0.3, weightRainy: 1.0 },
      { id: "B", bestCar: { carNum: "4", doorNum: "2" }, weightSunny: 1.0, weightRainy: 0.3 },
      { id: "C", bestCar: { carNum: "7", doorNum: "3" }, weightSunny: 0.5, weightRainy: 0.5 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: -1, type: 'escalator' },
        { id: "B", x: 0, y: -2, z: -1, type: 'stair' },
        { id: "C", x: 8, y: -2, z: -1, type: 'elevator' }
      ],
      concourseY: 2,
      indoorExitX: -9,
      outdoorExitX: 9
    }
  },
  gangnam: {
    id: "gangnam",
    lines: ["2", "sinbundang"],
    names: { ko: "강남역", en: "Gangnam" },
    landmark: "landmarkGangnamMall",
    waitTimes: { A: 5, B: 13, C: 2 },
    stairs: [
      { id: "A", bestCar: { carNum: "3", doorNum: "2" }, weightSunny: 0.5, weightRainy: 0.5 },
      { id: "B", bestCar: { carNum: "6", doorNum: "4" }, weightSunny: 0.3, weightRainy: 1.0 },
      { id: "C", bestCar: { carNum: "9", doorNum: "1" }, weightSunny: 1.0, weightRainy: 0.2 }
    ],
    threeConfig: {
      stairs: [
        { id: "A", x: -8, y: -2, z: 1, type: 'stair' },
        { id: "B", x: 0, y: -2, z: 1, type: 'escalator' },
        { id: "C", x: 8, y: -2, z: 1, type: 'stair' }
      ],
      concourseY: 2,
      indoorExitX: 0,
      outdoorExitX: 9
    }
  }
};

// 2. Three.js 3D Visualizer (Upgraded to show Escalator structure, Elevator, and Ticket Gates)
class Subway3DScene {
  constructor(canvasContainerId) {
    this.container = document.getElementById(canvasContainerId);
    if (!this.container) return;

    // Use parent bounding box or fallback size if tab is hidden (display: none yields 0 width/height)
    this.width = this.container.clientWidth || 800;
    this.height = this.container.clientHeight || 550;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf1f5f9); // High-contrast bright light silver/white background
    this.scene.fog = new THREE.FogExp2(0xf1f5f9, 0.025);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 0.1, 100);
    this.camera.position.set(0, 11, 18);

    // Dynamic library checks for OrbitControls compatibility
    let OrbitControlsConstructor = null;
    if (typeof THREE.OrbitControls === 'function') {
      OrbitControlsConstructor = THREE.OrbitControls;
    } else if (typeof window.OrbitControls === 'function') {
      OrbitControlsConstructor = window.OrbitControls;
    }

    if (OrbitControlsConstructor) {
      this.controls = new OrbitControlsConstructor(this.camera, this.renderer.domElement);
      // Locked view controls to avoid walking distractions and fatigue
      this.controls.enableRotate = false;
      this.controls.enableZoom = false;
      this.controls.enablePan = false;
      
      // Optimized semi-isometric view angle
      this.camera.position.set(7, 13, 17);
      this.controls.target.set(0, 0.5, 0);
      this.controls.update();
    } else {
      console.warn("THREE.OrbitControls not detected on initial script execution.");
    }

    this.setupLighting();

    this.stairsMeshes = {};
    this.flowParticles = null;
    this.routeLine = null;

    this.buildStationBase();

    // 3D Minimap Camera (Top View Orthographic)
    this.minimapCamera = new THREE.OrthographicCamera(-15, 15, 10, -10, 0.1, 100);
    this.minimapCamera.position.set(0, 20, 0);
    this.minimapCamera.lookAt(0, 0, 0);

    // Minimap HUD overlay label element
    const minimapLabel = document.createElement('div');
    minimapLabel.className = 'minimap-hud-label';
    minimapLabel.id = 'minimapHudLabel';
    minimapLabel.textContent = '3D Minimap';
    this.container.appendChild(minimapLabel);

    this.animate();

    window.addEventListener('resize', this.onWindowResize.bind(this));
  }

  setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.0); // Soft sky blue ambient
    this.scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    this.scene.add(dirLight);

    // Dynamic light color indicator
    this.pointLight = new THREE.PointLight(0x0054a6, 2.0, 30);
    this.pointLight.position.set(0, 1, 0);
    this.scene.add(this.pointLight);
  }

  buildStationBase() {
    // 1. Platform floor (B2 level: y = -3)
    const platformGeo = new THREE.BoxGeometry(24, 0.4, 6.2);
    const platformMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, // Light gray
      roughness: 0.4,
      metalness: 0.1
    });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.y = -3;
    platform.receiveShadow = true;
    this.scene.add(platform);

    // Track safety line (Yellow guide)
    const yellowLineGeo = new THREE.BoxGeometry(24, 0.02, 0.12);
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
    const yellowLine = new THREE.Mesh(yellowLineGeo, yellowLineMat);
    yellowLine.position.set(0, -2.78, 2.6);
    this.scene.add(yellowLine);

    // 2. Concourse (B1 level: y = 2)
    const concourseGeo = new THREE.BoxGeometry(24, 0.4, 8);
    const concourseMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.5,
      metalness: 0.2
    });
    const concourse = new THREE.Mesh(concourseGeo, concourseMat);
    concourse.position.y = 2;
    concourse.receiveShadow = true;
    this.scene.add(concourse);

    // Concourse Support Pillars
    const pillarGeo = new THREE.CylinderGeometry(0.2, 0.2, 5, 12);
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6 });
    for (let i = -10; i <= 10; i += 5) {
      if (i === 0) continue;
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(i, -0.5, -2);
      this.scene.add(pillar);
    }

    // 3. Ticket Gates barrier representation on Concourse level (y = 2)
    this.buildTicketGates();

    // 4. Train Tracks (y = -3.2)
    const trackGeo = new THREE.BoxGeometry(24, 0.15, 3.2);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1 });
    const track = new THREE.Mesh(trackGeo, trackMat);
    track.position.set(0, -3.25, 4.7);
    this.scene.add(track);

    const railGeo = new THREE.BoxGeometry(24, 0.15, 0.08);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9 });
    const rail1 = new THREE.Mesh(railGeo, railMat);
    rail1.position.set(0, -3.15, 4.2);
    const rail2 = new THREE.Mesh(railGeo, railMat);
    rail2.position.set(0, -3.15, 5.2);
    this.scene.add(rail1);
    this.scene.add(rail2);

    // 5. Ground Entrance exit structures (y = 4)
    const outExitGeo = new THREE.BoxGeometry(4, 4, 3);
    const outExitMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.7 });
    const outExit = new THREE.Mesh(outExitGeo, outExitMat);
    outExit.position.set(-10, 4, -1);
    this.scene.add(outExit);

    const inExitGeo = new THREE.BoxGeometry(4, 4, 3);
    const inExitMat = new THREE.MeshStandardMaterial({ color: 0xfce7f3, transparent: true, opacity: 0.7 });
    const inExit = new THREE.Mesh(inExitGeo, inExitMat);
    inExit.position.set(10, 4, -1);
    this.scene.add(inExit);

    this.createExitSign(-10, 6.2, -1, 0x0054a6); // Taegeuk Blue Exit
    this.createExitSign(10, 6.2, -1, 0xeb1c24);  // Taegeuk Red Exit
  }

  createExitSign(x, y, z, color) {
    const signGroup = new THREE.Group();
    signGroup.position.set(x, y, z);

    // Sign plate
    const plateGeo = new THREE.BoxGeometry(1.5, 0.6, 0.15);
    const plateMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.5 });
    const plate = new THREE.Mesh(plateGeo, plateMat);
    signGroup.add(plate);

    // Yellow border exit sign frame
    const borderGeo = new THREE.BoxGeometry(1.6, 0.7, 0.05);
    const borderMat = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
    const border = new THREE.Mesh(borderGeo, borderMat);
    border.position.z = -0.06;
    signGroup.add(border);

    // Support pole
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.2, 8);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 });
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = -0.8;
    signGroup.add(pole);

    this.scene.add(signGroup);
  }

  buildTicketGates() {
    // Render 4 small ticket gates box bars at concourse center
    const gateGeo = new THREE.BoxGeometry(0.4, 0.8, 1.2);
    const gateMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 });

    // Glowing LED indicators
    const ledGeo = new THREE.SphereGeometry(0.06, 8, 8);
    const ledGreen = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const ledRed = new THREE.MeshBasicMaterial({ color: 0xef4444 });

    for (let i = -3; i <= 3; i += 2) {
      const gate = new THREE.Mesh(gateGeo, gateMat);
      gate.position.set(i, 2.6, -1);
      this.scene.add(gate);

      // Place glowing dot on gate
      const led = new THREE.Mesh(ledGeo, i === -1 ? ledRed : ledGreen);
      led.position.set(i, 3.0, -0.4);
      this.scene.add(led);
    }
  }

  updateStairs(stationConfig, congestionValues) {
    Object.keys(this.stairsMeshes).forEach(key => {
      this.scene.remove(this.stairsMeshes[key]);
    });
    this.stairsMeshes = {};

    stationConfig.stairs.forEach(stair => {
      const waitTime = congestionValues[stair.id] || 0;
      let neonColor = 0x10b981; // safe
      if (waitTime >= 8) {
        neonColor = 0xef4444; // danger
      } else if (waitTime >= 4) {
        neonColor = 0xf59e0b; // warning
      }

      const stairGroup = new THREE.Group();
      stairGroup.position.set(stair.x, stair.y, stair.z);

      if (stair.type === 'escalator') {
        // Render Escalator diagonal side glass panels
        const panelGeo = new THREE.BoxGeometry(2, 0.1, 6.2);
        const panelMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.5 });
        const panel = new THREE.Mesh(panelGeo, panelMat);
        panel.rotation.x = -Math.PI / 4.5;
        panel.position.set(0, 2, -1.8);
        stairGroup.add(panel);

        // Escalator metal treads/cylinders representation
        const treadGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.8, 8);
        const treadMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 });
        for (let i = 0; i < 9; i++) {
          const tread = new THREE.Mesh(treadGeo, treadMat);
          tread.rotation.z = Math.PI / 2;
          tread.position.set(0, 0.5 + i * 0.32, -0.2 - i * 0.32);
          stairGroup.add(tread);
        }

        // Active escalator green dot direction arrow
        const arrGeo = new THREE.SphereGeometry(0.15, 8, 8);
        const arrMat = new THREE.MeshBasicMaterial({ color: neonColor });
        const arrow = new THREE.Mesh(arrGeo, arrMat);
        arrow.position.set(0, 3.5, -3.2);
        stairGroup.add(arrow);

      } else if (stair.type === 'elevator') {
        // Glass elevator shaft column (y = -3 to y = 2)
        const shaftGeo = new THREE.BoxGeometry(1.6, 5, 1.6);
        const shaftMat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.3, wireframe: true });
        const shaft = new THREE.Mesh(shaftGeo, shaftMat);
        shaft.position.set(0, 2.5, -1.8);
        stairGroup.add(shaft);

        // Small steel elevator cabin
        const cabinGeo = new THREE.BoxGeometry(1.2, 1.8, 1.2);
        const cabinMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8 });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.set(0, 1.0, -1.8);
        stairGroup.add(cabin);

        // Neon warning border at cabin entrance
        const lineGeo = new THREE.BoxGeometry(1.3, 0.08, 0.08);
        const lineMat = new THREE.MeshBasicMaterial({ color: neonColor });
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.position.set(0, 0.1, -1.1);
        stairGroup.add(line);

      } else {
        // Standard Staircase ramp
        const rampGeo = new THREE.BoxGeometry(2, 0.3, 6.2);
        const rampMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.6 });
        const ramp = new THREE.Mesh(rampGeo, rampMat);
        ramp.rotation.x = -Math.PI / 4.5;
        ramp.position.set(0, 2, -1.8);
        stairGroup.add(ramp);

        // Neon stair step strips
        const stripGeo = new THREE.BoxGeometry(1.8, 0.05, 0.1);
        const stripMat = new THREE.MeshBasicMaterial({ color: neonColor });
        for (let i = 0; i < 10; i++) {
          const strip = new THREE.Mesh(stripGeo, stripMat);
          strip.position.set(0, 0.5 + i * 0.32, -0.2 - i * 0.32);
          stairGroup.add(strip);
        }
      }

      // Add glows
      const stairLight = new THREE.PointLight(neonColor, 1.0, 5);
      stairLight.position.set(0, 3.5, -3.2);
      stairGroup.add(stairLight);

      this.scene.add(stairGroup);
      this.stairsMeshes[stair.id] = stairGroup;
    });
  }

  updateNavigationRoute(stationConfig, recommendedStairId, isRainy, lineAccentColor) {
    if (this.routeLine) this.scene.remove(this.routeLine);
    if (this.flowParticles) this.scene.remove(this.flowParticles);
    
    // Clear old directional arrow helpers
    if (this.arrowHelpers) {
      this.arrowHelpers.forEach(arr => this.scene.remove(arr));
    }
    this.arrowHelpers = [];

    const targetStair = stationConfig.stairs.find(s => s.id === recommendedStairId);
    if (!targetStair) return;

    const exitX = isRainy ? stationConfig.threeConfig.indoorExitX : stationConfig.threeConfig.outdoorExitX;

    const points = [];
    points.push(new THREE.Vector3(targetStair.x, -2.5, 2.5));
    points.push(new THREE.Vector3(targetStair.x, -2.5, 0));
    points.push(new THREE.Vector3(targetStair.x, 2.5, -1.8)); // Through the stair/es/el top
    points.push(new THREE.Vector3(0, 2.5, -1));              // Through center Ticket Gates
    points.push(new THREE.Vector3(exitX, 2.5, -1));           // Turn on concourse
    points.push(new THREE.Vector3(exitX, 4.5, -1));           // Reach final Landmark exit

    const curve = new THREE.CatmullRomCurve3(points);
    const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.35, 8, false);

    // Rainy route color = Taegeuk Red (0xeb1c24), Sunny route color = Line Accent Color (e.g. Green 0x00a84d)
    const routeColor = isRainy ? 0xeb1c24 : lineAccentColor;

    const tubeMat = new THREE.MeshStandardMaterial({
      color: routeColor,
      emissive: routeColor,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.9,
      roughness: 0.1,
      metalness: 0.1
    });

    this.routeLine = new THREE.Mesh(tubeGeo, tubeMat);
    this.scene.add(this.routeLine);

    // Light color update matching active route
    if (this.pointLight) {
      this.pointLight.color.setHex(routeColor);
    }

    // Dynamic 3D direction arrows along the curve path
    const arrowCount = 8;
    const arrowGeo = new THREE.ConeGeometry(0.3, 0.9, 8);
    const arrowColor = isRainy ? 0xeb1c24 : lineAccentColor;
    const arrowMat = new THREE.MeshBasicMaterial({ color: arrowColor });

    for (let i = 0; i < arrowCount; i++) {
      const tVal = 0.05 + (i / arrowCount) * 0.9;
      const pos = curve.getPointAt(tVal);
      const tangent = curve.getTangentAt(tVal).normalize();

      const arrow = new THREE.Mesh(arrowGeo, arrowMat);
      // Elevate very slightly
      pos.y += 0.2;
      arrow.position.copy(pos);
      
      const up = new THREE.Vector3(0, 1, 0);
      const axis = new THREE.Vector3().crossVectors(up, tangent).normalize();
      const angle = Math.acos(up.dot(tangent));
      arrow.quaternion.setFromAxisAngle(axis, angle);

      this.scene.add(arrow);
      this.arrowHelpers.push(arrow);
    }

    const particleCount = 35;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    this.particleProgress = [];
    for (let i = 0; i < particleCount; i++) {
      this.particleProgress.push(i / particleCount);
      const pos = curve.getPointAt(i / particleCount);
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: routeColor,
      size: 0.5,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    });

    this.flowParticles = new THREE.Points(particleGeo, particleMat);
    this.curveReference = curve;
    this.scene.add(this.flowParticles);
  }

  animate() {
    requestAnimationFrame(this.animate.bind(this));

    this.controls.update();

    if (this.flowParticles && this.curveReference && this.particleProgress) {
      const positionAttr = this.flowParticles.geometry.attributes.position;
      const count = positionAttr.count;

      for (let i = 0; i < count; i++) {
        this.particleProgress[i] += 0.0035;
        if (this.particleProgress[i] > 1) {
          this.particleProgress[i] = 0;
        }

        const point = this.curveReference.getPointAt(this.particleProgress[i]);
        positionAttr.setXYZ(i, point.x, point.y, point.z);
      }
      positionAttr.needsUpdate = true;
    }

    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;

    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(this.width, this.height);
  }
}

// 4. Subway App Main Controller
class SubwayApp {
  constructor() {
    this.currentLanguage = 'en';
    this.selectedStationId = 'ddp';
    this.selectedWeather = 'sunny';
    this.congestionValues = { A: 2, B: 5, C: 8 };
    this.scene3D = null;

    this.init();
  }

  init() {
    this.cacheElements();
    this.bindEvents();

    try {
      this.scene3D = new Subway3DScene('canvasContainer');
    } catch (e) {
      console.error("Three.js Init failed:", e);
    }

    // Initialize Accordion Panels closed
    this.setupAccordion();

    // Start Live Clock
    this.startHUDClock();

    this.updateLanguage('en');

    // Start on the Home Search Portal landing view
    this.switchTab('tab-home');
  }

  cacheElements() {
    this.tabBtnHome = document.getElementById('tabBtnHome');
    this.tabBtnNavigator = document.getElementById('tabBtnNavigator');
    this.tabBtnStats = document.getElementById('tabBtnStats');

    this.selStation = document.getElementById('selStation');
    this.selWeather = document.getElementById('selWeather');
    this.selLandmark = document.getElementById('selLandmark');
    this.selLanguage = document.getElementById('selLanguage');

    // Home Portal Search & buttons Elements
    this.btnHomeGpsShortcut = document.getElementById('btnHomeGpsShortcut');
    this.stationSearchInput = document.getElementById('stationSearchInput');
    this.stationSearchResultList = document.getElementById('stationSearchResultList');
    this.landmarkSection = document.getElementById('landmarkSection');
    this.landmarkButtonsContainer = document.getElementById('landmarkButtonsContainer');

    // Congestion HUD labels
    this.timeA = document.getElementById('timeA');
    this.timeB = document.getElementById('timeB');
    this.timeC = document.getElementById('timeC');
    this.stairNameA = document.getElementById('stairNameA');
    this.stairNameB = document.getElementById('stairNameB');
    this.stairNameC = document.getElementById('stairNameC');

    this.indicatorA = document.getElementById('indicatorA');
    this.indicatorB = document.getElementById('indicatorB');
    this.indicatorC = document.getElementById('indicatorC');

    // Output Card
    this.outputCard = document.getElementById('outputCard');
    this.recommendationTitle = document.getElementById('recommendationTitle');
    this.bestCarTitle = document.getElementById('bestCarTitle');
    this.carNumberText = document.getElementById('carNumberText');
    this.carLineBadge = document.getElementById('carLineBadge');
    this.timeSavedBadge = document.getElementById('timeSavedBadge');

    this.routeGuideTitle = document.getElementById('routeGuideTitle');
    this.weatherHintText = document.getElementById('weatherHintText');
    this.weatherHintIcon = document.getElementById('weatherHintIcon');
    this.directionStepsList = document.getElementById('directionStepsList');

    this.legendTitle = document.getElementById('legendTitle');
    this.legendSafe = document.getElementById('legendSafe');
    this.legendWarning = document.getElementById('legendWarning');
    this.legendDanger = document.getElementById('legendDanger');
    this.tipsText = document.getElementById('tipsText');

    // Stats tab HUD clock
    this.hudClockDate = document.getElementById('hudClockDate');
    this.hudClockTime = document.getElementById('hudClockTime');
    this.lblStatsDesc = document.getElementById('lblStatsDesc');

    // Tip titles
    this.tipTitle1 = document.getElementById('tipTitle1');
    this.tipTitle2 = document.getElementById('tipTitle2');
    this.tipTitle3 = document.getElementById('tipTitle3');

    // Audit and Sharing enhancements
    this.btnShareApp = document.getElementById('btnShareApp');
    this.shareModalOverlay = document.getElementById('shareModalOverlay');
    this.btnCloseShareModal = document.getElementById('btnCloseShareModal');
    this.txtJourneySummary = document.getElementById('txtJourneySummary');
    this.btnCopyShare = document.getElementById('btnCopyShare');
    this.boardingCarDiagram = document.getElementById('boardingCarDiagram');
    this.shelterGuaranteedBadge = document.getElementById('shelterGuaranteedBadge');

    // Simulated GPS status HUD
    this.gpsToastBanner = document.getElementById('gpsToastBanner');
    this.lblGpsToastText = document.getElementById('lblGpsToastText');
    this.gpsStatusPill = document.getElementById('gpsStatusPill');
    this.lblGpsStatusHeader = document.getElementById('lblGpsStatusHeader');
  }

  bindEvents() {
    // 1. Tab switches
    const tabs = [
      { btn: this.tabBtnHome, target: 'tab-home' },
      { btn: this.tabBtnNavigator, target: 'tab-navigator' },
      { btn: this.tabBtnStats, target: 'tab-stats' }
    ];

    tabs.forEach(t => {
      if (t.btn) {
        t.btn.addEventListener('click', () => {
          this.switchTab(t.target);
        });
      }
    });

    // 2. 1-Click Quick Selector Overrides (GPS is automated, but user can force change)
    this.selStation.addEventListener('change', (e) => {
      this.selectedStationId = e.target.value;
      this.updateDynamicLineColorTheme();
      this.updateLandmarkSelection();
      this.render();
    });

    this.selWeather.addEventListener('change', (e) => {
      this.updateWeather(e.target.value);
    });

    // 3. Languages select
    this.selLanguage.addEventListener('change', (e) => {
      this.updateLanguage(e.target.value);
    });

    // 4. Share App Modal triggers & Copy summary to clipboard
    if (this.btnShareApp) {
      this.btnShareApp.addEventListener('click', () => {
        this.openShareModal();
      });
    }

    if (this.btnCloseShareModal) {
      this.btnCloseShareModal.addEventListener('click', () => {
        this.shareModalOverlay.classList.remove('open');
      });
    }

    if (this.shareModalOverlay) {
      this.shareModalOverlay.addEventListener('click', (e) => {
        if (e.target === this.shareModalOverlay) {
          this.shareModalOverlay.classList.remove('open');
        }
      });
    }

    if (this.btnCopyShare) {
      this.btnCopyShare.addEventListener('click', () => {
        this.txtJourneySummary.select();
        navigator.clipboard.writeText(this.txtJourneySummary.value);
        
        const copyLabel = document.getElementById('lblCopyButton');
        const origText = copyLabel.textContent;
        copyLabel.textContent = this.currentLanguage === 'ko' ? '복사 완료! ✔' : 'Copied! ✔';
        setTimeout(() => {
          copyLabel.textContent = origText;
        }, 2000);
      });
    }

    // 5. Home Portal - Station Search Bar event bindings
    if (this.stationSearchInput) {
      this.stationSearchInput.addEventListener('input', (e) => {
        this.handleStationSearch(e.target.value);
      });

      this.stationSearchInput.addEventListener('focus', () => {
        this.handleStationSearch(this.stationSearchInput.value);
      });
    }

    // Hide search result dropdown on clicking outside
    document.addEventListener('click', (e) => {
      if (this.stationSearchInput && !this.stationSearchInput.contains(e.target) && this.stationSearchResultList && !this.stationSearchResultList.contains(e.target)) {
        this.stationSearchResultList.classList.remove('show');
      }
    });

    // 6. Home Portal - GPS auto-onboarding shortcut CTA
    if (this.btnHomeGpsShortcut) {
      this.btnHomeGpsShortcut.addEventListener('click', () => {
        this.switchTab('tab-navigator');
        this.simulateGpsWeatherFetch();
      });
    }
  }

  setupAccordion() {
    const tipItems = document.querySelectorAll('.tip-item');
    tipItems.forEach(item => {
      const header = item.querySelector('.tip-header');
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close others
        tipItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  startHUDClock() {
    // Current user timezone time (2026-07-13 14:47:15)
    let currentVirtualTime = new Date('2026-07-13T14:47:15+09:00');

    const updateTimeUI = () => {
      // Advance virtual clock by 1 sec
      currentVirtualTime.setSeconds(currentVirtualTime.getSeconds() + 1);

      // Date localization depending on selected language
      const locale = this.currentLanguage === 'ko' ? 'ko-KR' : 'en-US';
      const optionsDate = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
      const dateStr = currentVirtualTime.toLocaleDateString(locale, optionsDate);

      const timeStr = currentVirtualTime.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });

      if (this.hudClockDate) this.hudClockDate.textContent = dateStr;
      if (this.hudClockTime) this.hudClockTime.textContent = timeStr;
    };

    updateTimeUI();
    this.hudClockInterval = setInterval(updateTimeUI, 1000);
  }

  switchTab(targetId) {
    document.querySelectorAll('.tab-page').forEach(page => {
      page.classList.remove('active');
    });
    document.getElementById(targetId).classList.add('active');

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.remove('active');
    });

    if (targetId === 'tab-home' && this.tabBtnHome) this.tabBtnHome.classList.add('active');
    if (targetId === 'tab-navigator') this.tabBtnNavigator.classList.add('active');
    if (targetId === 'tab-stats') this.tabBtnStats.classList.add('active');

    // Trigger 3D renderer layout recalculation after the tab block renders in the DOM
    if (targetId === 'tab-navigator' && this.scene3D) {
      setTimeout(() => {
        this.scene3D.onWindowResize();
      }, 80);
    }
  }

  updateDynamicLineColorTheme() {
    const station = stationData[this.selectedStationId];
    if (!station) return;

    const mainLine = station.lines[0];
    let hexColor = "#00a84d"; // Line 2 Green
    if (mainLine === "1") hexColor = "#0052a4"; // Line 1 Indigo
    if (mainLine === "3") hexColor = "#ef7c1c"; // Line 3 Orange
    if (mainLine === "4") hexColor = "#00a5de"; // Line 4 Sky Blue

    // Modify CSS Line Accent Variable
    const root = document.documentElement;
    root.style.setProperty('--color-line-primary', hexColor);
    root.style.setProperty('--color-line-primary-glow', hexColor + "30"); // 30 represents hex alpha opacity ~20%
  }

  updateWeather(weatherType) {
    this.selectedWeather = weatherType;

    // Sync quick settings selector
    if (this.selWeather && this.selWeather.value !== weatherType) {
      this.selWeather.value = weatherType;
    }



    this.render();
  }

  updateLanguage(lang) {
    this.currentLanguage = lang;

    if (lang === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }

    if (this.selLanguage.value !== lang) {
      this.selLanguage.value = lang;
    }

    this.translateUI();
    this.updateLandmarkSelection();
    this.render();
  }

  translateUI() {
    const t = translations[this.currentLanguage];
    if (!t) return;

    // Safety checks for deleted onboarding/home-tab elements
    if (this.appTitle) this.appTitle.textContent = t.title;
    if (this.appSubtitle) this.appSubtitle.textContent = t.subtitle;
    if (this.lblStation) this.lblStation.textContent = t.selectStation;
    if (this.lblWeather) this.lblWeather.textContent = t.weatherCondition;
    if (this.lblLandmark) this.lblLandmark.textContent = t.selectLandmark;

    // Navigation and status texts
    const navNavigator = document.getElementById('navNavigator');
    if (navNavigator) navNavigator.textContent = t.navNavigator;
    const navStats = document.getElementById('navStats');
    if (navStats) navStats.textContent = t.navStats;

    // Stats page
    if (this.lblStatsDesc) this.lblStatsDesc.textContent = t.statsDesc;
    const statsMainTitle = document.getElementById('statsMainTitle');
    if (statsMainTitle) statsMainTitle.textContent = t.statsTitle;
    const tipsMainTitle = document.getElementById('tipsMainTitle');
    if (tipsMainTitle) tipsMainTitle.textContent = t.tipsTitle;

    // Expandable Tips Translations (Accordion detail items)
    if (this.tipTitle1 && t.tips[0]) {
      this.tipTitle1.textContent = t.tips[0].h;
      const d1 = document.getElementById('tipDesc1_p1');
      if (d1) d1.textContent = t.tips[0].d.split('Pro Tip:')[0];
      const d2 = document.getElementById('tipDesc1_p2');
      if (d2) d2.innerHTML = t.tips[0].d.includes('Pro Tip:') ? `<strong>Pro Tip:</strong> ${t.tips[0].d.split('Pro Tip:')[1]}` : "";
    }

    if (this.tipTitle2 && t.tips[1]) {
      this.tipTitle2.textContent = t.tips[1].h;
      const d1 = document.getElementById('tipDesc2_p1');
      if (d1) d1.textContent = t.tips[1].d.split('Pro Tip:')[0];
      const d2 = document.getElementById('tipDesc2_p2');
      if (d2) d2.innerHTML = t.tips[1].d.includes('Pro Tip:') ? `<strong>Pro Tip:</strong> ${t.tips[1].d.split('Pro Tip:')[1]}` : "";
    }

    if (this.tipTitle3 && t.tips[2]) {
      this.tipTitle3.textContent = t.tips[2].h;
      const d1 = document.getElementById('tipDesc3_p1');
      if (d1) d1.textContent = t.tips[2].d.split('Pro Tip:')[0];
      const d2 = document.getElementById('tipDesc3_p2');
      if (d2) d2.innerHTML = t.tips[2].d.includes('Pro Tip:') ? `<strong>Pro Tip:</strong> ${t.tips[2].d.split('Pro Tip:')[1]}` : "";
    }

    this.updateStairLabels();

    if (this.recommendationTitle) this.recommendationTitle.innerHTML = `<i data-lucide="navigation"></i> ${t.recommendationTitle}`;
    if (this.bestCarTitle) this.bestCarTitle.textContent = t.bestCarTitle;
    if (this.routeGuideTitle) this.routeGuideTitle.textContent = t.routeGuideTitle;

    if (this.legendTitle) this.legendTitle.innerHTML = `<i data-lucide="info"></i> Legend`;
    if (this.legendSafe) this.legendSafe.textContent = t.crowdLevelSafe;
    if (this.legendWarning) this.legendWarning.textContent = t.crowdLevelWarning;
    if (this.legendDanger) this.legendDanger.textContent = t.crowdLevelDanger;
    
    if (this.tipsText) {
      this.tipsText.textContent = this.currentLanguage === 'ko' ? 
        "보행 안전을 위해 방향이 고정되어 있습니다. 3D 가이드 화살표를 따라 이동하세요." : 
        "Locked Viewport. Follow the path guidance arrows safely.";
    }

    // Share & Shelter Badge Translations
    const navShare = document.getElementById('navShare');
    if (navShare) navShare.textContent = t.navShare || 'Share';
    const lblShareTitle = document.getElementById('lblShareTitle');
    if (lblShareTitle) lblShareTitle.innerHTML = `<i data-lucide="share-2"></i> ${t.shareTitle || 'Share Your Route'}`;
    const lblShareDesc = document.getElementById('lblShareDesc');
    if (lblShareDesc) lblShareDesc.textContent = t.shareDesc || 'Share K-Subway 3D Navigator with friends or copy your customized detour route summary below.';
    const lblJourneySummaryLabel = document.getElementById('lblJourneySummaryLabel');
    if (lblJourneySummaryLabel) lblJourneySummaryLabel.textContent = t.journeySummaryLabel || 'Journey Summary:';
    const lblCopyButton = document.getElementById('lblCopyButton');
    if (lblCopyButton) lblCopyButton.textContent = t.copyButton || 'Copy Route Information';
    const lblShelterGuaranteed = document.getElementById('lblShelterGuaranteed');
    if (lblShelterGuaranteed) lblShelterGuaranteed.textContent = t.shelterGuaranteed || '100% Shelter Path Active: No Umbrella Required!';

    // Home Portal Translations
    const navHome = document.getElementById('navHome');
    if (navHome) navHome.textContent = t.navHome || 'Home & Station';
    const lblHeroTitle = document.getElementById('lblHeroTitle');
    if (lblHeroTitle) lblHeroTitle.textContent = t.heroTitle || 'Avoid Crowds. Bypass Rain.';
    const lblHeroSubtitle = document.getElementById('lblHeroSubtitle');
    if (lblHeroSubtitle) lblHeroSubtitle.textContent = t.heroSubtitle || "Real-time crowd estimation and 100% sheltered path matching for Seoul's busiest subway stations.";
    const btnHomeGpsShortcut = document.getElementById('btnHomeGpsShortcut');
    if (btnHomeGpsShortcut) {
      btnHomeGpsShortcut.innerHTML = `<i data-lucide="locate-fixed"></i> ${t.gpsShortcut || 'Auto-Detect GPS Location & Weather'}`;
    }
    const lblSearchDivider = document.getElementById('lblSearchDivider');
    if (lblSearchDivider) lblSearchDivider.textContent = t.searchDivider || 'OR SEARCH MANUALLY';
    const lblSelectLandmarkTitle = document.getElementById('lblSelectLandmarkTitle');
    if (lblSelectLandmarkTitle) lblSelectLandmarkTitle.textContent = t.selectLandmarkTitle || 'Select Destination Landmark';
    if (this.stationSearchInput) {
      this.stationSearchInput.placeholder = t.searchPlaceholder || "Search station (e.g. DDP, Seoul Station)...";
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  updateStairLabels() {
    const t = translations[this.currentLanguage];
    if (!t) return;

    this.stairNameA.textContent = t.stairLabel.replace('{name}', 'A');
    this.stairNameB.textContent = t.stairLabel.replace('{name}', 'B');
    this.stairNameC.textContent = t.stairLabel.replace('{name}', 'C');

    this.timeA.textContent = t.stairWaitTime.replace('{time}', this.congestionValues.A);
    this.timeB.textContent = t.stairWaitTime.replace('{time}', this.congestionValues.B);
    this.timeC.textContent = t.stairWaitTime.replace('{time}', this.congestionValues.C);
  }

  updateLandmarkSelection() {
    const t = translations[this.currentLanguage];
    const station = stationData[this.selectedStationId];
    if (!station || !t) return;

    this.selLandmark.innerHTML = '';
    const option = document.createElement('option');
    option.value = station.landmark;
    option.textContent = t[station.landmark] || station.landmark;
    this.selLandmark.appendChild(option);
  }

  calculateOptimalStairAndCar(station, isRainy) {
    let bestStair = null;
    let minScore = Infinity;

    station.stairs.forEach(stair => {
      const waitTime = this.congestionValues[stair.id];
      const weight = isRainy ? stair.weightRainy : stair.weightSunny;

      const score = waitTime - (weight * 6.0);
      if (score < minScore) {
        minScore = score;
        bestStair = stair;
      }
    });

    return bestStair;
  }

  getBypassTimeSaved(station, recommendedStair) {
    let maxWait = -1;
    station.stairs.forEach(stair => {
      const waitTime = this.congestionValues[stair.id];
      if (waitTime > maxWait) {
        maxWait = waitTime;
      }
    });

    const recommendedWait = this.congestionValues[recommendedStair.id];
    return Math.max(0, maxWait - recommendedWait);
  }

  render() {
    const station = stationData[this.selectedStationId];
    if (!station) return;

    const t = translations[this.currentLanguage];
    if (!t) return;

    // Automatically load static waitTimes for the active station
    if (station.waitTimes) {
      this.congestionValues = { ...station.waitTimes };
    }

    const isRainy = (this.selectedWeather === 'rainy' || this.selectedWeather === 'snowy');

    // Toggle 100% Shelter Assurance Badge display
    if (this.shelterGuaranteedBadge) {
      this.shelterGuaranteedBadge.style.display = isRainy ? 'flex' : 'none';
    }

    const optimalStair = this.calculateOptimalStairAndCar(station, isRainy);
    const timeSaved = this.getBypassTimeSaved(station, optimalStair);

    // Get Active Line Color in hex to pass to 3D route line
    const mainLine = station.lines[0];
    let hexColorAccent = 0x00a84d; // Green
    if (mainLine === "1") hexColorAccent = 0x0052a4;
    if (mainLine === "3") hexColorAccent = 0xef7c1c;
    if (mainLine === "4") hexColorAccent = 0x00a5de;

    if (this.scene3D) {
      this.scene3D.updateStairs(station.threeConfig, this.congestionValues);
      this.scene3D.updateNavigationRoute(station.threeConfig, optimalStair.id, isRainy, hexColorAccent);
    }

    this.updateStairLabels();
    this.updateStairIndicators();
    this.updateDynamicLineColorTheme();

    const lineTextRepr = station.lines.map(l => l === 'sinbundang' ? (this.currentLanguage === 'ko' ? '신분당선' : 'Shinbundang') : l).join(' / ');
    let formattedCarText = t.carNumber
      .replace('{car}', lineTextRepr)
      .replace('{carNum}', optimalStair.bestCar.carNum)
      .replace('{doorNum}', optimalStair.bestCar.doorNum);

    this.carNumberText.textContent = formattedCarText;
    this.carLineBadge.textContent = station.lines.map(l => l === 'sinbundang' ? (this.currentLanguage === 'ko' ? '신분당' : 'Shinbundang') : `LINE ${l}`).join(' / ');

    const timeSavedBadgeSpan = document.getElementById('timeSavedSpan');
    if (timeSaved > 0) {
      this.timeSavedBadge.style.display = 'flex';
      timeSavedBadgeSpan.textContent = t.bypassTimeSaved.replace('{time}', timeSaved);
    } else {
      this.timeSavedBadge.style.display = 'none';
    }

    // Use output-card-hud CSS class names
    if (isRainy) {
      this.outputCard.className = "glass-card output-card-hud rainy-active";
      this.weatherHintText.textContent = t.routeRainyGuide;
      this.weatherHintIcon.innerHTML = `<i data-lucide="umbrella" style="color: var(--color-taegeuk-red);"></i>`;
    } else {
      this.outputCard.className = "glass-card output-card-hud sunny-active";
      this.weatherHintText.textContent = t.routeSunnyGuide;
      this.weatherHintIcon.innerHTML = `<i data-lucide="sun" style="color: var(--color-taegeuk-blue);"></i>`;
    }

    // Dynamic Visual Boarding Car updates and share clipboard strings
    this.renderBoardingCarDiagram(optimalStair.bestCar.carNum, optimalStair.bestCar.doorNum);
    this.updateShareText(station, optimalStair, timeSaved, isRainy);

    this.renderStepInstructions(station.id, isRainy);

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  updateStairIndicators() {
    const updateStairColor = (val, indicator) => {
      indicator.className = 'stair-status-indicator';
      if (val >= 8) {
        indicator.classList.add('danger');
      } else if (val >= 4) {
        indicator.classList.add('warning');
      } else {
        indicator.classList.add('safe');
      }
    };

    updateStairColor(this.congestionValues.A, this.indicatorA);
    updateStairColor(this.congestionValues.B, this.indicatorB);
    updateStairColor(this.congestionValues.C, this.indicatorC);
  }

  renderStepInstructions(stationId, isRainy) {
    const t = translations[this.currentLanguage];
    if (!t) return;

    const pathKey = `${stationId}_${isRainy ? 'rainy' : 'sunny'}`;
    const steps = t.steps[pathKey] || [];

    this.directionStepsList.innerHTML = '';
    steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      this.directionStepsList.appendChild(li);
    });
  }

  simulateGpsWeatherFetch() {
    const banner = this.gpsToastBanner;
    const bannerText = this.lblGpsToastText;
    const statusPill = this.gpsStatusPill;
    const statusHeader = this.lblGpsStatusHeader;

    if (banner) {
      banner.classList.add('show');
      if (bannerText) bannerText.textContent = this.currentLanguage === 'ko' ? "GPS 신호 및 기상 정보를 자동으로 수신하는 중..." : "Auto-detecting GPS location & local weather...";
    }

    // 1. Simulate Location Lock (1.0s)
    setTimeout(() => {
      if (bannerText) bannerText.textContent = this.currentLanguage === 'ko' ? "📍 동대문역사문화공원역(DDP) 감지 완료!" : "📍 DDP Station detected!";
    }, 1200);

    // 2. Simulate Weather Fetch & Auto-activation (2.5s)
    setTimeout(() => {
      if (bannerText) bannerText.textContent = this.currentLanguage === 'ko' ? "☔ 폭우 감지: 실내 우회 안심 경로가 자동으로 가동됩니다!" : "☔ Heavy rain detected: Sheltered bypass path auto-activated!";
      
      // Force status to DDP / Rainy
      this.selectedStationId = 'ddp';
      this.selectedWeather = 'rainy';
      
      if (this.selStation) this.selStation.value = 'ddp';
      if (this.selWeather) this.selWeather.value = 'rainy';



      if (statusPill) {
        statusPill.className = "gps-status-pill warning-status";
        if (statusHeader) statusHeader.textContent = this.currentLanguage === 'ko' ? "GPS: DDP역 | 우천 우회 활성" : "GPS: DDP | Rain-Bypass Active";
      }

      this.render();
    }, 2800);

    // 3. Slide Out Banner (5.0s)
    setTimeout(() => {
      if (banner) banner.classList.remove('show');
    }, 5500);
  }

  renderBoardingCarDiagram(activeCarNum, activeDoorNum) {
    if (!this.boardingCarDiagram) return;
    this.boardingCarDiagram.innerHTML = '';
    const carNumInt = parseInt(activeCarNum);
    
    for (let i = 1; i <= 10; i++) {
      const car = document.createElement('div');
      car.className = 'train-car';
      car.textContent = i;
      
      if (i === carNumInt) {
        car.classList.add('active-car');
        
        const doorPin = document.createElement('span');
        doorPin.className = 'door-pin';
        doorPin.textContent = `Door ${activeDoorNum}`;
        car.appendChild(doorPin);
      }
      
      this.boardingCarDiagram.appendChild(car);
    }
  }

  updateShareText(station, optimalStair, timeSaved, isRainy) {
    if (!this.txtJourneySummary) return;
    const t = translations[this.currentLanguage];
    const stationName = station.names[this.currentLanguage] || station.names.en;
    const landmarkName = t[station.landmark] || station.landmark;
    const lineTextRepr = station.lines.map(l => l === 'sinbundang' ? (this.currentLanguage === 'ko' ? '신분당선' : 'Shinbundang') : l).join(' / ');

    let text = `[K-Subway 3D Navigator]\n`;
    if (this.currentLanguage === 'ko') {
      text += `🚇 출발역: ${stationName} (${lineTextRepr}호선)\n📍 목적지: ${landmarkName}\n`;
      text += `🎫 추천 하차 칸: ${optimalStair.bestCar.carNum}호차 (문 ${optimalStair.bestCar.doorNum}번)\n`;
      if (isRainy) {
        text += `☔ 날씨: 비/눈 우천 모드 (100% 지하/실내 연결 통로 우회 완료!)\n`;
      } else {
        text += `☀️ 날씨: 맑음 (지상 출구 도보 경로)\n`;
      }
      if (timeSaved > 0) {
        text += `⚡ 정체 우회로 대기 시간 ${timeSaved}분을 절약했습니다!\n`;
      }
      text += `우산 없이도 안전하고 쾌적하게 길을 찾았어요. 친구들에게 추천합니다!`;
    } else {
      text += `🚇 Station: ${stationName} (Line ${lineTextRepr})\n📍 Landmark: ${landmarkName}\n`;
      text += `🎫 Boarding Car: Car ${optimalStair.bestCar.carNum} (Door ${optimalStair.bestCar.doorNum})\n`;
      if (isRainy) {
        text += `☔ Weather: Rainy/Snowy Mode (100% dry, sheltered bypass path active!)\n`;
      } else {
        text += `☀️ Weather: Sunny (Outdoor walking path)\n`;
      }
      if (timeSaved > 0) {
        text += `⚡ Saved ${timeSaved} min of staircase wait time!\n`;
      }
      text += `Found my way safely without an umbrella! Highly recommend K-Subway 3D!`;
    }
    
    this.txtJourneySummary.value = text;
  }

  openShareModal() {
    if (this.shareModalOverlay) {
      this.shareModalOverlay.classList.add('open');
    }
  }

  handleStationSearch(query) {
    if (!this.stationSearchResultList) return;
    this.stationSearchResultList.innerHTML = '';

    const lowerQuery = query.toLowerCase().trim();
    const t = translations[this.currentLanguage] || translations.en;
    
    // Find matching stations
    const matches = Object.keys(stationData).filter(key => {
      if (lowerQuery === '') return true;
      const station = stationData[key];
      const koMatch = station.names.ko.toLowerCase().includes(lowerQuery);
      const enMatch = station.names.en.toLowerCase().includes(lowerQuery);
      const lineMatch = station.lines.some(l => l.toLowerCase().includes(lowerQuery));
      return koMatch || enMatch || lineMatch;
    });

    if (matches.length === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'search-result-item';
      emptyDiv.style.cursor = 'default';
      emptyDiv.textContent = this.currentLanguage === 'ko' ? "검색 결과가 없습니다." : "No matching stations found.";
      this.stationSearchResultList.appendChild(emptyDiv);
      this.stationSearchResultList.classList.add('show');
      return;
    }

    matches.forEach(key => {
      const station = stationData[key];
      const item = document.createElement('div');
      item.className = 'search-result-item';
      if (this.selectedStationId === key) {
        item.classList.add('selected');
      }

      // Line badges list (mock layout matching the user's uploaded image)
      const badgeCol = document.createElement('div');
      badgeCol.className = 'item-badges-column';
      station.lines.forEach(lineNum => {
        const badge = document.createElement('span');
        const lineClass = lineNum === 'sinbundang' ? 'line-sinbundang' : `line-${lineNum}`;
        badge.className = `line-badge-circle ${lineClass}`;
        
        if (lineNum === 'sinbundang') {
          badge.textContent = this.currentLanguage === 'ko' ? '신분당' : 'D';
        } else {
          badge.textContent = lineNum;
        }
        badgeCol.appendChild(badge);
      });
      item.appendChild(badgeCol);

      // Station text descriptions
      const textCol = document.createElement('div');
      textCol.className = 'item-text-column';
      
      const nameSpan = document.createElement('span');
      nameSpan.className = 'item-station-name';
      nameSpan.textContent = station.names[this.currentLanguage] || station.names.en;
      textCol.appendChild(nameSpan);

      const descSpan = document.createElement('span');
      descSpan.className = 'item-station-desc';
      
      const mainLandmarkKey = stationLandmarks[key][0].nameKey;
      descSpan.textContent = t[mainLandmarkKey] || translations.en[mainLandmarkKey] || "";
      textCol.appendChild(descSpan);

      item.appendChild(textCol);

      item.addEventListener('click', () => {
        this.selectedStationId = key;
        if (this.stationSearchInput) {
          this.stationSearchInput.value = station.names[this.currentLanguage] || station.names.en;
        }
        
        document.querySelectorAll('.search-result-item').forEach(el => el.classList.remove('selected'));
        item.classList.add('selected');
        
        this.stationSearchResultList.classList.remove('show');
        this.renderLandmarkButtons(station);
      });

      this.stationSearchResultList.appendChild(item);
    });

    this.stationSearchResultList.classList.add('show');
  }

  renderLandmarkButtons(station) {
    if (!this.landmarkSection || !this.landmarkButtonsContainer) return;
    this.landmarkButtonsContainer.innerHTML = '';
    
    const landmarks = stationLandmarks[station.id] || [];
    const t = translations[this.currentLanguage] || translations.en;

    landmarks.forEach(landmark => {
      const btn = document.createElement('button');
      btn.className = 'landmark-btn';
      
      const text = t[landmark.nameKey] || translations.en[landmark.nameKey] || landmark.id;
      btn.innerHTML = `<i data-lucide="navigation"></i> <span>${text}</span>`;
      
      btn.addEventListener('click', () => {
        this.selectedLandmark = landmark.id;
        
        if (this.selStation) this.selStation.value = station.id;
        this.updateDynamicLineColorTheme();
        
        this.switchTab('tab-navigator');
        this.render();
      });

      this.landmarkButtonsContainer.appendChild(btn);
    });

    this.landmarkSection.style.display = 'block';

    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

// Landmark data definitions per station
const stationLandmarks = {
  seoul: [
    { id: "landmarkSeoullo", nameKey: "landmarkSeoullo" },
    { id: "landmarkLotteOutlets", nameKey: "landmarkLotteOutlets" }
  ],
  cityhall: [
    { id: "landmarkDeoksugung", nameKey: "landmarkDeoksugung" },
    { id: "landmarkCityHallSquare", nameKey: "landmarkCityHallSquare" }
  ],
  gyeongbokgung: [
    { id: "landmarkPalace", nameKey: "landmarkPalace" },
    { id: "landmarkNationalMuseum", nameKey: "landmarkNationalMuseum" }
  ],
  myeongdong: [
    { id: "landmarkCathedral", nameKey: "landmarkCathedral" },
    { id: "landmarkMyeongdongStreet", nameKey: "landmarkMyeongdongStreet" }
  ],
  ddp: [
    { id: "landmarkDDP", nameKey: "landmarkDDP" },
    { id: "landmarkDdpMall", nameKey: "landmarkDdpMall" },
    { id: "landmarkDdpPark", nameKey: "landmarkDdpPark" }
  ],
  jamsil: [
    { id: "landmarkLotteWorldMall", nameKey: "landmarkLotteWorldMall" },
    { id: "landmarkLotteWorld", nameKey: "landmarkLotteWorld" }
  ],
  gangnam: [
    { id: "landmarkGangnamMall", nameKey: "landmarkGangnamMall" },
    { id: "landmarkKakaoFriends", nameKey: "landmarkKakaoFriends" }
  ]
};

// Global Initialization
window.addEventListener('DOMContentLoaded', () => {
  window.appInstance = new SubwayApp();
});
