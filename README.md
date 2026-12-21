# らーめん・つけ麺 海山 浜松店 ホームページ

Astro製の静的サイト。日本語（既定）＋10言語、スマホファースト。

## ローカルで確認する

Node は `~/.local/node` にあります（PATHに入っていないので、毎回先頭で通す）。

```bash
cd ~/Downloads/kaizan-hp
export PATH="$HOME/.local/node/bin:$PATH"
npm install        # 初回だけ
npm run dev        # → http://localhost:4321/
```

iPhone で見るとき（Mac と同じWi-Fi）: `npm run dev -- --host` を実行し、表示された `Network:` のURLを iPhone の Safari で開きます。

本番と同じ形で確認: `npm run build && npm run preview`

## どこを編集すると、どこに反映されるか

基本は `src/data/` の3ファイルだけです。1か所直すと、11言語すべてのページに反映されます（「訳も直す」と書いたものを除く）。

### 店舗情報: `src/data/shop.json`

| 項目 | 反映される場所 |
|---|---|
| `hours` | トップの「営業時間」、店舗情報の表、検索エンジン向けデータ |
| `closed` | トップの「定休日」、店舗情報の表（曜日名は各言語に自動変換） |
| `tel` | 店舗情報の電話番号、画面下の「電話」ボタン、「電話をかける」、求人の「電話で応募」、検索エンジン向けデータ |
| `postal_code` `address_region` `address_locality` `address_street` | 店舗情報の住所、検索エンジン向けデータ |
| `address_en` | 外国語ページの住所（英語表記） |
| `map_embed_query` | 店舗情報に埋め込まれた地図の位置 |
| `map_url` | 「地図で見る」「Googleマップで開く」と画面下の「地図」ボタンのリンク先 |
| `instagram` | 店舗情報のInstagram（@なしで書く）、検索エンジン向けデータ |
| `service_options` `parking` `payment` `seats` | 店舗情報の「利用方法」「駐車場」「お支払い」「席」 |
| `location_note` | トップの赤い札、店舗情報の「場所」 |
| `recruit` | 求人の時給・シフト。`line_url` を入れると「LINEで応募」ボタンが出る |

住所を変えるときは、日本語の住所・`address_en`・`map_embed_query`・`map_url` をまとめて直します。
`parking` `payment` `seats` を `null` にすると「確認中」に戻ります。`_` で始まる行はメモなので、画面には出ません。

**合言葉の一覧**（各言語に自動で訳される）

| 項目 | 書ける合言葉 |
|---|---|
| `service_options` | `dinein` 店内飲食 / `delivery` 宅配 |
| `parking` | `parking_yes` あり |
| `payment` | `cash` 現金 / `paypay` PayPay |
| `seats` | `counter` カウンター席 / `zashiki` 座敷 |

一覧にない言葉も `["cash", "paypay", "楽天ペイ"]` のように書けます。その言葉は全言語で同じ文字のまま出ます。
訳も付けたいときは、`src/i18n/` の各言語ファイルに `'option.<合言葉>': '訳'` を足します。

### メニュー: `src/data/menu.json`

| 項目 | 反映される場所 |
|---|---|
| `price` | お品書きの価格、検索エンジン向けデータ |
| `name` | お品書きの品名。外国語の品名は変わらないので `'item.<id>'` の訳も直す |
| `ramen.series` の `name` `tag` `description` | 「こだわりの6つのスープ」（`name` と `tag` はお品書きにも出る）。訳は `'series.<id>.…'` |
| `tsukemen.sizes` | 「つけ麺の麺量」の表（`grams` で棒の長さが変わる） |
| `noodles` | 「麺の選び方」 |
| `services` | 「ご案内」 |

`menu.json` の日本語の文章を変えたときは、外国語ページは古い訳のままなので `src/i18n/<言語>.ts` の訳も直します（価格やグラム数は訳の修正不要）。
`id` は写真と訳のひも付けに使うので変えないでください。品目を足すときは、同じ形の `{ ... }` を1つ足します。

### 写真: `public/images/` と `src/data/images.json`

画像を `public/images/` に置き、`images.json` のパスを書き換えます。

| 項目 | 反映される場所 |
|---|---|
| `hero` | トップの大きな写真 |
| `logo` | 左上のロゴ |
| `ogp` | LINEやSNSでリンクを送ったときの画像 |
| `series` | 「6つのスープ」の写真、お品書きの見出し写真 |
| `items` | つけ麺と「頂き！」の写真 |
| `placeholder` | `false` にすると「写真はイメージです」が消える |

### 文言・色・並び順

