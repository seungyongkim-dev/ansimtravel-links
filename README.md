# 안심트래블 자체 링크허브 (Ansim Travel link hub)

링크트리(linktr.ee)를 대체하기 위한 **자체 모바일 웹 허브**입니다. GitHub Pages로 배포되는 정적 사이트이며, 서버·빌드 과정 없이 HTML/CSS/JS 파일 그대로 동작합니다.

- 일본: `/jp/` · 대만: `/tw/` · 영어: `/en/` · 아랍: `/ar/` (루트 `/`는 언어 선택 화면)

## 폴더 구조

```
index.html          언어 선택(루트)
jp/index.html       일본어 (アンシムの韓国旅ガイド)
tw/index.html       번체중문 (安心旅遊 Ansim Travel)
en/index.html       영어 (Ansim Travel Korea)
ar/index.html       아랍어 (أنسيم للسفر كوريا) — dir="rtl"
assets/data.js      ★ 링크 데이터 (단일 소스)
assets/app.js       렌더링·탭·아코디언·RTL 처리
assets/style.css    디자인(채널별 팔레트)
assets/og.png       SNS 공유 이미지 (1200×630)
assets/favicon.svg
```

## 링크를 추가·수정할 때

1. `assets/data.js` 의 `langs.<jp|tw|en|ar>.sections` 에서 해당 카테고리(`hotel` · `transport` · `seoul` · `busan` · `luggage`)에 항목을 추가합니다.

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
