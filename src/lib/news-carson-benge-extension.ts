import type { ArticleBlock } from "@/lib/news-blocks";

export const carsonBengeExtensionStory = {
  slug: "carson-benge-mets-extension",
  title: "Former Miller Carson Benge signs a Mets extension",
  date: "December 1, 2026",
  category: "News" as const,
  excerpt:
    "The Oklahoma City native, who played at Yukon and Oklahoma State, will stay with New York through 2034.",
  image: {
    src: "/images/news/carson-benge-mets-extension.jpg",
    alt: "Carson Benge smiling in a New York Mets home uniform",
    width: 921,
    height: 1228,
    focus: "center 18%",
    size: "beside" as const,
    alongside: 4,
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
    "YUKON — Carson Benge, who played his high school baseball for the Millers, has signed a contract extension with the New York Mets.",
  ],
  blocks: [
    {
      type: "p",
      text: "YUKON — Carson Benge, who played his high school baseball for the Millers, has signed a contract extension with the New York Mets.",
    },
    {
      type: "p",
      text: "The deal runs from 2027 through 2034, with a club option for 2035. Benge, 23, went from Yukon to Oklahoma State. The Mets took him 19th overall in the 2024 draft.",
    },
    {
      type: "p",
      text: "Former teammates, and the hometown that watched him at Miller Field, are proud of him. They have enjoyed following his success from afar.",
    },
    {
      type: "p",
      text: "In his rookie season, Benge hit .282 with 20 home runs and 22 stolen bases. He was the first Mets rookie, and the 18th rookie in major-league history, to reach 20 home runs and 20 stolen bases in a season. His 168 hits broke the franchise rookie record. Pete Alonso had held it with 155 in 2019.",
    },
    {
      type: "p",
      text: "Among major-league rookies in 2026, Benge tied for the most hits. He was third in stolen bases, fourth in runs with 86, fourth in total bases with 256 and fifth in home runs. He finished second in the National League Rookie of the Year voting.",
    },
    {
      type: "p",
      text: "He was a Rawlings National League Gold Glove finalist in right field. His 10 outfield assists ranked third in the league and tied for sixth in the majors. The fastest, timed at 103.9 mph, was the quickest outfield assist of the season. He had five of the 14 fastest.",
    },
    {
      type: "p",
      text: "Benge was the ninth rookie in major-league history to record 20 home runs, 20 stolen bases and 10 outfield assists in the same season. He played 156 games, tied for the third-most by a Mets rookie.",
    },
    {
      type: "p",
      text: "Yukon already knew how the year started. On Opening Day, March 26 against Pittsburgh, he started in right field and went 1-for-3 with a solo home run, two walks, two runs and a stolen base.",
    },
    {
      type: "p",
      text: "He joined Kaz Matsui as the only Mets to homer in a major-league debut on Opening Day, and he was the second player in major-league history to homer and steal a base on the day he arrived.",
    },
    {
      type: "p",
      text: "“In a short time, Carson has established himself as one of the best young players in the game,” Mets owners Steve and Alex Cohen said. “He plays with grit, hustle and determination every time he takes the field. We’re excited that Carson believes in what we’re building in Queens and wants to be a part of it for years to come.”",
    },
    {
      type: "p",
      text: "“From Opening Day through the final game of the season, Carson made an impact in every facet of the game,” said David Stearns, the Mets’ president of baseball operations. “The work he put in led to a historic rookie season. We’re excited to make this commitment to Carson.”",
    },
    {
      type: "p",
      text: "Benge is from Oklahoma City. He was a Miller before he was a Cowboy. The extension keeps him in New York, and Yukon will keep following from home.",
    },
    {
      type: "gallery",
      expand: true,
      photos: [
        {
          src: "/images/news/carson-benge-extension-graphic.jpg",
          alt: "Graphic announcing Carson Benge’s contract extension with the New York Mets",
          caption: "The Mets released this graphic with the announcement.",
          width: 921,
          height: 1228,
        },
        {
          src: "/images/news/carson-benge-signing.jpg",
          alt: "Carson Benge signing his New York Mets contract extension",
          caption: "Benge signs the contract.",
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
