/* =========================================================================
   안심트래블(Ansim Travel) 자체 링크허브 - 링크 데이터 (단일 소스)
   -------------------------------------------------------------------------
   * 2026-12-05 라이브 링크트리에서 href 원문 그대로 추출한 URL입니다.
     제휴 파라미터(aid=144469 / cid=28242 / AFF-t8umrvl / tpk.ro 코드 /
     go.stay22.com 코드 / Bounce 코드)를 절대 줄이거나 바꾸지 마세요.
   * 각 항목: { id, t: 제목, s: 부제(선택), u: URL }
   * cat(카테고리)은 sections 의 key 로 정해집니다.
   * featured 는 아래 items 의 id 를 참조합니다.
   ========================================================================= */
window.ANSIM = {
  siteName: 'Ansim Travel',
  order: ['jp', 'tw', 'en', 'es', 'ar'],

  ui: {
    jp: {
      htmlLang: 'ja', label: '日本語', short: 'JP', dir: 'ltr',
      channel: 'アンシムの韓国旅ガイド',
      handle: '@ansimtravel_jp',
      tagline: '韓国旅行の役立つ情報・予約リンクまとめ（※PRを含みます）',
      featured: '今週のピックアップ',
      all: 'すべて',
      hint: 'カテゴリーをタップすると開きます',
      linksTitle: '予約・おすすめリンク',
      follow: 'チャンネル',
      prTitle: 'PR・広告表記',
      pr: 'このページのリンクにはアフィリエイト（PR）リンクが含まれます。ご予約・ご購入いただくと当チャンネルに紹介料が入ることがありますが、お客様のお支払い額は変わりません。',
      top: 'ページ上部へ',
      lang: '言語'
    },
    tw: {
      htmlLang: 'zh-Hant-TW', label: '繁體中文', short: 'TW', dir: 'ltr',
      channel: '安心旅遊 Ansim Travel',
      handle: '@ansimtravel_tw',
      tagline: '首爾・釜山自由行資訊與預約連結整理（部分含聯盟連結 PR）',
      featured: '本週精選',
      all: '全部',
      hint: '點選分類即可展開',
      linksTitle: '預約與推薦連結',
      follow: '頻道',
      prTitle: '聯盟連結揭露（PR）',
      pr: '本頁部分連結為聯盟行銷（PR）連結。您透過連結完成預訂或購買時，本頻道可能獲得回饋，但您的價格不會因此改變。',
      top: '回到頂部',
      lang: '語言'
    },
    en: {
      htmlLang: 'en', label: 'English', short: 'EN', dir: 'ltr',
      channel: 'Ansim Travel Korea',
      handle: '@ansimtravel_en',
      tagline: 'Seoul & Busan travel guides — airport transfer, eSIM, luggage storage, K-beauty and real local spots. Some links are affiliate (PR).',
      featured: "This week's picks",
      all: 'All',
      hint: 'Tap a category to expand',
      linksTitle: 'Book & explore',
      follow: 'Follow',
      prTitle: 'Affiliate disclosure',
      pr: 'Some links on this page are affiliate links (PR). We may earn a commission when you book or buy through them, at no extra cost to you.',
      top: 'Back to top',
      lang: 'Language'
    },
    es: {
      htmlLang: 'es', label: 'Español', short: 'ES', dir: 'ltr',
      channel: 'Ansim Travel Corea',
      handle: '',
      tagline: 'Guía de Seúl y Busan: traslado desde el aeropuerto, eSIM, consigna de equipaje y K-beauty. Algunos enlaces son de afiliados (PR).',
      featured: 'Recomendados de la semana',
      all: 'Todo',
      hint: 'Toca una categoría para abrirla',
      linksTitle: 'Reserva y explora',
      follow: 'Canal',
      prTitle: 'Aviso de afiliados',
      pr: 'Algunos enlaces de esta página son de afiliados (PR). Podemos recibir una comisión cuando reservas o compras a través de ellos, sin coste adicional para ti.',
      top: 'Volver arriba',
      lang: 'Idioma'
    },
    ar: {
      htmlLang: 'ar', label: 'العربية', short: 'AR', dir: 'rtl',
      channel: 'أنسيم للسفر كوريا',
      handle: '@ansimtravel_ar',
      tagline: 'دليلك العربي إلى كوريا: سيول وبوسان — توصيل خاص من المطار، فنادق، حلال، سبا. (بعض الروابط PR)',
      featured: 'مختارات هذا الأسبوع',
      all: 'الكل',
      hint: 'اضغط على التصنيف لعرض روابطه',
      linksTitle: 'الحجز والتجارب',
      follow: 'القناة',
      prTitle: 'إفصاح الروابط الترويجية',
      pr: 'بعض الروابط في هذه الصفحة روابط تسويق بالعمولة (PR). قد نحصل على عمولة عند الحجز أو الشراء عبرها، دون أي تكلفة إضافية عليك.',
      top: 'إلى الأعلى',
      lang: 'اللغة'
    }
  },

  langs: {
    /* ---------------------------------------------------------------- JP */
    jp: {
      socials: [
        { k: 'youtube', u: 'https://www.youtube.com/@ansimtravel_jp' },
        { k: 'instagram', u: 'https://www.instagram.com/ansimtravel_jp/' },
        { k: 'blog', u: 'https://ameblo.jp/ansimtravel-jp' }
      ],
      featured: ['jp-shinsegae', 'jp-seosullagil', 'kl-everland', 'jp-hnd-pus-flight'],
      featuredSub: {
        'jp-shinsegae': '壁は24時まで・でも撮れるのは21:30以降 宿3選',
        'jp-seosullagil': '世界一の街・鍾路3街 石垣の路地と宿3選',
        'kl-everland': 'ちいかわの10mツリー 12/19開幕・温泉と同日OK',
        'cr-seouldal': '130m・約15分・夕方の夜景が狙い目',
        'jp-hnd-pus-flight': '12/18就航・羽田05:00→釜山07:30',
        'jp-winter': '5か所すべて無料・12月カレンダー',
        'kk-songdo': '釜山・冬の海を空中散歩',
        'kl-busanpass': '30以上の観光地が無料',
        'kl-lotte-market': '12月限定・無料入場'
      },
      sections: [
        {
          key: 'hotel', icon: '🏨', label: 'ホテル・宿', items: [
            { id: 'jp-tripcom-hotel', t: 'Trip.com ソウルホテル', s: '日本語で予約・無料キャンセル多数', u: 'https://www.jdoqocy.com/click-101935041-15735051?sid=jp-hotel&url=https%3A%2F%2Fjp.trip.com%2Fhotels%2Flist%3Fcity%3D274' },
            { id: 'st-seoul', t: 'ソウル ホテル料金比較', s: 'Booking.com・Agoda・Expedia', u: 'https://go.stay22.com/ansimtravel/t4bhlUcy3N' },
            { id: 'kl-courtyard', t: 'マゴク コートヤード・バイ・マリオット', s: 'ソウル植物園のすぐ隣', u: 'https://www.klook.com/ja/hotels/detail/245671-courtyard-by-marriott-seoul-botanic-park/?aid=144469' },
            { id: 'st-grandjosun', t: 'グランド ジョソン ブサン', s: '海雲台ビーチ・オーシャンビュー', u: 'https://go.stay22.com/ansimtravel/aZoPcwkGem' },
            { id: 'st-annex', t: '済州 ディアネックス', s: 'アラゴナイト温泉・全面ガラスのプール', u: 'https://trip.stay22.com/ansimtravel/TaR5UEaTqT' }
          ]
        },
        {
          key: 'transport', icon: '🚇', label: '交通・eSIM', items: [
            { id: 'jp-hnd-pus-flight', t: '羽田→釜山 直行便航空券', s: '12/18就航・毎日1往復（TW274 羽田05:00→釜山07:30）', u: 'https://www.jdoqocy.com/click-101935041-15735051?sid=jp-flight-hnd-pus&url=https%3A%2F%2Fjp.trip.com%2Fflights%2Fairport-hnd-city-pus%2F' },
            { id: 'kl-arex', t: 'AREX 空港直通列車 割引チケット', s: '仁川空港↔ソウル駅 43分', u: 'https://www.klook.com/ja/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=144469' },
            { id: 'kl-korea-rail', t: 'KTX・韓国鉄道 乗車券', s: 'ソウル↔プサン 2.5時間・3ヶ月前予約', u: 'https://www.klook.com/ja/korea-rail/?aid=144469' },
            { id: 'kl-tmoney', t: 'T-moneyカード（空港受取）', s: '10,000ウォン入り', u: 'https://www.klook.com/ja/activity/18054-klook-t-money-card-seoul/?aid=144469' },
            { id: 'kiwitaxi', t: '仁川空港→ソウル 貸切送迎', s: '英語ドライバー・定額', u: 'https://kiwitaxi.tpk.ro/g91wUxiN' },
            { id: 'jp-tripcom-airport', t: 'Trip.com 仁川空港⇄ソウル 送迎', s: '定額・フライト遅延でも無料待機', u: 'https://www.dpbolvw.net/click-101935041-15735051?sid=jp-airport&url=https%3A%2F%2Fjp.trip.com%2Fairport-transfers%2Fairport-icn%2F' },
            { id: 'airalo', t: '韓国eSIM', s: '日本語プラン一覧', u: 'https://airalo.tpk.ro/Ol6P3IiW' }
          ]
        },
        {
          key: 'seoul', icon: '🏙️', label: 'ソウル', items: [
            { id: 'jp-shinsegae', t: '明洞 新世界スクエア 夜コース', s: 'コムタン→壁の撮影→徒歩3〜9分の宿3選', u: 'https://ansimtravel.pages.dev/jp/shinsegae/' },
            { id: 'jp-seosullagil', t: '西巡邏道（ソスンラギル）1日コース', s: '世界一の街・鍾路3街／石垣カフェ・韓屋ランチ・宿3選', u: 'https://ansimtravel.pages.dev/jp/seosullagil/' },
            { id: 'cr-seouldal', t: 'ソウルダル（SEOULDAL）搭乗券', s: '130m・約15分・外国人専用', u: 'https://creatrip.com/ja/spot/14896?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'jp-tripcom-tour', t: 'Trip.com ソウル ツアー・チケット', s: '日本語で予約・当日QR入場', u: 'https://www.kqzyfj.com/click-101935041-15735051?sid=jp-tour&url=https%3A%2F%2Fjp.trip.com%2Fthings-to-do%2Flist%3Fcity%3D274' },
            { id: 'jp-winter', t: '2026 ソウル・ウィンター・フェスティバル', s: '12.11〜1.31・5か所の行き方・時間まとめ', u: 'https://ansimtravel.pages.dev/jp/winter/' },
            { id: 'kl-lotte-market', t: 'ロッテタウン クリスマスマーケット', s: '無料入場・日本語', u: 'https://www.klook.com/ja/activity/240028-lotte-department-store-christmas-market-free-admission-ticket/?aid=144469' },
            { id: 'kl-lotte-world', t: 'ロッテワールド＋マーケット優先入場', s: '41,000ウォン', u: 'https://www.klook.com/ja/activity/251-lotte-world-seoul/?aid=144469' },
            { id: 'kl-hyundai', t: 'ザ・現代ソウル クリスマスビレッジ', s: '外国人予約', u: 'https://www.klook.com/ja/activity/182181-fast-track-the-hyundai-seoul-christmas-market-ticket/?aid=144469' },
            { id: 'kl-everland', t: 'エバーランド1日券', s: 'ちいかわ「ホリデーウィッシュ」12/19〜3/24', u: 'https://www.klook.com/ja/activity/252-everland-seoul/?aid=144469' },
            { id: 'kk-caribbean', t: 'カリビアンベイ1日券', s: 'ちいかわ ウィンタースパ 12/3〜3/1・外国人専用', u: 'https://www.kkday.com/ja/product/11866?cid=28242' },
            { id: 'kk-everland-2park', t: 'エバーランド＋カリビアンベイ 2パーク券', s: '同じ日に各1回・韓国籍以外（条件は商品ページ）', u: 'https://www.kkday.com/ja/product/21246?cid=28242' },
            { id: 'kl-everland-shuttle', t: 'エバーランド・カリビアンベイ 往復シャトル', s: 'ソウル市内発・往復のみ', u: 'https://www.klook.com/ja/activity/14421-shuttle-bus-transfers-between-everland-carribean-bay-and-seoul/?aid=144469' },
            { id: 'jp-tripcom-everland', t: 'Trip.com エバーランド チケット', s: '日付別料金・日本語で予約', u: 'https://www.jdoqocy.com/click-101935041-15735051?sid=jp-everland&url=https%3A%2F%2Fjp.trip.com%2Ftravel-guide%2Fattraction%2Fyongin-si%2Feverland-10558712%2F' },
            { id: 'kl-hanriver', t: '漢江イーランドクルーズ', s: '', u: 'https://www.klook.com/ja/activity/6874-eland-han-river-cruise-seoul/?aid=144469' },
            { id: 'cr-hanok', t: '韓屋プライベートあかすり', s: '女性専用', u: 'https://creatrip.com/ja/spot/14686?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-seolha', t: '弘大 韓屋あかすり・ヘッドスパ', s: 'THE SEOL:HA', u: 'https://creatrip.com/ja/spot/15130?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-sparex', t: '東大門 SPAREX チムジルバン', s: '', u: 'https://creatrip.com/ja/spot/13261?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-hongdae-sauna', t: '弘大24時間 蒸し風呂', s: '', u: 'https://creatrip.com/ja/spot/13512?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-hanbok', t: '景福宮 韓服レンタル', s: '', u: 'https://creatrip.com/ja/spot/11006?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' }
          ]
        },
        {
          key: 'busan', icon: '🚡', label: 'プサン', items: [
            { id: 'jp-yeongdo', t: '影島 ポンネドン物揚場・ヒニョウル文化村 半日コース・宿3選', s: '港の倉庫街カフェ3・ご飯3・ヒニョウル・宿3選', u: 'https://ansimtravel.pages.dev/jp/yeongdo/' },
            { id: 'jp-jeonpo', t: '田浦カフェ通り・工具通り 半日コース・宿3選', s: 'NYTが選んだ路地・カフェ3・ご飯3・ショップ4・宿3選', u: 'https://ansimtravel.pages.dev/jp/jeonpo/' },
            { id: 'jp-gwangalli', t: '広安里カウントダウン 2027・宿3選', s: '12/31 ドローン3,000機＋海辺の宿3選・アクセス', u: 'https://ansimtravel.pages.dev/jp/gwangalli/' },
            { id: 'kl-skycapsule', t: '釜山スカイカプセル', s: '青沙浦・ブルーライン', u: 'https://www.klook.com/ja/activity/133293-haeundae-blueline-park-ticket-in-busan/?aid=144469' },
            { id: 'kk-yacht', t: '釜山・広安里ヨットツアー', s: '₩24,000〜', u: 'https://www.kkday.com/ja/product/134684-yacht-holic-busan-yacht-public-tour-gwangan-ri-haeundae-south-korea?cid=28242' },
            { id: 'kk-songdo', t: '松島海上ケーブルカー', s: '事前予約・割引', u: 'https://www.kkday.com/ja/product/19674-busan-air-cruise-songdo-marine-cable-car-ticket-south-korea?cid=28242' },
            { id: 'kl-busanpass', t: 'ビジット釜山パス', s: '釜山の観光地がお得', u: 'https://www.klook.com/ja/activity/81576-visit-busan-pass/?aid=144469' },
            { id: 'kk-koreapass', t: '韓国ツアー・パス', s: '', u: 'https://www.kkday.com/ja/product/138477-visit-busan-pass-discount-free-attractions?cid=28242' }
          ]
        },
        {
          key: 'luggage', icon: '🧳', label: '荷物預かり', items: [
            { id: 'jp-bounce-jongno3', t: '鍾路3街駅5番出口の荷物預かり', s: '1日5,200ウォン〜・06:30〜23:30・西巡邏道まで徒歩5分', u: 'https://go.bounce.com/DOSISOFTANSIM4758664' },
            { id: 'bounce', t: 'スーツケース預かり', s: 'Bounce・事前予約OK', u: 'https://go.bounce.com/DOSISOFTANSIM4758664' },
            { id: 'radical', t: 'ソウルの荷物預かり', s: 'Radical Storage', u: 'https://radicalstorage.tpk.ro/T5tOZWqp' }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- TW */
    tw: {
      socials: [
        { k: 'youtube', u: 'https://www.youtube.com/@ansimtravel_tw' },
        { k: 'instagram', u: 'https://www.instagram.com/ansimtravel_tw/' },
        { k: 'blog', u: 'https://ansimtravel.pixnet.net/blog' }
      ],
      featured: ['tw-everland-2park', 'tw-shinsegae', 'tw-seosullagil', 'cr-seouldal'],
      featuredSub: {
        'tw-shinsegae': '外牆亮到24點・好拍是21:30以後 3間住宿',
        'tw-seosullagil': '全球最酷街區・鍾路3街 石牆巷與住宿3選',
        'cr-seouldal': '130公尺・約15分・傍晚夜景最值得',
        'tw-winter': '5 個地點全部免費・12 月行事曆',
        'tw-everland-2park': '吉伊卡哇 10m 聖誕樹 12/19 開幕・溫泉同日OK',
        'kl-skycapsule': '青沙浦海岸列車・海景第一排',
        'kl-busanpass': '30 多個景點免費玩',
        'kl-lotte-market': '12 月限定・免費入場',
        'kk-songdo': '釜山松島・海上纜車 事前預約'
      },
      sections: [
        {
          key: 'hotel', icon: '🏨', label: '住宿', items: [
            { id: 'tw-tripcom-hotel', t: 'Trip.com 首爾飯店', s: '中文介面・免費取消選項多', u: 'https://www.anrdoezrs.net/click-101947022-15735051?sid=tw-hotel&url=https%3A%2F%2Ftw.trip.com%2Fhotels%2Flist%3Fcity%3D274' },
            { id: 'st-seoul', t: '首爾住宿比價', s: 'Booking.com・Agoda・Expedia', u: 'https://go.stay22.com/ansimtravel/YnvzDPzmy3' },
            { id: 'st-grandjosun', t: '釜山朝昕經典飯店', s: '海雲台海灘・海景客房', u: 'https://go.stay22.com/ansimtravel/aZoPcwkGem' },
            { id: 'st-annex', t: '濟州 The Annex 飯店', s: '溫泉・全玻璃景觀泳池', u: 'https://trip.stay22.com/ansimtravel/yKlKsvgYxd' }
          ]
        },
        {
          key: 'transport', icon: '🚇', label: '交通・eSIM', items: [
            { id: 'kl-arex', t: 'AREX 機場快線 優惠票', s: '仁川機場↔首爾站 43 分', u: 'https://www.klook.com/zh-TW/activity/1163-airport-to-seoul-city-center-arex-train-incheon/?aid=144469' },
            { id: 'kl-korea-rail', t: 'KTX 韓國鐵路車票（首爾↔釜山）', s: '韓國鐵道公社官方合作夥伴・提前3個月', u: 'https://www.klook.com/zh-TW/korea-rail/?aid=144469' },
            { id: 'kiwitaxi', t: '仁川機場→首爾 專車接送', s: '英文司機・固定價', u: 'https://kiwitaxi.tpk.ro/g91wUxiN' },
            { id: 'tw-tripcom-airport', t: 'Trip.com 仁川機場⇄首爾 接送', s: '固定價・航班延誤免費等候', u: 'https://www.anrdoezrs.net/click-101947022-15735051?sid=tw-airport&url=https%3A%2F%2Ftw.trip.com%2Fairport-transfers%2Fairport-icn%2F' },
            { id: 'airalo', t: '韓國 eSIM', s: '繁體中文方案', u: 'https://airalo.tpk.ro/f3zXXsqz' }
          ]
        },
        {
          key: 'seoul', icon: '🏙️', label: '首爾', items: [
            { id: 'tw-shinsegae', t: '明洞 新世界廣場 夜遊路線', s: '牛骨湯→外牆拍照→走路3〜9分鐘的3間住宿', u: 'https://ansimtravel.pages.dev/tw/shinsegae/' },
            { id: 'tw-seosullagil', t: '西巡邏道（서순라길）一日路線', s: '全球最酷街區・鍾路3街／石牆咖啡・韓屋午餐・住宿3選', u: 'https://ansimtravel.pages.dev/tw/seosullagil/' },
            { id: 'cr-seouldal', t: '首爾之月（SEOULDAL）搭乘券', s: '130公尺・約15分・外國人專用票', u: 'https://creatrip.com/zh-TW/spot/14896?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'tw-tripcom-tour', t: 'Trip.com 首爾 行程・門票', s: '中文預訂・當日 QR 入場', u: 'https://www.jdoqocy.com/click-101947022-15735051?sid=tw-tour&url=https%3A%2F%2Ftw.trip.com%2Fthings-to-do%2Flist%3Fcity%3D274' },
            { id: 'tw-winter', t: '2026 首爾冬季慶典 5 個地點', s: '12.11〜1.31・時間・地鐵出口整理', u: 'https://ansimtravel.pages.dev/tw/winter/' },
            { id: 'tw-everland-2park', t: '愛寶樂園＋加勒比海灣 2園門票', s: '吉伊卡哇 Holiday Wish・Winter Spa Cabi 同一天各1次', u: 'https://www.kkday.com/zh-tw/product/21246?cid=28242' },
            { id: 'tw-everland-1day', t: '愛寶樂園一日券', s: '吉伊卡哇「Holiday Wish」12/19〜3/24', u: 'https://www.klook.com/zh-TW/activity/252-everland-seoul/?aid=144469' },
            { id: 'tw-everland-shuttle', t: '首爾⇄愛寶樂園・加勒比海灣 來回接駁車', s: '明洞・弘大・東大門等市區出發', u: 'https://www.klook.com/zh-TW/activity/14421-shuttle-bus-transfers-between-everland-carribean-bay-and-seoul/?aid=144469' },
            { id: 'tw-caribbean-ticket', t: '加勒比海灣門票（電子票）', s: 'Winter Spa Cabi 12/3〜3/1・外國旅客專用', u: 'https://www.kkday.com/zh-tw/product/11866?cid=28242' },
            { id: 'tw-tripcom-everland', t: 'Trip.com 愛寶樂園門票', s: '依日期計價・中文介面預約', u: 'https://www.anrdoezrs.net/click-101947022-15735051?sid=tw-everland&url=https%3A%2F%2Ftw.trip.com%2Ftravel-guide%2Fattraction%2Fyongin-si%2Feverland-10558712%2F' },
            { id: 'kl-lotte-market', t: '樂天城聖誕市集 免費入場券', s: '需預約', u: 'https://www.klook.com/zh-TW/activity/240028-lotte-department-store-christmas-market-free-admission-ticket/?aid=144469' },
            { id: 'kl-lotte-world', t: '樂天世界＋聖誕市集快速通關', s: '₩41,000', u: 'https://www.klook.com/zh-TW/activity/251-lotte-world-seoul/?aid=144469' },
            { id: 'kl-hyundai', t: '首爾現代百貨 聖誕村', s: '外國人門票預約', u: 'https://www.klook.com/zh-TW/activity/182181-fast-track-the-hyundai-seoul-christmas-market-ticket/?aid=144469' },
            { id: 'kl-hanriver', t: '首爾漢江遊船門票', s: '', u: 'https://www.klook.com/zh-TW/activity/6874-eland-han-river-cruise-seoul/?aid=144469' },
            { id: 'cr-hanok', t: '韓屋私人傳統搓澡', s: '女性專用', u: 'https://creatrip.com/zh-TW/spot/14686?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-seolha', t: '弘大韓屋搓澡・頭部SPA', s: 'THE SEOL:HA', u: 'https://creatrip.com/zh-TW/spot/15130?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-hongdae-sauna', t: '弘大 24 小時汗蒸幕', s: '', u: 'https://creatrip.com/zh-TW/spot/13512?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-sparex', t: '東大門 SPAREX 汗蒸幕', s: '', u: 'https://creatrip.com/zh-TW/spot/13261?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-hanbok', t: '景福宮韓服租借', s: '', u: 'https://creatrip.com/zh-TW/spot/11006?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' }
          ]
        },
        {
          key: 'busan', icon: '🚡', label: '釜山', items: [
            { id: 'tw-yeongdo', t: '影島 蓬萊洞物揚場・白淺灘文化村 半日路線・住宿3選', s: '港邊倉庫街咖啡3・美食3・白淺灘・住宿3選', u: 'https://ansimtravel.pages.dev/tw/yeongdo/' },
            { id: 'tw-gwangalli', t: '廣安里跨年倒數 2027・住宿3選', s: '12/31 3,000架無人機＋海邊住宿3選・交通', u: 'https://ansimtravel.pages.dev/tw/gwangalli/' },
            { id: 'kl-skycapsule', t: '釜山天空膠囊列車', s: '青沙浦・海雲台藍線公園', u: 'https://www.klook.com/zh-TW/activity/133293-haeundae-blueline-park-ticket-in-busan/?aid=144469' },
            { id: 'kk-yacht', t: '釜山廣安里遊艇之旅', s: '₩24,000 起', u: 'https://www.kkday.com/zh-tw/product/134684-yacht-holic-busan-yacht-public-tour-gwangan-ri-haeundae-south-korea?cid=28242' },
            { id: 'kk-songdo', t: '松島海上纜車', s: '事前預約・折扣', u: 'https://www.kkday.com/zh-tw/product/19674-busan-air-cruise-songdo-marine-cable-car-ticket-south-korea?cid=28242' },
            { id: 'kl-busanpass', t: 'VISIT BUSAN PASS 釜山通行證', s: '', u: 'https://www.klook.com/zh-TW/activity/81576-visit-busan-pass/?aid=144469' }
          ]
        },
        {
          key: 'luggage', icon: '🧳', label: '行李寄放', items: [
            { id: 'bounce', t: '韓國行李寄放（Bounce）', s: '首爾・釜山・濟州 車站周邊', u: 'https://go.bounce.com/DOSISOFTANSIM4758664' },
            { id: 'radical', t: '首爾行李寄放', s: 'Radical Storage', u: 'https://radicalstorage.tpk.ro/T5tOZWqp' }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- EN */
    en: {
      socials: [
        { k: 'youtube', u: 'https://www.youtube.com/@ansimtravel_en' },
        { k: 'instagram', u: 'https://www.instagram.com/ansimtravel_en/' }
      ],
      featured: ['en-everland-2park', 'en-shinsegae', 'en-seosullagil', 'cr-seouldal'],
      featuredSub: {
        'en-shinsegae': 'Wall glows till midnight · shoot after 21:30 · 3 hotels',
        'en-seosullagil': 'World\'s Coolest Neighbourhood 2026 · stone-wall lane + 3 hotels',
        'cr-seouldal': '130 m · 15 min · best at sunset',
        'en-winter': 'All five free · December calendar',
        'en-everland-2park': 'Chiikawa 10 m tree from Dec 19 · spa same day',
        'kl-skycapsule': 'Haeundae Blueline Park, Busan',
        'kl-busanpass': '30+ attractions, one pass',
        'kl-lotte-market': 'December only, free entry',
        'kk-songdo': 'Songdo Beach, Busan — book ahead'
      },
      sections: [
        {
          key: 'hotel', icon: '🏨', label: 'Hotels', items: [
            { id: 'en-tripcom-hotel', t: 'Trip.com — Seoul hotels', s: 'Free cancellation on most rooms', u: 'https://www.anrdoezrs.net/click-101947027-15735051?sid=en-hotel&url=https%3A%2F%2Fwww.trip.com%2Fhotels%2Flist%3Fcity%3D274%26locale%3Den-XX' },
            { id: 'st-seoul', t: 'Seoul hotels — compare prices', s: 'Booking.com · Agoda · Expedia', u: 'https://go.stay22.com/ansimtravel/xRSHJZse8p' },
            { id: 'st-grandjosun', t: 'Grand Josun Busan', s: 'Haeundae Beach · ocean view', u: 'https://go.stay22.com/ansimtravel/aZoPcwkGem' },
            { id: 'st-annex', t: 'The Annex Jeju', s: 'Hot spring · glass-walled pool', u: 'https://trip.stay22.com/ansimtravel/qQ9eqVo8-5' }
          ]
        },
        {
          key: 'transport', icon: '🚇', label: 'Transport & eSIM', items: [
            { id: 'kl-korea-rail', t: 'KTX tickets — Seoul ↔ Busan', s: 'Official Korail partner · 3 months ahead', u: 'https://www.klook.com/en-US/korea-rail/?aid=144469' },
            { id: 'kl-tmoney', t: 'T-money card — pick up at Incheon Airport', s: '₩10,000 loaded', u: 'https://www.klook.com/en-US/activity/18054-klook-t-money-card-seoul/?aid=144469' },
            { id: 'kiwitaxi', t: 'Incheon Airport → Seoul private transfer', s: 'Fixed fare, English driver', u: 'https://kiwitaxi.tpk.ro/g91wUxiN' },
            { id: 'en-tripcom-airport', t: 'Trip.com — Incheon ⇄ Seoul transfer', s: 'Fixed price · free wait if your flight is delayed', u: 'https://www.dpbolvw.net/click-101947027-15735051?sid=en-airport&url=https%3A%2F%2Fwww.trip.com%2Fairport-transfers%2Fairport-icn%2F%3Flocale%3Den-XX' },
            { id: 'airalo', t: 'Korea eSIM — ready before you land', s: 'Airalo', u: 'https://airalo.tpk.ro/olLfRpYq' }
          ]
        },
        {
          key: 'seoul', icon: '🏙️', label: 'Seoul', items: [
            { id: 'en-shinsegae', t: 'Myeongdong — Shinsegae Square night route', s: 'Gomtang → photo spot → 3 hotels, 3–9 min walk', u: 'https://ansimtravel.pages.dev/en/shinsegae/' },
            { id: 'en-seosullagil', t: 'Seosullagil — one-day route · Jongno 3-ga', s: 'World\'s Coolest Neighbourhood 2026 · stone-wall lunch · hanok café · 3 hotels', u: 'https://ansimtravel.pages.dev/en/seosullagil/' },
            { id: 'cr-seouldal', t: 'SEOULDAL boarding pass — Yeouido balloon', s: '130 m · 15 min · foreigner-only ticket', u: 'https://creatrip.com/en/spot/14896?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'en-tripcom-tour', t: 'Trip.com — Seoul tours & tickets', s: 'Book ahead · QR entry on the day', u: 'https://www.dpbolvw.net/click-101947027-15735051?sid=en-tour&url=https%3A%2F%2Fwww.trip.com%2Fthings-to-do%2Flist%3Fcity%3D274%26locale%3Den-XX' },
            { id: 'en-winter', t: '2026 Seoul Winter Festival — 5 free light spots', s: '12.11–1.31 · hours & subway exits', u: 'https://ansimtravel.pages.dev/en/winter/' },
            { id: 'en-everland-2park', t: 'Everland + Caribbean Bay 2-park ticket', s: 'Chiikawa Holiday Wish · Winter Spa Cabi, once each same day', u: 'https://www.kkday.com/en-us/product/21246?cid=28242' },
            { id: 'en-everland-1day', t: 'Everland 1-day ticket', s: 'Chiikawa “Holiday Wish” Dec 19 – Mar 24', u: 'https://www.klook.com/en-US/activity/252-everland-seoul/?aid=144469' },
            { id: 'en-everland-shuttle', t: 'Seoul ⇄ Everland & Caribbean Bay round-trip shuttle', s: 'From Myeongdong, Hongdae, Dongdaemun and more', u: 'https://www.klook.com/en-US/activity/14421-shuttle-bus-transfers-between-everland-carribean-bay-and-seoul/?aid=144469' },
            { id: 'en-caribbean-ticket', t: 'Caribbean Bay e-ticket', s: 'Winter Spa Cabi Dec 3 – Mar 1 · for foreign visitors', u: 'https://www.kkday.com/en-us/product/11866?cid=28242' },
            { id: 'en-tripcom-everland', t: 'Trip.com — Everland tickets', s: 'Date-based pricing · book in English', u: 'https://www.anrdoezrs.net/click-101947027-15735051?sid=en-everland&url=https%3A%2F%2Fwww.trip.com%2Ftravel-guide%2Fattraction%2Fyongin-si%2Feverland-10558712%2F%3Flocale%3Den-XX' },
            { id: 'kl-lotte-market', t: 'Lotte Town Christmas Market', s: 'Free timed-entry ticket', u: 'https://www.klook.com/en-US/activity/240028-lotte-department-store-christmas-market-free-admission-ticket/?aid=144469' },
            { id: 'kl-lotte-world', t: 'Lotte World + market fast pass', s: '₩41,000', u: 'https://www.klook.com/en-US/activity/251-lotte-world-seoul/?aid=144469' },
            { id: 'kl-hanriver', t: 'Han River E-land cruise tickets', s: '', u: 'https://www.klook.com/en-US/activity/6874-eland-han-river-cruise-seoul/?aid=144469' },
            { id: 'cr-sparex', t: 'Korean sauna & jjimjilbang, Dongdaemun', s: 'Creatrip', u: 'https://creatrip.com/en/spot/13261?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' }
          ]
        },
        {
          key: 'busan', icon: '🚡', label: 'Busan', items: [
            { id: 'en-yeongdo', t: 'Yeongdo — Bongnae-dong Wharf & Huinnyeoul half-day · 3 hotels', s: 'Harbour café wharf 3 · food 3 · Huinnyeoul · 3 hotels', u: 'https://ansimtravel.pages.dev/en/yeongdo/' },
            { id: 'en-gwangalli', t: 'Gwangalli Countdown 2027 · 3 beach hotels', s: '12/31 3,000 drones + 3 beachfront hotels · access', u: 'https://ansimtravel.pages.dev/en/gwangalli/' },
            { id: 'kl-skycapsule', t: 'Busan Sky Capsule', s: 'Haeundae Blueline Park', u: 'https://www.klook.com/en-US/activity/133293-haeundae-blueline-park-ticket-in-busan/?aid=144469' },
            { id: 'kk-yacht', t: 'Gwangalli yacht tour', s: 'From ₩24,000', u: 'https://www.kkday.com/en/product/134684-yacht-holic-busan-yacht-public-tour-gwangan-ri-haeundae-south-korea?cid=28242' },
            { id: 'kk-songdo', t: 'Songdo Marine Cable Car', s: 'Advance ticket', u: 'https://www.kkday.com/en/product/19674?cid=28242' },
            { id: 'kl-busanpass', t: 'Visit Busan Pass', s: 'Free entry to 30+ attractions', u: 'https://www.klook.com/en-US/activity/81576-visit-busan-pass/?aid=144469' }
          ]
        },
        {
          key: 'luggage', icon: '🧳', label: 'Luggage storage', items: [
            { id: 'bounce', t: 'Luggage storage in Korea', s: 'Seoul · Busan · Jeju & more', u: 'https://go.bounce.com/DOSISOFTANSIM4758664' }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- ES */
    es: {
      socials: [
        { k: 'youtube', u: 'https://www.youtube.com/@ansimtravel_es' },
        { k: 'instagram', u: 'https://www.instagram.com/ansimtravel_es/' }
      ],
      featured: ['es-seosullagil', 'es-shinsegae', 'cr-seouldal', 'es-winter'],
      featuredSub: {
        'es-seosullagil': 'El barrio más cool del mundo 2026 · callejón del muro + 3 hoteles',
        'es-shinsegae': 'Fachada hasta medianoche · fotos después de las 21:30 · 3 hoteles',
        'cr-seouldal': '130 m · 15 min · mejor al atardecer',
        'es-winter': 'Los cinco gratis · calendario de diciembre',
        'kl-skycapsule': 'Haeundae Blueline Park, Busan',
        'kl-busanpass': 'Más de 30 atracciones con un pase',
        'kl-lotte-market': 'Solo en diciembre, entrada gratis',
        'kk-songdo': 'Playa de Songdo, Busan — reserva antes'
      },
      sections: [
        {
          key: 'hotel', icon: '🏨', label: 'Hoteles', items: [
            { id: 'es-tripcom-hotel', t: 'Trip.com — hoteles en Seúl', s: 'Cancelación gratis en muchas habitaciones', u: 'https://www.kqzyfj.com/click-101935041-15735051?sid=es-hotel&url=https%3A%2F%2Fes.trip.com%2Fhotels%2Flist%3Fcity%3D274' },
            { id: 'st-seoul', t: 'Hoteles en Seúl — compara precios', s: 'Booking.com · Agoda · Expedia', u: 'https://go.stay22.com/ansimtravel/xRSHJZse8p' },
            { id: 'st-grandjosun', t: 'Grand Josun Busan', s: 'Playa de Haeundae, vistas al mar', u: 'https://go.stay22.com/ansimtravel/aZoPcwkGem' },
            { id: 'st-annex', t: 'The Annex Jeju', s: 'Aguas termales · piscina de cristal', u: 'https://trip.stay22.com/ansimtravel/QArxZcZpX9' }
          ]
        },
        {
          key: 'transport', icon: '🚇', label: 'Transporte y eSIM', items: [
            { id: 'kl-korea-rail', t: 'Billetes KTX — Seúl ↔ Busan', s: 'Socio oficial de Korail · con 3 meses de antelación', u: 'https://www.klook.com/en-US/korea-rail/?aid=144469' },
            { id: 'kl-tmoney', t: 'Tarjeta T-money — recógela en el aeropuerto de Incheon', s: '₩10,000 cargados', u: 'https://www.klook.com/en-US/activity/18054-klook-t-money-card-seoul/?aid=144469' },
            { id: 'kiwitaxi', t: 'Traslado privado aeropuerto de Incheon → Seúl', s: 'Tarifa fija, conductor que habla inglés', u: 'https://kiwitaxi.tpk.ro/g91wUxiN' },
            { id: 'es-tripcom-airport', t: 'Trip.com — traslado Incheon ⇄ Seúl', s: 'Precio fijo · espera gratis si el vuelo se retrasa', u: 'https://www.jdoqocy.com/click-101935041-15735051?sid=es-airport&url=https%3A%2F%2Fes.trip.com%2Fairport-transfers%2Fairport-icn%2F' },
            { id: 'airalo', t: 'eSIM de Corea — lista antes de aterrizar', s: 'Datos para Corea, sin SIM física', u: 'https://airalo.tpk.ro/olLfRpYq' }
          ]
        },
        {
          key: 'seoul', icon: '🏙️', label: 'Seúl', items: [
            { id: 'es-shinsegae', t: 'Myeongdong — ruta nocturna Shinsegae Square', s: 'Gomtang → punto foto → 3 hoteles a 3–9 min', u: 'https://ansimtravel.pages.dev/es/shinsegae/' },
            { id: 'es-seosullagil', t: 'Seosullagil — ruta de un día · Jongno 3-ga', s: 'El barrio más cool del mundo 2026 · almuerzo junto al muro · café hanok · 3 hoteles', u: 'https://ansimtravel.pages.dev/es/seosullagil/' },
            { id: 'cr-seouldal', t: 'SEOULDAL — globo de Yeouido', s: '130 m · 15 min · entrada para extranjeros', u: 'https://creatrip.com/es/spot/14896?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'es-tripcom-tour', t: 'Trip.com — tours y entradas en Seúl', s: 'Reserva con antelación · entrada con QR', u: 'https://www.jdoqocy.com/click-101935041-15735051?sid=es-tour&url=https%3A%2F%2Fes.trip.com%2Fthings-to-do%2Flist%3Fcity%3D274' },
            { id: 'es-winter', t: 'Festival de Invierno de Seúl 2026 — 5 lugares gratis', s: '12.11–1.31 · horarios y salidas de metro', u: 'https://ansimtravel.pages.dev/es/winter/' },
            { id: 'kl-lotte-market', t: 'Mercado navideño de Lotte Town', s: 'Entrada gratuita con hora reservada', u: 'https://www.klook.com/en-US/activity/240028-lotte-department-store-christmas-market-free-admission-ticket/?aid=144469' },
            { id: 'kl-lotte-world', t: 'Lotte World + pase rápido del mercado', s: '₩41,000', u: 'https://www.klook.com/en-US/activity/251-lotte-world-seoul/?aid=144469' },
            { id: 'kl-hanriver', t: 'Crucero por el río Han (E-land)', s: '', u: 'https://www.klook.com/en-US/activity/6874-eland-han-river-cruise-seoul/?aid=144469' },
            { id: 'cr-sparex', t: 'Sauna coreana y jjimjilbang, Dongdaemun', s: 'Creatrip', u: 'https://creatrip.com/en/spot/13261?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' }
          ]
        },
        {
          key: 'busan', icon: '🚡', label: 'Busan', items: [
            { id: 'es-yeongdo', t: 'Yeongdo — muelle de Bongnae-dong y Huinnyeoul · medio día · 3 hoteles', s: 'Calle de cafés del puerto · comida 3 · 3 hoteles', u: 'https://ansimtravel.pages.dev/es/yeongdo/' },
            { id: 'es-gwangalli', t: 'Gwangalli — cuenta atrás 2027 · 3 hoteles', s: '31/12 · 3.000 drones en Busan · 3 hoteles a 1–2 min de la playa', u: 'https://ansimtravel.pages.dev/es/gwangalli/' },
            { id: 'kl-skycapsule', t: 'Sky Capsule de Busan', s: 'Haeundae Blueline Park', u: 'https://www.klook.com/en-US/activity/133293-haeundae-blueline-park-ticket-in-busan/?aid=144469' },
            { id: 'kk-yacht', t: 'Paseo en yate por Gwangalli', s: 'Desde ₩24,000', u: 'https://www.kkday.com/en/product/134684-yacht-holic-busan-yacht-public-tour-gwangan-ri-haeundae-south-korea?cid=28242' },
            { id: 'kk-songdo', t: 'Teleférico marino de Songdo', s: 'Entrada anticipada', u: 'https://www.kkday.com/en/product/19674?cid=28242' },
            { id: 'kl-busanpass', t: 'Visit Busan Pass', s: 'Entrada gratis a más de 30 atracciones', u: 'https://www.klook.com/en-US/activity/81576-visit-busan-pass/?aid=144469' }
          ]
        },
        {
          key: 'luggage', icon: '🧳', label: 'Consigna de equipaje', items: [
            { id: 'bounce', t: 'Consigna de equipaje en Corea', s: 'Seúl · Busan · Jeju y más', u: 'https://go.bounce.com/DOSISOFTANSIM4758664' }
          ]
        }
      ]
    },

    /* ---------------------------------------------------------------- AR */
    ar: {
      socials: [
        { k: 'youtube', u: 'https://www.youtube.com/@ansimtravel_ar' },
        { k: 'instagram', u: 'https://www.instagram.com/ansimtravel_ar/' }
      ],
      featured: ['ar-seosullagil', 'ar-shinsegae', 'cr-seouldal', 'ar-winter'],
      featuredSub: {
        'ar-seosullagil': 'أروع حي في العالم 2026 · زقاق الجدار الحجري و3 فنادق',
        'ar-shinsegae': 'الواجهة حتى منتصف الليل · التصوير بعد 21:30 · 3 فنادق',
        'cr-seouldal': '130 مترًا · 15 دقيقة · الحجز بالإنجليزية',
        'ar-winter': 'الخمسة مجانية · تقويم ديسمبر',
        'kl-signiel': 'إطلالة برج لوتي — الحجز بالإنجليزية',
        'kl-lotte-market': 'ديسمبر فقط — دخول مجاني',
        'kk-yacht': 'من 24,000 وون'
      },
      sections: [
        {
          key: 'hotel', icon: '🏨', label: 'الفنادق', items: [
            { id: 'ar-tripcom-hotel', t: 'Trip.com — فنادق سيول', s: 'إلغاء مجاني في معظم الغرف', u: 'https://www.tkqlhce.com/click-101947030-15735051?sid=ar-hotel&url=https%3A%2F%2Fwww.trip.com%2Fhotels%2Flist%3Fcity%3D274%26locale%3Dar-XX' },
            { id: 'st-seoul', t: 'قارِن أسعار فنادق سيول', s: 'Booking.com · Agoda · Expedia', u: 'https://go.stay22.com/ansimtravel/Xz-GgKQnHw' },
            { id: 'kl-signiel', t: 'سيغنيل سيول — فندق في برج لوتي', s: 'الحجز بالإنجليزية', u: 'https://www.klook.com/en-AE/hotels/detail/558233-signiel-seoul/?aid=144469' },
            { id: 'kl-fourseasons', t: 'فورسيزونز سيول — خمس نجوم في وسط المدينة', s: '', u: 'https://www.klook.com/en-AE/search/result/?query=Four+Seasons+Hotel+Seoul&aid=144469' },
            { id: 'kl-banyan', t: 'بان يان تري كلوب آند سبا', s: 'منتجع في وسط سيول', u: 'https://www.klook.com/en-AE/search/result/?query=Banyan+Tree+Club+Seoul&aid=144469' },
            { id: 'kl-parkhyatt', t: 'بارك حياة سيول — فندق في كانغنام', s: '', u: 'https://www.klook.com/en-AE/search/result/?query=Park+Hyatt+Seoul&aid=144469' },
            { id: 'kl-shilla', t: 'فندق شيلا سيول — الفخامة الكلاسيكية', s: '', u: 'https://www.klook.com/en-AE/search/result/?query=The+Shilla+Seoul&aid=144469' },
            { id: 'st-grandjosun', t: 'غراند جوسون بوسان', s: 'شاطئ هايونداي · إطلالات بحرية', u: 'https://go.stay22.com/ansimtravel/aZoPcwkGem' },
            { id: 'st-annex', t: 'ذا أنيكس جيجو', s: 'ينابيع ساخنة · مسبح بجدران زجاجية', u: 'https://trip.stay22.com/ansimtravel/q4zJfWdrH2' }
          ]
        },
        {
          key: 'transport', icon: '✈️', label: 'المطار والتنقل', items: [
            { id: 'kl-korea-rail', t: 'تذاكر قطار KTX — سيول ↔ بوسان', s: 'شريك كوريل — الحجز بالإنجليزية', u: 'https://www.klook.com/en-AE/korea-rail/?aid=144469' },
            { id: 'kiwitaxi-ar', t: 'سيارة خاصة من مطار إنتشون إلى سيول', s: 'بريميوم حتى ٦ أشخاص', u: 'https://kiwitaxi.tpk.ro/XRwxKu0v' },
            { id: 'ar-tripcom-airport', t: 'Trip.com — توصيل مطار إنتشون ⇄ سيول', s: 'سعر ثابت · انتظار مجاني عند تأخر الرحلة', u: 'https://www.kqzyfj.com/click-101947030-15735051?sid=ar-airport&url=https%3A%2F%2Fwww.trip.com%2F%3Flocale%3Dar-XX' },
            { id: 'tp-welcome', t: 'استقبال باسمك في المطار', s: 'Welcome Pickups — سائق يتحدث الإنجليزية', u: 'https://tp.media/r?campaign_id=627&marker=812611&p=8919&sub_id=wp_icn_ar&trs=607502&u=https%253A%252F%252Fwww.welcomepickups.com%252Fseoul%252Fairport-transfer%252F' },
            { id: 'tp-gettransfer', t: 'ليموزين وسيارات فاخرة مع سائق', s: 'GetTransfer — اختر الفئة', u: 'https://tp.media/r?campaign_id=147&marker=812611&p=4439&sub_id=gt_icn_ar&trs=607502&u=https%253A%252F%252Fgettransfer.com%252Fen%252Fdirections%252Fsouthkorea%252Fseoul%252Fairports%252Ficn' },
            { id: 'kl-escort', t: 'مرافقة VIP في مطار إنتشون', s: 'والمسار السريع للمؤهلين فقط', u: 'https://www.klook.com/en-AE/activity/165331-incheon-airport-private-escort-service-fast-track-service/?aid=144469' },
            { id: 'kl-muslim', t: 'سيارة مسلم فرندلي مع سائق — يوم كامل', s: '', u: 'https://www.klook.com/en-AE/activity/127691-muslim-friendly-seoul-car-charter/?aid=144469' },
            { id: 'airalo-ar', t: 'شريحة بيانات eSIM لكوريا', s: 'تبدأ من ٤ دولارات — Airalo', u: 'https://airalo.tpk.ro/EZHaaJn6' }
          ]
        },
        {
          key: 'seoul', icon: '🏙️', label: 'سيول', items: [
            { id: 'ar-shinsegae', t: 'ميونغدونغ — جولة شينسيغيه سكوير الليلية', s: 'غومتانغ ← موقع التصوير ← 3 فنادق على 3–9 دقائق', u: 'https://ansimtravel.pages.dev/ar/shinsegae/' },
            { id: 'ar-seosullagil', t: 'سوسونلاغيل — مسار يوم واحد · جونغنو 3-غا', s: 'أروع حي في العالم 2026 · غداء على الجدار · مقهى هانوك · 3 فنادق', u: 'https://ansimtravel.pages.dev/ar/seosullagil/' },
            { id: 'cr-seouldal', t: '«سيول دال» — منطاد حديقة يويو', s: '130 مترًا · 15 دقيقة · الحجز بالإنجليزية', u: 'https://creatrip.com/en/spot/14896?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'ar-tripcom-tour', t: 'Trip.com — جولات وتذاكر سيول', s: 'احجز مسبقًا · دخول بـ QR', u: 'https://www.dpbolvw.net/click-101947030-15735051?sid=ar-tour&url=https%3A%2F%2Fwww.trip.com%2Fthings-to-do%2Flist%3Fcity%3D274%26locale%3Dar-XX' },
            { id: 'ar-winter', t: 'مهرجان سيول الشتوي 2026 — خمسة أماكن مجانية', s: '12.11–1.31 · المواعيد ومخارج المترو', u: 'https://ansimtravel.pages.dev/ar/winter/' },
            { id: 'kl-lotte-market', t: 'سوق كريسماس لوتي تاون 2026', s: 'تذكرة دخول مجانية', u: 'https://www.klook.com/en-US/activity/240028-lotte-department-store-christmas-market-free-admission-ticket/?aid=144469' },
            { id: 'kl-lotte-world', t: 'لوتي وورلد + أولوية دخول السوق', s: '41,000 وون', u: 'https://www.klook.com/en-US/activity/251-lotte-world-seoul/?aid=144469' },
            { id: 'kl-temple', t: 'عشاء خاص: مطبخ المعبد الحاصل على ميشلان', s: 'بلا لحم ولا كحول', u: 'https://www.klook.com/en-AE/activity/214126-seoul-private-premium-buddhist-temple-journey-michelin-dining/?aid=144469' },
            { id: 'cr-spa15528', t: 'سبا خاص لك وحدك — غرفة ١:١', s: 'في شنشا وأبغوجونغ', u: 'https://creatrip.com/en/spot/15528?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-yacht11442', t: 'يخت خاص على نهر هان — القارب كاملًا لك', s: 'بلا كحول على متنه', u: 'https://creatrip.com/en/spot/11442?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' },
            { id: 'cr-home', t: 'تجارب سيول: عناية بالبشرة وحجوزات محلية', s: 'Creatrip', u: 'https://creatrip.com/?utm_source=AFF-t8umrvl&aff_id=AFF-t8umrvl' }
          ]
        },
        {
          key: 'busan', icon: '🚡', label: 'بوسان', items: [
            { id: 'ar-yeongdo', t: 'يونغدو — ميناء بونغني-دونغ وقرية هيونيول · نصف يوم · 3 فنادق', s: 'شارع مقاهي الميناء · طعام 3 · 3 فنادق', u: 'https://ansimtravel.pages.dev/ar/yeongdo/' },
            { id: 'ar-gwangalli', t: 'غوانغالي — العدّ التنازلي 2027 · 3 فنادق', s: '31/12 · 3,000 طائرة درون في بوسان · 3 فنادق على الشاطئ', u: 'https://ansimtravel.pages.dev/ar/gwangalli/' },
            { id: 'kk-yacht', t: 'جولة يخت غوانغالي في بوسان', s: 'من 24,000 وون — الحجز بالإنجليزية', u: 'https://www.kkday.com/en/product/134684-yacht-holic-busan-yacht-public-tour-gwangan-ri-haeundae-south-korea?cid=28242' }
          ]
        }
      ]
    }
  }
};
