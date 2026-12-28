// 이미지 원본은 public/images/에 넣고 /public/images/파일명 또는 HTTPS URL을 지정하세요.
// dist/는 빌드 결과물이므로 직접 수정하지 않습니다. 같은 파일 교체 시 ?v= 값을 변경하세요.
// 빈 이름이나 URL을 가진 일반 링크는 표시하지 않습니다.
// SPACE1 초대장 16:9 이미지 URL을 비워 두면 텍스트 버튼으로 표시합니다.
const space1Banner =
  "https://pub-a151b55e3004468182a83bf85462ad56.r2.dev/Event-Contents/202612Pop-up/links-invitation.png";

export const linkPage = {
  profile: {
    name: "녹 nowk",
    logoText: "nowk",
    imageSrc: "/public/images/links_profile.jpg?v=2",
    imageAlt: "nowk 프로필 이미지",
    bio: "Core, Not More\nFRAGRANCE LIFESTYLE BRAND",
  },
  signup: {
    label: "자사몰 1초 가입하기",
    href: "https://nowk.co.kr/login?back_url=L3Nob3BfbXlwYWdlLz9tMj1vcmRlcg==&used_login_btn=N",
    title: "nowk MEMBERS ONLY",
    description: "회원에게만 열리는 혜택",
    benefits: [
      { icon: "dollar", text: "회원가입 즉시 3,000원 적립금" },
      { icon: "gift", text: "멤버십 등급별 다양한 혜택" },
      { icon: "calendar", text: "매월 새롭게 제공되는 자사몰 전용 혜택" },
      { icon: "cake", text: "생일 고객 10% 할인 쿠폰" },
      { icon: "kakao-talk", text: "카카오채널 추가 시 5% 할인 쿠폰" },
    ],
  },
  contact: {
    collaborationLabel: "Business Inquiries",
    email: "contact@nowk.co.kr",
    subject: "[nowk 협업 제안] 브랜드명 또는 회사명 — 제안명",
    body: `안녕하세요, nowk 팀에 협업을 제안드립니다.

■ 제안자 정보
- 회사명 / 브랜드명*
- 담당자 이름 / 직함*
- 담당자 이메일*
- 연락처
- 사업자등록번호 (해당 시)

■ 협업 제안
- 브랜드 / 상품 / 서비스명*
- 제안 내용*
  (협업 목적, 원하시는 진행 방식, nowk에 요청하시는 내용을 적어주세요.)
- 제품 / 서비스 URL
- 희망 진행 일정
- 예산 또는 제공 조건*
  (제작비, 제품 제공, 수익 배분 등 / 미정인 경우 ‘협의 희망’)
- 회신 희망일*
  (별도 기한이 없다면 ‘기한 없음’)

■ 참고 자료
- 제안서 / 포트폴리오 / SNS 링크 또는 첨부파일

감사합니다.`,
    instagram: "https://www.instagram.com/nowk_official/",
    store: "https://nowk.co.kr/",
  },
  archive: {
    title: "ARCHIVE",
    links: [
      {
        id: "project",
        layout: "card",
        label: "PROJECT",
        href: "https://nowk.co.kr/project",
        imageSrc: "/public/images/seoul-life-thumb.png",
        imageAlt: "nowk 프로젝트 전시",
      },
      {
        id: "cyber-times",
        label: "CYBER TIMES | NOWK",
        href: "https://www.cybertimes.co.kr/news/view.php?idx=32738",
        imageSrc: "/public/images/times_icon.jpg",
        imageAlt: "CYBER TIMES",
      },
    ],
  },
  links: [
    // 이름·URL을 입력하면 표시합니다. 이미지는 imageSrc: '/public/images/파일명'을 추가하세요.
    // layout: 'card'는 큰 이미지 카드, 미지정은 왼쪽 썸네일입니다. caption으로 보조 문구를 추가할 수 있습니다.
    {
      id: "space1-invitation",
      layout: space1Banner.trim() ? "card" : undefined,
      label: "[12.31-01.06] SPACE1 팝업",
      caption: "초대장 열고 방문 선물 확인하기",
      href: "https://invite.nowk.co.kr/dasan",
      imageSrc: space1Banner,
      imageAlt: "현대프리미엄아울렛 SPACE1 녹 팝업",
      campaign: { end: "2027-01-07T00:00:00+09:00" },
    },
    {
      id: "featured-campaign",
      layout: "card",
      label: "[12.14-12.25] KAKAO GIFT Holiday Special",
      caption: "UP TO 28% + GIFT",
      href: "https://gift.kakao.com/brand/20388",
      imageSrc:
        "https://pub-a151b55e3004468182a83bf85462ad56.r2.dev/Event-Contents/2026Holiday/holiday_links_banner.jpg",
      imageAlt: "KAKAO GIFT Holiday Special",
      campaign: {
        // 한국 시간 기준 26일부터 미리 노출하고, 31일이 지나면 이 카드만 숨깁니다.
        start: "2026-12-26T00:00:00+09:00",
        end: "2027-01-01T00:00:00+09:00",
        label: "[12.29-12.31] 29CM Year-End Sale",
        caption: "연말 선물하기",
        href: "https://www.29cm.co.kr/store/brand/124061?brandId=124061&page=1",
        imageSrc:
          "https://pub-a151b55e3004468182a83bf85462ad56.r2.dev/Event-Contents/202612YearEnd/links-year-end.png",
        imageAlt: "29CM Year-End Sale",
      },
    },
    {
      id: "holiday-gift-wrap",
      layout: "card",
      label: "Holiday Gift Wrap | 홀리데이 선물 포장",
      href: "https://nowk.co.kr/",
      imageSrc:
        "https://pub-a151b55e3004468182a83bf85462ad56.r2.dev/Event-Contents/2026Holiday/holiday-links-banner.jpg",
      imageAlt: "Holiday Gift Wrap | 홀리데이 선물 포장",
    },
    {
      id: "kakao-gift",
      label: "카카오톡 선물하기",
      href: "https://gift.kakao.com/brand/20388",
      imageSrc: "/public/images/kakako_icon.jpg?v=2",
      imageAlt: "카카오톡 선물하기",
    },
    {
      id: "29cm",
      label: "29CM",
      href: "https://www.29cm.co.kr/store/brand/124061?brandId=124061&page=1",
      imageSrc: "/public/images/29CM_icon.jpg",
      imageAlt: "29CM",
    },
    {
      id: "qoo10-japan",
      label: "Qoo10 JAPAN",
      href: "https://www.qoo10.jp/shop/nowk?cit=1215760070",
      imageSrc: "/public/images/Qoo10_icon.jpg",
      imageAlt: "Qoo10 JAPAN",
    },
  ],
};
