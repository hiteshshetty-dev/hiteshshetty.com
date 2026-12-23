export interface Project {
  uuid: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  type: string;
  featured: boolean;
  company?: string;
  previews?: string[];
  /** Screen recording (GIF); large, so it only loads on request. */
  animation?: {
    url: string;
    poster: string;
    sizeMb: number;
  };
  links?: {
    github?: string;
    demo?: string;
    npm?: string;
    /** Public product page or documentation. */
    docs?: string;
  };
  /** How it works: short points for the details popup. */
  highlights?: { title: string; text: string }[];
}
