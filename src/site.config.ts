import { portfolioData, type PortfolioProject } from "@/data/portfolio";

/**
 * Compatibility facade backed by the single typed data source in src/data/portfolio.ts.
 */
export const siteConfig = {
  ...portfolioData.site,
  hero: portfolioData.hero,
  about: portfolioData.about,
  contact: portfolioData.contact,
  projects: portfolioData.projects,
} as const;

export type Project = PortfolioProject;
