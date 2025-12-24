
export interface TrendData {
  id: string;
  title: string;
  subtitle: string;
  value?: string;
  change?: number;
  description: string;
}

export enum SectionType {
  HERO = 'hero',
  VIDEO = 'video',
  CAROUSEL = 'carousel',
  SEO = 'seo',
  AI = 'ai',
  LINKEDIN = 'linkedin',
  FOOTER = 'footer'
}
