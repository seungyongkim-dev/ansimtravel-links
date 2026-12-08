# 안심트래블 자체 링크허브 (Ansim Travel link hub)

링크트리(linktr.ee)를 대체하기 위한 **자체 모바일 웹 허브**입니다. GitHub Pages로 배포되는 정적 사이트이며, 서버·빌드 과정 없이 HTML/CSS/JS 파일 그대로 동작합니다.

- 일본: `/jp/` · 대만: `/tw/` · 영어: `/en/` · 스페인어: `/es/` · 아랍: `/ar/` (루트 `/`는 언어 선택 화면)

> 스페인어판(`/es/`, Ansim Travel Corea)은 아직 전용 유튜브·인스타 채널을 열기 전이라 **소셜 아이콘 없이** 링크만 먼저 라이브로 띄워 둔 상태입니다. 채널을 만들면 `data.js` 의 `langs.es.socials` 에 주소를 넣고 `es/index.html` 헤더에 아이콘을 추가하세요. 제휴 링크는 `/en/` 과 100% 동일하게 유지합니다.

## 폴더 구조

```
index.html          언어 선택(루트)
jp/index.html       일본어 (アンシムの韓国旅ガイド)
jp/countdown/index.html  일본어 특집 — 2027 잠실 카운트다운 가이드 (Stay22 호텔 4곳)
tw/countdown/index.html  번체중문 특집 (같은 내용·같은 호텔 4곳)
en/countdown/index.html  영어 특집
es/countdown/index.html  스페인어 특집
ar/countdown/index.html  아랍어 특집 — dir="rtl"
tw/index.html       번체중문 (安心旅遊 Ansim Travel)
en/index.html       영어 (Ansim Travel Korea)
es/index.html       스페인어 (Ansim Travel Corea) — 중남미·스페인 중립 스페인어
ar/index.html       아랍어 (أنسيم للسفر كوريا) — dir="rtl"
preview.html        390×844 폰 프레임 미리보기 (?l=jp|tw|en|es|ar&t=캐시버스터&w=360)
assets/data.js      ★ 링크 데이터 (단일 소스)
assets/app.js       렌더링·탭·아코디언·RTL 처리
assets/style.css    디자인(채널별 팔레트)
assets/countdown.css  카운트다운 특집 페이지 공용 카드 스타일(논리 프로퍼티 → RTL 대응)
assets/hero-*.jpg   상단 히어로 배너 (채널 공식 일러스트, 언어별 색보정 780×320)
                    — hero-es.jpg 는 공식 아트가 없어 hero-en.jpg 를 스페인 톤(골든 하이라이트·틸 섀도)으로 색보정한 것
assets/avatar.jpg   채널 프로필 아바타
assets/og.jpg       SNS 공유 이미지 1200×630 (og:image)
assets/icon-180.png iOS 홈화면 아이콘
assets/favicon.svg
```

상단 이미지는 채널 공식 배너 아트(`downloads/ansimtravel_winter_spa_tw/banner_bg_raw.png`, 텍스트 없는 원본)를 잘라 언어별로 색보정한 것입니다. 디자인을 바꿀 때는 `assets/hero-<언어>.jpg`만 교체하면 됩니다. HTML 은 `assets/style.css?v=N` 처럼 버전 쿼리를 달고 있으니 **CSS 를 고치면 N 을 올려 주세요**(GitHub Pages 캐시 10분).

## /{jp,tw,en,es,ar}/countdown/ — 잠실 새해 카운트다운 특집 (5개 언어)

2026-12-31 석촌호수 동호 수변무대 카운트다운 + 롯데월드타워 불꽃쇼 안내와 잠실·송파 호텔 4곳의 Stay22 링크를 담은 정적 페이지입니다. 일본어판이 원본이고 2026-12-08에 대만·영어·스페인어·아랍어판을 같은 사실관계·레이아웃으로 추가했습니다. 각 허브(`/tw/`, `/en/`, `/es/`, `/ar/`) 상단 「🎆 …」 특집 카드에서 들어갑니다.

