// ============================================================
// lib/content.ts — INFINE's portfolio data
// ============================================================

export type ExpStatus = "Live" | "Completed";

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
}

export interface SubRoleTag {
  label: string;
  status: ExpStatus;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: ExpStatus;
  metric: string;
  description: string;
  tags: SubRoleTag[];
  images?: { src: string; alt: string; fit?: "cover" | "contain"; bg?: string }[];
  featured?: boolean;
  href?: string;
}

export const content = {
  name: "INFINE",
  tagline: "IN",
  taglineSuffix: "FINE",

  aliases: ["pipeline", "fifine", "pinky", "infinity"],

  heroLines: ["Built teams.", "Ran stages.", "Shipped code."],

  heroHighlights: [
    { label: "Spider's Web", meta: "400k+ · Live", target: "#exp-spiders-web" },
    { label: "Onyx & Bots", meta: "Bot Dev · Live", target: "#exp-onyx" },
    { label: "iFerg", meta: "6.36M+ · Completed", target: "#exp-iferg" },
    { label: "Infine_YT", meta: "1.28M+ Views · Completed", target: "#exp-infine-yt" },
  ],

  portraits: {
    main: {
      src: "/images/infine-suit.jpg",
      alt: "INFINE portrait",
      caption: "present day — building bots & running 400k+ communities",
    },
    throwback: {
      src: "/images/infine-kid.jpg",
      alt: "INFINE childhood throwback",
      caption: "earlier build — way before discord tickets existed",
    },
  },

  about: {
    headline: "i've done a lot of things.\nnot all of them on purpose.",
    body: [
      "hey, i'm INFINE. right now i lead moderation, ticket operations, and live events at spider's web (senpaispider's 400k+ member server), while building my first discord bot onyx and taking on custom bot development.",
      "along the way i've clipped for creators pulling millions of subscribers, managed recording teams, ran staff ops as a senior admin, tried youtube myself, and survived one truly awful server (looking at you, bunny sank).",
    ],
    stats: [
      { label: "spider's web community", value: 400, suffix: "K+" },
      { label: "events run @ spider's web", value: 17, suffix: "+" },
      { label: "combined creator subs", value: 14.8, suffix: "M+", decimals: 1 },
      { label: "views on @infine_yt", value: 1.28, suffix: "M+", decimals: 2 },
    ] as StatItem[],
  },

  experiences: [
    {
      id: "exp-spiders-web",
      number: "01",
      title: "Spider's Web — SenpaiSpider",
      subtitle: "Head of Moderators · Ticket Manager · Event Manager",
      status: "Live",
      metric: "400,000+ members",
      description:
        "currently serving as head of moderators, ticket manager, and event manager (17+ live events run) for senpaispider's 400k+ member discord. also previously worked in senpaispider's recording management team (~8.52m+ combined subscribers across SenpaiSpider 2.91M, SenpaiExtras 2.5M, SenpaiUnlimited 2.04M, SenpaiLive 539K, and SenpaiVerse 538K).",
      tags: [
        { label: "Head of Moderators", status: "Live" },
        { label: "Ticket Manager", status: "Live" },
        { label: "Event Manager · 17+ Events", status: "Live" },
        { label: "Recording Management", status: "Completed" },
      ],
      images: [
        { src: "/images/senpai-1.png", alt: "SenpaiSpider avatar" },
        { src: "/images/senpai-2.jpg", alt: "SenpaiSpider artwork" },
      ],
      featured: true,
    },
    {
      id: "exp-onyx",
      number: "02",
      title: "Onyx & Custom Discord Bots",
      subtitle: "Bot Developer · Live Project & Commissions",
      status: "Live",
      metric: "Active / Open",
      description:
        "actively developing my first bot called onyx — and building custom discord bots right now for servers that need custom moderation, automated ticket workflows, event tooling, and reliable systems.",
      tags: [
        { label: "Onyx Bot", status: "Live" },
        { label: "Custom Bot Development", status: "Live" },
        { label: "Automation & Tickets", status: "Live" },
      ],
      images: [{ src: "/images/onyx.jpg", alt: "Onyx bot artwork" }],
      featured: true,
    },
    {
      id: "exp-iferg",
      number: "03",
      title: "iFerg — Official Clipping Team",
      subtitle: "Clipping Team",
      status: "Completed",
      metric: "6.36M+ combined subs",
      description:
        "worked in the official clipping team for creator iferg, spanning his multi-channel network (~6.36m+ total subscribers across iFerg 4.42M, iFerg - Live 987K, Furg 618K, and DEGENS 339K).",
      tags: [
        { label: "Official Clipping Team", status: "Completed" },
        { label: "4 Channels · 6.36M+ Subs", status: "Completed" },
      ],
      images: [{ src: "/images/iferg.jpg", alt: "iFerg portrait" }],
    },
    {
      id: "exp-bloxmc",
      number: "04",
      title: "Blox MC — Senior Admin",
      subtitle: "Senior Administration",
      status: "Completed",
      metric: "2,500+ members",
      description:
        "worked as senior admin at blox mc (2,500+ member community), overseeing staff operations, escalations, and day-to-day community stability.",
      tags: [
        { label: "Senior Admin", status: "Completed" },
        { label: "2,500+ Members", status: "Completed" },
      ],
      images: [
        {
          src: "/images/bloxmc.webp",
          alt: "Blox MC logo",
          fit: "contain",
          bg: "#000000",
        },
      ],
    },
    {
      id: "exp-infine-yt",
      number: "05",
      title: "Infine_YT — Content Creation",
      subtitle: "YouTube Channel Experiment",
      status: "Completed",
      metric: "1.15K subs · 1.28M+ views",
      description:
        "tried content creation myself on @infine_yt — testing shorts, livestreams, and gaming edits that racked up 1.15k subscribers and 1.28m+ total views. wrapped up that chapter now.",
      tags: [
        { label: "50 Videos", status: "Completed" },
        { label: "1.28M+ Views", status: "Completed" },
      ],
      images: [
        {
          src: "/images/youtube.png",
          alt: "Infine_YT YouTube channel",
          fit: "cover",
          bg: "#f1f1f1",
        },
      ],
      href: "https://youtube.com/@infine_yt?si=kDkH1UEOiYUml8GW",
    },
    {
      id: "exp-bunny-sank",
      number: "06",
      title: "Bunny Sank Discord — Admin",
      subtitle: "Server Admin",
      status: "Completed",
      metric: "60K+ subs",
      description:
        "served as admin at youtuber bunny sank's discord (60k+ subs). honestly, easily the worst experience i've had — messy leadership and zero structure, though it taught me exactly how not to run a community.",
      tags: [
        { label: "Admin · 60K+ Subs", status: "Completed" },
        { label: "Worst Experience", status: "Completed" },
      ],
    },
  ] as ExperienceItem[],

  contact: {
    botStatus: "open for custom discord bot builds right now",
    email: "infine17@gmail.com",
    discordUsername: "_infine_",
    discordUrl: "https://discord.com/users/734136497447370842",
    youtubeLabel: "@infine_yt",
    youtubeUrl: "https://youtube.com/@infine_yt?si=kDkH1UEOiYUml8GW",
  },

  year: 2026,
};
