// menu.json / shop.json から schema.org の構造化データ（JSON-LD）を作る。
// 未確定（null）の項目は出力しない＝検索エンジンに仮の情報を渡さない。
import menu from '../data/menu.json';
import shop from '../data/shop.json';

type Item = { id: string; name: string; price: number };

const DAY: Record<string, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

function section(name: string, items: Item[]) {
  return {
    '@type': 'MenuSection',
    name,
    hasMenuItem: items.map((i) => ({
      '@type': 'MenuItem',
      name: i.name,
      offers: { '@type': 'Offer', price: i.price, priceCurrency: 'JPY' },
    })),
  };
}

export function buildJsonLd(siteUrl: string, pageUrl: string, imageUrl: string, inLanguage: string) {
  const prices = [
    ...menu.ramen.series.flatMap((s) => s.items),
    ...menu.tsukemen.items,
  ].map((i) => i.price);

  const restaurant: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${siteUrl}#restaurant`,
    name: `${shop.name} ${shop.branch}`,
    alternateName: `${shop.name_en} ${shop.branch}`,
    url: pageUrl,
    image: imageUrl,
    inLanguage,
    servesCuisine: ['ラーメン', 'つけ麺', 'Ramen', 'Tsukemen'],
    priceRange: `¥${Math.min(...prices)}〜¥${Math.max(...prices)}`,
    description: '静岡大学浜松キャンパス前のラーメン・つけ麺店。らーめん・つけ麺とも大盛り無料。',
    hasMenu: {
      '@type': 'Menu',
      name: 'お品書き',
      hasMenuSection: [
        ...menu.ramen.series.map((s) => section(s.name, s.items)),
        section('つけ麺', menu.tsukemen.items),
        section('トッピング', menu.toppings),
        section('ご飯・丼', menu.rice),
        section(menu.sides.title, menu.sides.items),
      ],
    },
  };

  if (shop.tel_confirmed && shop.tel) restaurant.telephone = shop.tel;
  if (shop.address) {
    restaurant.address = {
      '@type': 'PostalAddress',
      streetAddress: shop.address,
      ...(shop.postal_code ? { postalCode: shop.postal_code } : {}),
      addressRegion: '静岡県',
      addressCountry: 'JP',
    };
  }
  if (Array.isArray(shop.hours)) {
    restaurant.openingHoursSpecification = (shop.hours as { days: string[]; opens: string; closes: string }[]).map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => DAY[d] ?? d),
      opens: h.opens,
      closes: h.closes,
    }));
  }
  if (shop.instagram) restaurant.sameAs = [`https://www.instagram.com/${shop.instagram}/`];
  return restaurant;
}