- 4개 언어판은 `assets/countdown.css`(논리 프로퍼티)를 공유하고, 아랍어판은 `dir="rtl"`로 그대로 뒤집힙니다. 금색 액센트 위 버튼 글자색만 어두운 색으로 덮었습니다.
- 페이지 상단 언어 바는 같은 특집의 다른 언어판(`/xx/countdown/`)으로 바로 이동하고, 하단 링크는 허브로 돌아갑니다.
- 카운트다운 페이지를 고칠 때는 **5개 언어를 같이** 고치세요(사실관계는 일본어판이 기준).

| 호텔 | Stay22 링크 |
| --- | --- |
| 시그니엘 서울 | `https://go.stay22.com/ansimtravel/hrM1-CLqf-` |
| 롯데호텔 월드 | `https://go.stay22.com/ansimtravel/9pWkGxNSOg` |
| 소피텔 앰배서더 서울 | `https://booking.stay22.com/ansimtravel/MHoXvjyyK-` |
| 서울 올림픽파크텔 | `https://go.stay22.com/ansimtravel/bqtvmSVnHM` |

- 링크는 Stay22(`AID ansimtravel`, 캠페인 `countdown_jp`)에서 2026-12-08 생성했고, 4개 언어판도 **같은 4개 링크를 그대로** 씁니다(새 링크를 만들지 마세요). `go.`는 Stay22가 독자 국가·기기별로 OTA를 고르는 링크, `booking.`은 Booking.com 고정 링크입니다.
- 행사 정보는 송파구 12월 문화캘린더(2026-11-26)와 마이데일리(2026-12-07)만 근거로 썼고, 확정되지 않은 연출·교통 정보는 「予定・調整中」으로 표시했습니다. **날짜·시간·가격을 새로 쓰지 말고 공식 발표로만 갱신하세요.**
- 페이지에는 호텔 가격을 싣지 않습니다(예약 사이트에서 확인 안내).

## 링크를 추가·수정할 때

1. `assets/data.js` 의 `langs.<jp|tw|en|es|ar>.sections` 에서 해당 카테고리(`hotel` · `transport` · `seoul` · `busan` · `luggage`)에 항목을 추가합니다.

```js
{ id: 'kl-new-item', t: '제목', s: '부제(선택)', u: 'https://...' }
```

2. 상단 추천 카드에 넣으려면 같은 언어의 `featured: ['kl-new-item', ...]` 에 id를 넣고, `featuredSub` 에 한 줄 소개를 넣습니다.
3. `id` 는 언어 안에서 고유해야 합니다. 다른 언어에서 같은 id를 재사용하는 것은 정상입니다(예: `bounce`).

## 제휴(PR) 규칙 — 중요

- `u` 에는 **링크트리/제휴 대시보드에서 복사한 URL을 그대로** 넣습니다. 다음 파라미터를 절대 줄이거나 바꾸지 않습니다.
  - Klook `?aid=144469` · KKday `?cid=28242` · Creatrip `?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl`
  - Airalo / Kiwitaxi / Radical Storage: `tpk.ro/<코드>` (언어·상품마다 코드가 다름)
  - Stay22: `go.stay22.com/ansimtravel/<코드>` (jp·tw·en·ar 코드가 각각 다름)
  - Bounce: `go.bounce.com/DOSISOFTANSIM4758664`
  - Travelpayouts 래퍼(`tp.media/r?...marker=812611...`)는 `u=` 안의 인코딩(%253A 등)까지 그대로 둡니다.
- 파트너 이름은 `app.js` 의 `PARTNERS` 규칙이 URL로 자동 판별해 칩으로 표시합니다. 새 파트너를 쓰면 규칙을 추가하세요.
- 각 페이지 하단에 PR 고지가 있습니다. 문구를 바꾸려면 `data.js` 의 `ui.<언어>.pr`.

## 배포

```bash
gh repo create seungyongkim-dev/ansimtravel-links --public --source=. --push
gh api --method POST repos/seungyongkim-dev/ansimtravel-links/pages \
  -H "Accept: application/vnd.github+json" \
  -f 'source[branch]=main' -f 'source[path]=/'
```

이후 수정은 `git add -A && git commit -m "..." && git push` 만 하면 1분 내 반영됩니다.
