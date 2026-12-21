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

## よくある更新

| やりたいこと | 編集するファイル |
|---|---|
| 価格・品目を変える | `src/data/menu.json`（`price` の数字だけ。`id` は変えない） |
| 住所・営業時間・Instagram など | `src/data/shop.json`（`null` を値に置き換えると「確認中」が消える） |
| 写真を差し替える | 画像を `public/images/` に置いて `src/data/images.json` のパスを書き換え。全部差し替えたら `"placeholder": false` |
| 画面の文言 | `src/i18n/ja.ts`（他言語は `src/i18n/<言語>.ts`） |
| 新しい品目の翻訳 | 各言語ファイルに `'item.<id>': '訳'` を追加（無ければ日本語で表示される） |

営業時間の書き方（`shop.json`）:

```json
"hours": [
  { "days": ["Mo","Tu","We","Th","Fr","Sa","Su"], "opens": "11:00", "closes": "14:00" },
  { "days": ["Mo","Tu","We","Th","Fr","Sa","Su"], "opens": "18:00", "closes": "22:00" }
]
```

## 公開前チェック（要確認）

未確定の箇所は HTML に `<!-- TODO: 要確認 ... -->` が出ます。`npm run build` 後に次で一覧できます。

```bash
grep -o '<!-- TODO[^>]*>' dist/index.html
```

- 住所／地図埋め込み（`map_embed_query`）
- 営業時間・定休日
- 電話番号が店舗代表番号か（`tel_confirmed`）
- Instagram アカウント名
- 魚辛の辛さ1段階目の名前、うま塩唐揚げの価格
- 駐車場・支払い方法・席
- アルバイト応募の LINE URL
- 写真・ロゴ使用の許可、公開の最終OK（`photos_confirmed` / `logo_confirmed`）
- 公開URL（`astro.config.mjs` の `SITE`）
- 翻訳（機械翻訳）をネイティブにチェック

## 公開（お店のOKが出てから）

リポジトリ: https://github.com/oga-0923/kaizanHP （非公開・現在は未公開）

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
   （このワークフローは手動実行のみ。push しただけでは公開されない。価格などを更新したら再度 Run workflow）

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
