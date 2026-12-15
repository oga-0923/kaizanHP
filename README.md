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

## 公開

- **Netlify**: リポジトリを連携し、Build command `npm run build`、Publish directory `dist`。
- **GitHub Pages**: Actions で `withastro/action` を使う。プロジェクトページ（`https://<user>.github.io/kaizan-hp/`）なら環境変数 `BASE=/kaizan-hp` と `SITE=https://<user>.github.io` を設定。

## 構成

```
src/data/        menu.json / shop.json / images.json（データはここだけ）
src/i18n/        言語ごとの訳（ja が基準。訳が無いキーは日本語で表示）
src/components/  各セクション（Hero, Soups, MenuTabs, NoodleGuide, TsukemenSizes, ShopInfo, Recruit…）
src/layouts/     <head>（title / description / OGP / hreflang / 構造化データ）
src/lib/         schema.ts（menu.json → schema.org Restaurant/Menu）
public/images/   仮画像（店内メニュー表の切り抜き）
```
