# Flonic (플로닉) 공식 웹페이지 & 개인정보처리방침

Google Play Console 개발자 계정 등록 및 앱 심사 제출용으로 구성된 정적 웹사이트(GitHub Pages 호환)입니다.

## 파일 구성

- `index.html` — 플로닉(Flonic) 공식 홈페이지 (서비스/앱 소개, 운영 주체 정보, 개발자 연락처, 정책 링크)
- `privacy.html` — 개인정보처리방침(Privacy Policy) 및 데이터 삭제 요청 안내 (`#data-deletion`)
- `terms.html` — 서비스 이용약관(Terms of Service)
- `assets/style.css` — 반응형 스타일시트
- `assets/app.js` — 한국어/영어(KO/EN) 전환 스크립트 (`?lang=ko`, `?lang=en` 쿼리 지원)

---

## 1. 배포 전 수정해야 할 항목 (필수)

전체 파일(`index.html`, `privacy.html`, `terms.html`)에서 아래 4가지를 찾아 실제 정보로 바꿔주세요.

| 찾을 텍스트 | 바꿀 내용 | 비고 |
| --- | --- | --- |
| `[개발자명]` | 실제 개발자명 (한국어) | Google Play Console 개발자명과 일치 권장 |
| `[Developer Name]` | 실제 개발자명 (영문) | 영문 페이지 표기용 |
| `contact@flonic.example` | 실제 문의 수신 이메일 | **Play Console 개발자 연락처 이메일과 동일하게 설정** |
| `https://changheebong.github.io/flonic/` | 실제 GitHub Pages URL | 리포지토리 생성 후 주소 반영 |

> **선택 수정:**
> - `index.html`의 서비스 소개 문구 및 3개 기능 카드를 실제 플로닉(Flonic) 앱 내용에 맞게 다듬어 주세요.
> - Firebase Analytics / Crashlytics / Google AdMob 등 외부 SDK를 사용한다면 `privacy.html` 제4조(제3자 서비스)에 반영하고, **Google Play Console의 '데이터 보안(Data Safety)' 설문 내용과 일치**시켜 주세요.

---

## 2. GitHub Pages 배포 방법

1. GitHub에서 새 Public 리포지토리를 생성합니다. (예: `flonic`)
2. 이 폴더의 모든 파일(`index.html`, `privacy.html`, `terms.html`, `assets/`)을 리포지토리 루트에 업로드(또는 `git push`)합니다.
3. 리포지토리 **Settings → Pages**로 이동합니다.
4. **Build and deployment → Source**에서 `Deploy from a branch` 선택 후, `main` 브랜치 / `/ (root)` 폴더를 선택하고 **Save**를 누릅니다.
5. 1~2분 뒤 상단에 표시되는 `https://changheebong.github.io/flonic/` 주소로 정상 접속되는지 확인합니다.

---

## 3. Google Play Console 제출용 URL 정리

GitHub Pages 배포가 완료되면 아래 URL을 각 항목에 제출하면 됩니다.

| Google Play Console 항목 | 제출할 URL 예시 |
| --- | --- |
| **개발자 웹사이트 / 앱 웹사이트** | `https://changheebong.github.io/flonic/` |
| **개인정보처리방침 URL (필수)** | `https://changheebong.github.io/flonic/privacy.html` |
| **개인정보처리방침 영문 링크 (필요 시)** | `https://changheebong.github.io/flonic/privacy.html?lang=en` |
| **데이터 삭제 요청 URL (계정 기능 있을 때)** | `https://changheebong.github.io/flonic/privacy.html#data-deletion` |
| **이용약관 URL (선택)** | `https://changheebong.github.io/flonic/terms.html` |

---

## 4. 제출 전 최종 체크리스트

- [ ] 로그인 없이 누구나 HTTPS 주소로 접속 가능한지 확인 (GitHub 리포지토리가 **Public**인지 확인)
- [ ] `privacy.html`에 표시된 **앱 이름(Flonic)** 과 **개발자명**, **이메일**이 Google Play Console 등록 정보와 일치하는지 확인
- [ ] 모바일 화면과 PC 화면에서 깨짐 없이 보이고, 우측 상단 `KO / EN` 전환이 정상 작동하는지 확인
- [ ] `privacy.html` 내 수집 항목이 실제 앱 동작 및 데이터 보안(Data Safety) 설문과 모순되지 않는지 확인
