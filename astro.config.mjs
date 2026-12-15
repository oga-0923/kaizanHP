// @ts-check
import { defineConfig } from 'astro/config';

// 公開先が決まったら SITE を本番URLにする（OGP・canonical・hreflangに使われる）
// GitHub Pages のプロジェクトページで公開する場合は BASE を '/kaizan-hp' のようにする
// TODO: 要確認（公開URL）
const SITE = process.env.SITE ?? 'https://kaizan-hamamatsu.example';
const BASE = process.env.BASE ?? '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
});
