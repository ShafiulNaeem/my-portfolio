import raw from "@/data/portfolio.json";

export type Social = { label: string; url: string; icon: string };
export type SkillGroup = { category: string; icon: string; items: string[] };
export type Job = { role: string; company: string; start: string; end: string; points: string[] };
export type Project = { title: string; url: string; description: string; tech: string[]; featured?: boolean; inCv?: boolean; image?: string; imageFit?: "cover" | "contain" };
export type OpenSource = { title: string; url: string; description: string; tech: string[] };
export type Education = { institution: string; degree: string; year: string };

export type Portfolio = {
  site: { url: string; title: string; description: string; keywords: string[] };
  profile: {
    name: string;
    title: string;
    roles: string[];
    location: string;
    email: string;
    phone?: string;
    whatsapp?: string;
    photo: string;
    resume?: string;
    yearsOfExperience: string;
    available: boolean;
    summary: string;
    cvSummary?: string;
    about: string[];
    socials: Social[];
  };
  skills: SkillGroup[];
  experience: Job[];
  projects: Project[];
  openSource: OpenSource[];
  education: Education[];
  languages: string[];
  interests: string[];
};

export const data = raw as Portfolio;

export const siteUrl = (process.env.SITE_URL || data.site.url).replace(/\/$/, "");

export function domainOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function initials(text: string) {
  return text
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
