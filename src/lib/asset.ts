/** public/ 配下のファイルへのパス（GitHub Pages のサブパス公開でも壊れないよう base を付ける） */
export const asset = (p: string) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
