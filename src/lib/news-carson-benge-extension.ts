import type { ArticleBlock } from "@/lib/news-blocks";

export const carsonBengeExtensionStory = {
  slug: "carson-benge-mets-extension",
  title: "Carson Benge signs a contract extension with the Mets",
  date: "December 1, 2026",
  category: "News" as const,
  excerpt:
    "The former Yukon Miller and Oklahoma State Cowboy will remain with New York through 2034 after a historic rookie season.",
  image: {
    src: "/images/news/carson-benge-mets-extension.jpg",
    alt: "Carson Benge smiling in a New York Mets home uniform",
    width: 921,
    height: 1228,
    focus: "center 18%",
    size: "beside" as const,
    alongside: 3,
    expand: true,
    banner: {
      src: "/images/news/carson-benge-mets-extension-banner.jpg",
      width: 1600,
      height: 900,
      focus: "center 30%",
    },
    card: {
      src: "/images/news/carson-benge-mets-extension-card.jpg",
      width: 800,
      height: 640,
      focus: "center 22%",
    },
  },
  body: [
    "YUKON, OK — Former Yukon Miller Carson Benge has signed a contract extension with the New York Mets. The club announced Tuesday that the deal covers the 2027 through 2034 seasons, with a club option for 2035.",
  ],
  blocks: [
    {
      type: "p",
      text: "YUKON, OK — Former Yukon Miller Carson Benge has signed a contract extension with the New York Mets. The club announced Tuesday that the deal covers the 2027 through 2034 seasons, with a club option for 2035.",
    },
    {
      type: "p",
      text: "Benge played his high school baseball at Yukon, continued his career at Oklahoma State, and was selected by the Mets in the first round of the 2024 draft. Former teammates and the hometown that watched him at Miller Field have followed every step. They are proud of what he has accomplished, and they have enjoyed following his success from home.",
    },
    {
      type: "p",
      text: "The agreement follows a rookie season the Mets described as historic. Benge, 23, hit .282 with 20 home runs and 22 stolen bases in 2026. He became the first rookie in Mets history, and just the 18th rookie in Major League history, to reach 20 home runs and 20 stolen bases in a single season. He set the franchise’s single-season rookie record with 168 hits, passing the 155 Pete Alonso recorded in 2019.",
    },
    {
      type: "p",
      text: "Among all major-league rookies in 2026, Benge tied for first in hits. He ranked third in stolen bases, fourth in runs with 86, fourth in total bases with 256, and fifth in home runs. He finished second in the National League Rookie of the Year voting.",
    },
    {
      type: "p",
      text: "He was a Rawlings National League Gold Glove finalist in right field. His 10 outfield assists were third-most in the National League and tied for sixth-most in the majors. One of them, clocked at 103.9 mph, was the fastest outfield assist of the 2026 season, and he had five of the 14 fastest. Benge became the ninth rookie in Major League history to record 20 home runs, 20 stolen bases, and 10 outfield assists in the same season. He played in 156 games, tied for the third-most by a Mets rookie.",
    },
    {
      type: "p",
      text: "The year opened in a way Yukon already knows. On Opening Day, March 26 against Pittsburgh, Benge started in right field and went 1-for-3 with a solo home run, two walks, two runs, and a stolen base. He joined Kaz Matsui as the only Mets to homer in a major-league debut on Opening Day. He also became the second player in Major League history to record both a home run and a stolen base in a debut on Opening Day.",
    },
    {
      type: "p",
      text: "“In a short time, Carson has established himself as one of the best young players in the game,” Mets owners Steve and Alex Cohen said. “He plays with grit, hustle and determination every time he takes the field. We’re excited that Carson believes in what we’re building in Queens and wants to be a part of it for years to come. Congratulations to Carson and his family.”",
    },
    {
      type: "p",
      text: "“From Opening Day through the final game of the season, Carson made an impact in every facet of the game,” said David Stearns, the Mets’ president of baseball operations. “The work he put in led to a historic rookie season. We’re excited to make this commitment to Carson, and I look forward to seeing him continue to grow as a player.”",
    },
    {
      type: "p",
      text: "Benge is an Oklahoma City native. He was a Miller before he was a Cowboy, and the Mets made him the 19th overall pick out of Oklahoma State in 2024. The extension keeps him in New York for the years ahead. In Yukon, the people who played with him, and the town that raised him, will keep following.",
    },
    {
      type: "gallery",
      expand: true,
      photos: [
        {
          src: "/images/news/carson-benge-extension-graphic.jpg",
          alt: "Graphic announcing Carson Benge’s contract extension with the New York Mets",
          caption: "The Mets announced the extension on Tuesday.",
          width: 921,
          height: 1228,
        },
        {
          src: "/images/news/carson-benge-signing.jpg",
          alt: "Carson Benge signing his New York Mets contract extension",
          caption: "Benge signs the extension.",
          width: 584,
          height: 778,
        },
      ],
    },
    {
      type: "table",
      caption: "Carson Benge",
      headers: ["", ""],
      rows: [
        ["Contract", "2027–2034, club option for 2035"],
        ["2026", ".282 · 20 HR · 22 SB · 168 hits"],
        ["Rookie record", "Mets single-season hits, 168"],
        ["Award voting", "2nd, NL Rookie of the Year"],
        ["High school", "Yukon"],
        ["College", "Oklahoma State"],
        ["Draft", "Mets · first round, No. 19 · 2024"],
      ],
    },
  ] satisfies ArticleBlock[],
};