| やりたいこと | 編集する場所 |
|---|---|
| キャッチコピーや見出しを変える | `src/i18n/ja.ts` の `hero.catch1` など（他言語は `src/i18n/<言語>.ts`） |
| 検索結果に出るタイトル・説明文 | `src/i18n/<言語>.ts` の `meta.title` `meta.description` |
| サイト全体の色 | `src/styles/global.css` の先頭 `:root`（`--red` 赤、`--yellow` 黄、`--ink` 背景） |
| セクションの順番を変える・消す | `src/components/Page.astro` の `<Soups … />` などの行を入れ替える・消す |

### 書き間違えやすい点

- 項目の区切りに `,` が必要。最後の項目の後ろには付けない
- 文字は `"` で囲む。価格などの数字は囲まない
- 間違えると `npm run build` がエラーになるので、公開前に必ず実行する

営業時間の書き方（`shop.json`）:

```json
"hours": [
  { "days": ["Mo","Tu","We","Th","Fr","Sa"], "opens": "11:00", "closes": "14:00" },
  { "days": ["Mo","Tu","We","Th","Fr","Sa"], "opens": "18:00", "closes": "22:00" }
]
```

定休日も曜日コードで書きます（各言語の曜日名に自動変換）: `"closed": ["Su"]`

## 公開前チェック（要確認）

未確定の箇所は HTML に `<!-- TODO: 要確認 ... -->` が出ます。`npm run build` 後に次で一覧できます。

```bash
grep -o '<!-- TODO[^>]*>' dist/index.html
```

- 住所・営業時間・定休日・電話・Instagram は Google マップから転記済み（2026-12-21）。お店に最終確認
- 宅配の対応サービス・注文方法
- 魚辛の辛さ1段階目の名前、うま塩唐揚げの価格
- 駐車場の台数・場所
- アルバイト応募の LINE URL
- 写真・ロゴ使用の許可、公開の最終OK（`photos_confirmed` / `logo_confirmed`）
- 公開URL（`astro.config.mjs` の `SITE`）
- 翻訳（機械翻訳）をネイティブにチェック

## 公開（お店のOKが出てから）

リポジトリ: https://github.com/oga-0923/kaizanHP （main に push すると自動で公開）

**注意**: GitHub Pages は、無料プランだとリポジトリを「公開」にしないと使えません（非公開のまま使うには GitHub Pro が必要）。ソースを非公開のまま無料で出したいなら Netlify（方法B）。

### 方法A: GitHub Pages
📱 [海山ホームページを開く](https://oga-0923.github.io/kaizanHP/)

1. `gh` に workflow 権限を追加（ブラウザでの承認が出る）
   `~/.local/gh-cli/gh_2.104.0_macOS_arm64/bin/gh auth refresh -s workflow`
2. 公開用ワークフローを所定の場所へ移して push
   `mkdir -p .github/workflows && git mv deploy/github-pages.yml .github/workflows/deploy.yml && git commit -m "Pages 公開ワークフローを有効化" && git push`
3. （無料プランの場合）GitHub の Settings → General → Danger Zone → Change visibility → Public
4. Settings → Pages → Build and deployment の Source を「GitHub Actions」にする
5. Actions タブ → Deploy to GitHub Pages → Run workflow
   （2回目以降は不要。main に push すると自動で公開される。1〜2分で反映、古い表示のままなら Ctrl + F5）

自動公開を止めるときは、`.github/workflows/deploy.yml` の `push:` と `branches: [main]` の2行を消します（Run workflow での手動公開だけになる）。

### 方法B: Netlify（ソース非公開のまま・無料）

1. https://app.netlify.com で GitHub 連携 → Add new site → Import an existing project → `kaizanHP`
2. Build command `npm run build` / Publish directory `dist`
3. Environment variables に `SITE` = 割り当てられたURL（例 `https://kaizan-hamamatsu.netlify.app`）を設定
4. Deploy（以後 main に push するたびに自動更新）

どちらも、公開前に「公開前チェック」の TODO をすべて解消すること。

## 構成

```
src/data/        menu.json / shop.json / images.json（データはここだけ）
src/i18n/        言語ごとの訳（ja が基準。訳が無いキーは日本語で表示）
src/components/  各セクション（Hero, Soups, MenuTabs, NoodleGuide, TsukemenSizes, ShopInfo, Recruit…）
src/layouts/     <head>（title / description / OGP / hreflang / 構造化データ）
src/lib/         schema.ts（menu.json → schema.org Restaurant/Menu）
public/images/   仮画像（店内メニュー表の切り抜き）
```
