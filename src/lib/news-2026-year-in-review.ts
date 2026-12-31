import type { Article } from "@/lib/news";
import type { ArticleBlock } from "@/lib/news-blocks";

export const yearInReview2026Story = {
  slug: "2026-year-in-review",
  title: "2026: A year to remember for Yukon Millers Baseball",
  date: "December 30, 2026",
  category: "News" as const,
  excerpt:
    "The Millers finished 32–9, reached the Class 6A state semifinals, sent seniors and commits to the next level, and watched former Millers keep going from college baseball to the big leagues.",
  image: {
    src: "/images/news/yukon-millers-2026-celebration.jpg",
    alt: "Yukon Millers celebrating together on the field after a 2026 game",
    width: 1024,
    height: 682,
    focus: "center 42%",
  },
  body: [
    "YUKON — The Millers played 41 games in 2026, finished 32–9, and took the long road back to the Class 6A state tournament.",
  ],
  blocks: [
    {
      type: "p",
      text: "YUKON — The Millers played 41 games in 2026, finished 32–9, and took the long road back to the Class 6A state tournament. They won the regional over Choctaw, 4–2 and then 7–6, and opened state with a 2–1 quarterfinal win over Deer Creek. The season ended in the semifinals against Edmond Santa Fe. May baseball is the standard the Millers play to, and this group put Yukon back among the last four in 6A.",
    },
    {
      type: "h2",
      text: "The season",
    },
    {
      type: "p",
      text: "The regular season gave the Millers a 29–8 mark before postseason play. They opened with a sweep of Norman, won both games of a March 9 doubleheader against Eisenhower, and took series from Westmoore and Edmond Memorial. The schedule also sent them to the Gulf Coast, where they beat W.S. Neal and Gulf Breeze.",
    },
    {
      type: "p",
      text: "The Millers beat Choctaw 4–2 at Miller Field, then won 7–6 to take the regional and a trip to state. On May 14 they edged Deer Creek 2–1 in the quarterfinals. Edmond Santa Fe ended the run the next afternoon, 12–2.",
    },
    {
      type: "scores",
      title: "2026 postseason",
      groups: [
        {
          label: "Regional",
          lines: ["Yukon 4, Choctaw 2", "Yukon 7, Choctaw 6"],
        },
        {
          label: "State quarterfinal",
          lines: ["Yukon 2, Deer Creek 1"],
        },
        {
          label: "State semifinal",
          lines: ["Edmond Santa Fe 12, Yukon 2"],
        },
      ],
    },
    {
      type: "image",
      src: "/images/news/yukon-millers-2026-regional-champs.jpg",
      alt: "Yukon Millers celebrating with the regional championship plaque after beating Choctaw",
      width: 1024,
      height: 640,
      caption: "Regional champions after the series with Choctaw.",
      expand: true,
    },
    {
      type: "table",
      caption: "2026 at a glance",
      headers: ["", ""],
      rows: [
        ["Record", "32–9"],
        ["Regular season", "29–8"],
        ["Regional", "Choctaw · 4–2 and 7–6"],
        ["State quarterfinal", "Deer Creek · 2–1"],
        ["Finish", "Class 6A state semifinals"],
      ],
    },
    {
      type: "h2",
      text: "The Class of 2026",
    },
    {
      type: "p",
      text: "That club was built around Eddie Fish, Brayden Trogdon, Devon Butler, and Gentry Hoke. Eddie is at Louisiana Tech. Brayden is at Youngstown State. Devon is at USAO. Gentry is headed to Cowley, and he also became Yukon’s 2026 All-State selection. His name now sits on the wall with Carson Benge, Colton Strange, Chance Owens, and Grady Hoke.",
    },
    {
      type: "people",
      items: [
        {
          title: "Eddie Fish — Louisiana Tech",
          image: {
            src: "/images/news/eddie-fish-louisiana-tech.jpg",
            alt: "Eddie Fish in a Louisiana Tech uniform, holding a glove",
            width: 382,
            height: 720,
          },
          paragraphs: [
            "Fish is continuing as an infielder for the Bulldogs after a Yukon career that put him in the middle of this year’s run.",
          ],
        },
        {
          title: "Brayden Trogdon — Youngstown State",
          image: {
            src: "/images/news/brayden-trogdon-youngstown.jpg",
            alt: "Brayden Trogdon in a Youngstown State uniform, holding a glove in front of his face",
            width: 720,
            height: 640,
          },
          paragraphs: [
            "Trogdon is joining the Penguins pitching staff after developing into a dependable arm for the Millers.",
          ],
        },
        {
          title: "Devon Butler — USAO",
          image: {
            src: "/images/news/devon-butler-usao.jpg",
            alt: "Devon Butler commitment graphic for the University of Science and Arts of Oklahoma",
            width: 550,
            height: 640,
          },
          paragraphs: [
            "Butler is taking the next step with the Drovers at the University of Science and Arts of Oklahoma.",
          ],
        },
        {
          title: "Gentry Hoke — Cowley",
          image: {
            src: "/images/news/gentry-hoke-cowley.jpg",
            alt: "Gentry Hoke commitment graphic for Cowley College",
            width: 480,
            height: 640,
          },
          paragraphs: [
            "Hoke is headed to Cowley College. He is also Yukon’s 2026 All-State selection.",
          ],
        },
      ],
    },
    {
      type: "h2",
      text: "The next class of Millers",
    },
    {
      type: "p",
      text: "Seven Yukon players announced college commitments this year. Five of them signed on November 11 in the Yukon High School gym. Charles Copus and Preston Klose followed later that month.",
    },
    {
      type: "image",
      src: "/images/news/yukon-signing-day-2026.jpg",
      alt: "Five Yukon Baseball players and the coaching staff at the November 11 signing ceremony in the Yukon High School gym",
      width: 2000,
      height: 1500,
      caption: "Signing day in the Yukon High School gym, November 11.",
      expand: true,
    },
    {
      type: "table",
      caption: "2026 college commitments",
      headers: ["Player", "School"],
      rows: [
        ["Drake Pace", "Oral Roberts University"],
        ["Clayton Strange", "Hutchinson Community College"],
        ["Pryce McClure", "Barton Community College"],
        ["Kamden Hotz", "Kansas Wesleyan University"],
        ["Gunner Fletcher", "Southwestern Christian University"],
        ["Charles Copus", "Northern Oklahoma College–Tonkawa"],
        ["Preston Klose", "University of Arkansas Rich Mountain"],
      ],
    },
    {
      type: "h2",
      text: "Millers in college",
    },
    {
      type: "p",
      text: "The Miller jersey kept showing up on college fields. Carter Parent was at Palm Beach Atlantic, Landon Ritchey at Barton, Cale Parr at Connors State, and Cameron Bailey at East Central. Chance Owens, Yukon’s 2024 All-State Miller, was at Seminole State, and Gabe Compton was at Amarillo College. Aiden Alexander, Bayler Weaver, Wyatt Pace, and Heath Brown were at Oklahoma City University. Wyatt Hartman was at Oklahoma Christian, and Ethan Horton was at Oral Roberts.",
    },
    {
      type: "p",
      text: "Some of those paths changed this year. Grady Hoke moved from Cowley to the University of Kansas. Luke Graham went from Walters State to Eastern Kentucky. Caden Janvrin moved from Rose State to Southeastern Oklahoma State.",
    },
    {
      type: "people",
      items: [
        {
          title: "Grady Hoke — Kansas",
          image: {
            src: "/images/news/grady-hoke-kansas.jpg",
            alt: "Grady Hoke in a Kansas uniform, holding a glove with a baseball in the air",
            width: 437,
            height: 640,
          },
          paragraphs: [
            "Hoke continued his career at the University of Kansas after a freshman season at Cowley. In 2026 he went 8–5 with a 4.21 ERA, 70 strikeouts, and 62 innings over 15 appearances.",
          ],
        },
        {
          title: "Luke Graham — Eastern Kentucky",
          image: {
            src: "/images/news/luke-graham-eku.jpg",
            alt: "Luke Graham in an Eastern Kentucky Colonels Baseball shirt",
            width: 900,
            height: 1201,
          },
          paragraphs: [
            "Graham joined Eastern Kentucky after two junior-college seasons, most recently at Walters State. He hit .279 with 11 home runs and a 1.005 OPS in 2026, and he reached the NJCAA Division I national tournament for a second straight year.",
          ],
        },
        {
          title: "Caden Janvrin — Southeastern Oklahoma State",
          image: {
            src: "/images/news/caden-janvrin-southeastern.jpg",
            alt: "Caden Janvrin in a Southeastern Oklahoma State Savage Storm uniform",
            width: 374,
            height: 560,
          },
          paragraphs: [
            "Janvrin moved from Rose State College to Southeastern Oklahoma State, where he will compete at the NCAA Division II level for the Savage Storm.",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Then there was Colton Strange. The 2023 Miller helped Pearl River win the NJCAA Division II World Series, a 4–3 championship in 11 innings over South Mountain in Enid. He hit .333 in 24 games that season. A Miller stood on a national championship field in Oklahoma. He signed to play Division I baseball at Charleston Southern before medically retiring this fall.",
    },
    {
      type: "image",
      src: "/images/news/colton-strange-pearl-river.jpg",
      alt: "Colton Strange holding the 2026 NJCAA Division II national championship plaque in Enid",
      width: 768,
      height: 1024,
      caption: "Colton Strange with Pearl River’s 2026 NJCAA Division II national championship.",
      size: "card",
      expand: true,
    },
    {
      type: "h2",
      text: "From Yukon to the majors",
    },
    {
      type: "p",
      text: "The farthest road belonged to Carson Benge. He started for the Mets on Opening Day, homered in his debut at Citi Field, and finished his rookie season at .282 with 20 home runs, 22 stolen bases, and 168 hits, a Mets rookie record. He finished second in National League Rookie of the Year voting and signed an extension that keeps him in New York through 2034. Before the first-round pick, before the Mets, he was a Miller.",
    },
    {
      type: "image",
      src: "/images/news/carson-benge-mets-extension.jpg",
      alt: "Carson Benge smiling in a New York Mets home uniform",
      width: 921,
      height: 1228,
      caption: "Carson Benge after signing his Mets extension through 2034.",
      size: "card",
      expand: true,
    },
    {
      type: "table",
      caption: "Carson Benge in 2026",
      headers: ["", ""],
      rows: [
        ["Opening Day", "Started for the Mets · first hit a home run"],
        ["Season", ".282 · 20 HR · 22 SB · 168 hits"],
        ["Award voting", "2nd, NL Rookie of the Year"],
        ["Contract", "Extension through 2034"],
      ],
    },
    {
      type: "h2",
      text: "Still in the game",
    },
    {
      type: "p",
      text: "Former Miller Joe Lytle earned his first Banana Ball All-Star selection with the Indianapolis Clowns. Through September 20 he was hitting .362 with 54 hits, 37 RBIs, and a .998 OPS. More than a decade after Yukon, he is still playing.",
    },
    {
      type: "image",
      src: "/images/news/joe-lytle-banana-ball-all-star.jpg",
      alt: "Joe Lytle in an Indianapolis Clowns uniform for his first Banana Ball All-Star selection",
      width: 800,
      height: 1000,
      caption: "Joe Lytle with the Indianapolis Clowns after his first Banana Ball All-Star selection.",
      size: "card",
      expand: true,
    },
    {
      type: "h2",
      text: "Building for the future",
    },
    {
      type: "p",
      text: "The program kept building at home, too. Coach Wetwiska and Coach Ray joined the staff. Yukon opened the Joe Cooper Strength and Performance Center and added Smart Park at Miller Field. For a third straight year, the Millers hosted the Class 2A fall state quarterfinals and semifinals. The Millers also hosted the annual Powder Puff game.",
    },
    {
      type: "image",
      src: "/images/facilities/strength-floor.jpg",
      alt: "Joe Cooper Strength and Performance Center with red and black racks, plate storage, and windows along the right wall",
      width: 1086,
      height: 724,
      caption: "The Joe Cooper Strength and Performance Center.",
      expand: true,
    },
    {
      type: "h2",
      text: "Millers Helping Millers",
    },
    {
      type: "p",
      text: "The Millers also took part in Millers Helping Millers.",
    },
    {
      type: "gallery",
      expand: true,
      photos: [
        {
          src: "/images/news/millers-helping-millers-1.jpg",
          alt: "Two Yukon Millers standing in a classroom, one wearing a Miller Baseball shirt",
          width: 1334,
          height: 2000,
        },
        {
          src: "/images/news/millers-helping-millers-2.jpg",
          alt: "Two Yukon Millers in Miller Baseball shirts standing in a classroom",
          width: 960,
          height: 1201,
        },
        {
          src: "/images/news/millers-helping-millers-3.jpg",
          alt: "Two Yukon Millers standing in a classroom, one wearing a Miller Baseball shirt",
          width: 2000,
          height: 1334,
        },
        {
          src: "/images/news/millers-helping-millers-4.jpg",
          alt: "A Yukon Miller speaking in a classroom",
          width: 960,
          height: 1201,
        },
      ],
    },
    {
      type: "p",
      text: "A 32-win season. A state semifinal. Seniors moving on. Commits signing. College Millers changing schools, winning titles, a Banana Ball All-Star, and, in one case, starting in the big leagues. That was 2026 for the Millers.",
    },
    {
      type: "p",
      text: "Yukon Baseball is proud of its players, coaches, families, and community. They made this year special.",
    },
    {
      type: "note",
      text: "Once a Miller, always a Miller.",
    },
  ] satisfies ArticleBlock[],
} satisfies Article;
