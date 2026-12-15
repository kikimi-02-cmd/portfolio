export type Project = {
  name: string;
  description: string;
  url?: string;
  noteUrl?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "Door in the Drift",
    description: "吹雪の小屋で扉を開け閉めして、動物たちを迎え入れる 1 ボタンのゲーム。",
    url: "https://kikimi02.itch.io/door-in-the-drift",
    tags: ["Web", "Game"],
  },
  {
    name: "Updraft Relay",
    description: "1 ボタンで遊ぶ、空のミニゲーム。",
    url: "https://kikimi-02-cmd.github.io/updraft-relay/",
    tags: ["Web", "Game"],
  },
  {
    name: "家計簿の自動仕分け",
    description: "Google スプレッドシートの家計簿を自動で仕分けするアドオン。",
    url: "https://workspace.google.com/marketplace/app/%e5%ae%b6%e8%a8%88%e7%b0%bf%e3%81%ae%e8%87%aa%e5%8b%95%e4%bb%95%e5%88%86%e3%81%91/296912741787",
    tags: ["Google Sheets", "Tool"],
  },
  {
    name: "家計の計算機",
    description: "暮らしのお金を計算する無料ツール集。",
    url: "https://seo-factory-phi.vercel.app/tools",
    tags: ["Web", "Tool"],
  },
  {
    name: "ポケモジ",
    description: "ポケモンの名前をカタカナで当てるワードパズル。",
    url: "https://pokemoji.vercel.app",
    tags: ["Web", "Game"],
  },
  {
    name: "ポケGO 個体値チェッカー",
    description: "100%CP 一覧 & IV 計算ツール。",
    url: "https://pokego-iv-0320.vercel.app",
    tags: ["Web", "Tool"],
  },
  {
    name: "PokeGO MyEvent",
    description: "ポケモン GO 当日イベントのダッシュボード。",
    url: "https://pokego-myevent.vercel.app",
    tags: ["Web", "Tool"],
  },
  {
    name: "Rogue Tower Offence",
    description: "進軍オートバトル × ローグライトの放置 RPG。",
    url: "https://roguetoweroffence.vercel.app",
    tags: ["Game", "PWA"],
  },
  {
    name: "和ディフェンス物語",
    description: "詰将棋 × 和風タワーディフェンス。",
    url: "https://grouthtowerdefense.vercel.app",
    tags: ["Web", "Game"],
  },
  {
    name: "Mine Rogue",
    description: "マインスイーパー × ローグライク。",
    url: "https://mine-rogue.vercel.app",
    tags: ["Web", "Game"],
  },
  {
    name: "ふたり旅プランナー",
    description: "カップル・夫婦のための旅行プラン作成ツール。",
    url: "https://futari-trip.vercel.app",
    tags: ["Web", "Couple"],
  },
  {
    name: "ふたりの記念日",
    description: "カップル・夫婦の記念日カウントダウン。",
    url: "https://futari-kinenbi.vercel.app",
    tags: ["Web", "Couple"],
  },
];
