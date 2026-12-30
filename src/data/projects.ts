export type ProjectCategory = "All" | "AI / ML" | "Full Stack" | "F1" | "Tools";

export interface ProjectItem {
  title: string;
  description: string;
  imageSrc: string;
  navigateTo?: string;
  siteLink?: string;
  categories: Exclude<ProjectCategory, "All">[];
}

export function getExternalLinkLabel(
  url: string,
  variant: "short" | "full" = "short"
): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "github.com") {
      return variant === "full" ? "View Source on GitHub" : "Source Code";
    }
    if (host === "npmjs.com") {
      return variant === "full" ? "View on npm" : "npm Package";
    }
  } catch {
    // fall through
  }
  return variant === "full" ? "Visit Live Site" : "Live Site";
}

export function isRepoUrl(url: string): boolean {
  try {
    return new URL(url).hostname.replace(/^www\./, "") === "github.com";
  } catch {
    return false;
  }
}

export const projects: ProjectItem[] = [
  {
    title: "F1-SIS",
    description:
      "An autonomous real-time RL strategy engine that outperformed Red Bull Racing's actual pit wall by +108 seconds and 4 net victories across the 2025 F1 season.",
    imageSrc: "https://res.cloudinary.com/dvwdsxirc/image/upload/v1795857919/Screenshot_2026-11-28_145442_yhv7pe.png",
    navigateTo: "/projects/f1-sis",
    siteLink: "https://github.com/roshith-prakash/F1-SIS-Capstone-Project",
    categories: ["AI / ML", "F1"],
  },
  {
    title: "Grid Manager",
    description:
      "Grid Manager is a fantasy F1 app which allows you to compete by creating your fantasy F1 teams.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1744109729/Screenshot_2025-04-03_140349_c6fhp0.png",
    navigateTo: "/projects/gridmanager",
    siteLink: "https://grid-manager.vercel.app/",
    categories: ["Full Stack", "F1"],
  },
  {
    title: "The Thought Journal",
    description:
      "The Thought Journal is a free-to-use blogging website for sharing thoughts & interests.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1718722273/thoughtjournal_llrbq9.png",
    navigateTo: "/projects/thoughtjournal",
    siteLink: "https://thethoughtjournal.vercel.app/",
    categories: ["Full Stack"],
  },
  {
    title: "Quizzer AI",
    description:
      "Quizzer AI is an interactive quiz platform where users can quiz themselves on any topic with AI-generated questions.",
    imageSrc:
      "https://res.cloudinary.com/dvwdsxirc/image/upload/v1746777494/Screenshot_2025-05-09_132802_njmtrk.png",
    navigateTo: "/projects/quizzer",
    siteLink: "https://quizzer-ai.vercel.app/",
    categories: ["AI / ML", "Full Stack"],
  },
  {
    title: "GridBox F1",
    description:
      "GridBox F1: Your go-to hub for all Formula 1 stats, standings, and race insights, bringing the thrill of F1 right to your screen.",
    imageSrc:
      "https://res.cloudinary.com/dvwdsxirc/image/upload/v1798529906/Screenshot_2026-12-29_130652_ars9rf.png",
    navigateTo: "/projects/gridbox",
    siteLink: "https://gridbox-f1.vercel.app/",
    categories: ["F1", "Full Stack"],
  },
  {
    title: "Re-use-it!",
    description:
      "Re-use-it! is a web library containing Reusable and Customizable React components created with Tailwind CSS.",
    imageSrc:
      "https://res.cloudinary.com/dvwdsxirc/image/upload/v1798475959/Screenshot_2026-12-28_220748_jqebap.png",
    navigateTo: "/projects/re-use-it",
    siteLink: "https://re-use-it.vercel.app/",
    categories: ["Tools"],
  },
  {
    title: "Re-use-it! CLI",
    description:
      "CLI to integrate Re-use-it! components & snippets directly into your project, speeding the development flow.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1739191832/cli_vkltcw.png",
    siteLink: "https://www.npmjs.com/package/reuseit",
    categories: ["Tools"],
  },
  {
    title: "SmartSlide AI",
    description:
      "SmartSlide AI is an AI based presentation and document generation platform.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1729526872/smartslide_m5mgwt.png",
    navigateTo: "/projects/smartslide",
    siteLink: "https://smartslide-ai.vercel.app/",
    categories: ["AI / ML", "Full Stack"],
  },
  {
    title: "SmartPower",
    description:
      "SmartPower was an IoT-based project that measured a consumer's electrical usage.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1711627110/portfolio/smartpower.png",
    navigateTo: "/projects/smartpower",
    categories: ["Full Stack"],
  },
  {
    title: "Clarivis",
    description:
      "Clarivis is a photo and video gallery website displaying content using the Pexels API.",
    imageSrc:
      "https://res.cloudinary.com/dvwdsxirc/image/upload/v1744815122/Screenshot_2025-04-16_201957_damyjf.png",
    navigateTo: "/projects/clarivis",
    siteLink: "https://clarivis.vercel.app/",
    categories: ["Full Stack"],
  },
  {
    title: "Music Player",
    description: "A Music Player Application created with React.",
    imageSrc:
      "https://res.cloudinary.com/do8rpl9l4/image/upload/v1737356962/musicplayer_bnr4vg.png",
    navigateTo: "/projects/musicplayer",
    siteLink: "https://music-player-rp.vercel.app/",
    categories: ["Full Stack"],
  },
];
