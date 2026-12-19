# LifeTool — 무료 생활 계산기 & 미니툴

`https://lifetool82kr.github.io` 로 서비스되는 정적 사이트입니다. 서버·데이터베이스·외부 API 없이 HTML/CSS/JS만으로 동작하고, GitHub Pages로 무료 호스팅됩니다(유지비 0원).

## 들어 있는 도구

| 페이지 | 내용 |
| --- | --- |
| `index.html` | 포털 첫 화면 (도구 소개, SEO 본문, FAQ) |
| `calculator.html` | 프리랜서 3.3% 원천징수 실수령액 계산기 + 원하는 실수령액에서 계약금액 역산 |
| `salary.html` | 2026 연봉·월급 실수령액 계산기 (4대보험·소득세·지방소득세, 부양가족 수, 연간 명세 표) |
| `savings.html` | 적금·예금 만기 이자 계산기 (월 납입·거치, 단리·월복리·연복리, 일반과세 15.4%·비과세) |
| `severance.html` | 2026 퇴직금 간편 계산기 (재직일수·평균임금 3개월, 상여금·연차수당 3/12, 1년 미만 경고) |
| `unemployment.html` | 2026 실업급여 모의 계산기 (연령·가입기간별 소정급여일수, 상한 68,100원·하한 66,048원) |
| `qr.html` | 무료 QR 코드 생성기 (URL·글자 → QR, PNG 저장, 크기·오류복원 수준 선택) |
| `text.html` | 글자수 세기 (공백 포함·제외, 단어·줄 수, UTF-8/한글 2바이트) |
| `kname.html` | Korean Name Generator (영어 UI, 성별·분위기·출생월 → 한글+로마자+뜻) |
| `en/` | 영어권 글로벌 툴 허브 (English Free Tools Hub) |
| `en/image-compressor.html` | 브라우저 이미지 압축·리사이즈 (Canvas, 서버 전송 없음, JPG/PNG/WebP) |
| `en/invoice-generator.html` | 프리랜서 인보이스 생성기 (인쇄/PDF 저장, 10개 통화, 세금·할인) |
| `en/korea-travel-budget.html` | 한국 여행 경비 계산기 (숙박·식비·교통·관광·쇼핑, 원/달러) |
| `privacy.html` | 개인정보처리방침 (AdSense 대응) |
| `404.html` | 없는 주소 안내 |

## 구조

```
assets/style.css        전체 디자인 (프레임워크 없음)
assets/site.js          공통 헬퍼 (토스트, 복사, 숫자 포맷)
assets/qrcode-generator.js qrcode-generator 1.4.4 (MIT) — CDN 대신 저장소에서 직접 서빙, UTF-8(한글) 지원
robots.txt, sitemap.xml SEO 기본
.nojekyll               GitHub Pages에서 Jekyll 처리 생략
```

## 수정 방법

1. 해당 HTML 파일을 연다. 각 도구의 로직은 파일 하단 `<script>` 안에 그대로 들어 있다.
2. 계산 규칙(예: 3.3% 상수, 세율)은 각 페이지 스크립트 상단의 상수로 모아 두었다.
   - `salary.html`: 2026년 요율 상수 `NP_RATE`(국민연금 4.75%), `HI_RATE`(건강보험 3.595%), `LT_RATE`(장기요양 13.14%), `EI_RATE`(고용보험 0.9%)와 상·하한, 소득세 구간 `BRACKETS`.
   - `savings.html`: `TAX_NORMAL`(15.4%). 이자 방식은 `interestOf()` 하나에 모아 두었다.
3. `sitemap.xml`의 `lastmod`를 수정 날짜로 바꾼다.

## 광고 붙이는 곳

- 각 HTML의 `<head>`에 AdSense 스크립트가 이미 들어가 있다(`ca-pub-2172639477740963`).
- 본문의 빈 `<div class="ad-slot">` 자리는 AdSense 승인 전까지 `assets/style.css`에서 `display: none;`으로 숨겨 두었다.
  승인 후 광고 단위 코드를 넣고 `.ad-slot`의 `display: grid;`를 되살린다.
- CSS를 바꾸면 HTML의 `style.css?v=` 버전 쿼리도 함께 올려 캐시를 피한다.

## 배포

`main` 브랜치 루트(`/`)를 GitHub Pages 소스로 사용한다. push 후 1~2분 내 반영.

```bash
git add -A && git commit -m "update" && git push
```

## 라이선스

사이트 코드는 자유롭게 참고해도 됩니다. `assets/qrcode-generator.js`는 MIT 라이선스이며 원문은 `THIRD-PARTY-NOTICES.md`에 있습니다.
