import type { ArticleBlock } from "@/lib/news-blocks";

export const prestonKloseStory = {
  slug: "preston-klose-arkansas-rich-mountain",
  title: "Preston Klose commits to University of Arkansas Rich Mountain",
  date: "November 30, 2026",
  category: "Commit" as const,
  excerpt:
    "Klose will continue his academic and baseball career with the Bucks at University of Arkansas Rich Mountain.",
  image: {
    src: "/images/news/preston-klose-arkansas-rich-mountain.jpg",
    alt: "Preston Klose commitment graphic for University of Arkansas Rich Mountain baseball",
    width: 1206,
    height: 1207,
    focus: "center 42%",
    size: "half" as const,
    expand: true,
    banner: {
      src: "/images/news/preston-klose-arkansas-rich-mountain-banner.jpg",
      width: 1206,
      height: 1207,
      focus: "center",
    },
    card: {
      src: "/images/news/preston-klose-arkansas-rich-mountain-card.jpg",
      width: 800,
      height: 640,
      focus: "center 40%",
    },
  },
  body: [
    "YUKON, OK — Yukon Miller Baseball is proud to announce that Preston Klose has committed to the University of Arkansas Rich Mountain, where he will continue his academic and baseball career.",
    "The 2027 right-hander joins the Bucks, an NJCAA Division II program in Region 2 that plays at Union Bank Field in Mena, Arkansas.",
    "Congratulations to Preston and his family on this outstanding accomplishment! Yukon Miller Baseball looks forward to watching his continued success at the next level!",
  ],
  blocks: [
    {
      type: "p",
      text: "YUKON, OK — Yukon Miller Baseball is proud to announce that Preston Klose has committed to the University of Arkansas Rich Mountain, where he will continue his academic and baseball career.",
    },
    {
      type: "p",
      text: "The 2027 right-hander joins the Bucks, an NJCAA Division II program in Region 2 that plays at Union Bank Field in Mena, Arkansas.",
    },
    {
      type: "p",
      text: "Congratulations to Preston and his family on this outstanding accomplishment! Yukon Miller Baseball looks forward to watching his continued success at the next level!",
    },
  ] satisfies ArticleBlock[],
};
