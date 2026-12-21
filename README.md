# 신화이엔피 홈페이지

정적 HTML 사이트입니다. 빌드 과정 없이 Vercel에서 그대로 배포됩니다.

- 한국어: `index.html`, `technology.html`, `pr-center.html`, `contact.html`
- 영어: `en/`
- 이미지: `image/`

`main` 브랜치에 push하면 Vercel이 자동으로 배포합니다.

## 설정이 필요한 부분

- **문의 폼 (EmailJS)**: `index.html`, `technology.html`, `contact.html` 및 `en/` 같은 파일의
  `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` 값을 실제 값으로 바꾸면 폼에서 바로 메일이 발송됩니다.
  값이 `YOUR_...` 그대로이면 방문자의 메일 앱이 열리고 문의 내용이 채워진 채로 `shinhwa9516@daum.net`에 보내도록 동작합니다.
- **PR 센터 (Google Drive)**: `pr-center.html`, `en/pr-center.html`의 `GOOGLE_API_KEY`는 Google Cloud 콘솔에서
  HTTP 리퍼러를 `shinhwa-enp.com/*`, `www.shinhwa-enp.com/*`, `shinhwa-enp-homepage.vercel.app/*`로 제한해 두는 것을 권장합니다.
- 도메인을 바꾸면 각 HTML의 `og:url`/`og:image`, `robots.txt`, `sitemap.xml`의 주소도 함께 바꿔 주세요.
- **오시는 길 지도 (카카오 지도)**: `contact.html`, `en/contact.html`의 `KAKAO_MAP_KEY`에 카카오 JavaScript 키를 넣으면
  카카오 지도로 표시됩니다. Kakao Developers의 플랫폼 > Web 사이트 도메인에 홈페이지 주소를 등록해야 합니다.
  키가 비어 있거나 불러오지 못하면 Google 지도로 표시됩니다.
