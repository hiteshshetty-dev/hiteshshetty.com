export interface Project {
  uuid: string;
  title: string;
  subtitle: string;
  description: string;
  /** What it does, in one line. */
  does: string;
  /** What Hitesh built; follows the words "My part:" or "What I built:". */
  myPart: string;
  tech: string[];
  type: string;
  featured: boolean;
  company?: string;
  previews?: string[];
  /** Drawn instead of a screenshot, for a project that has none. */
  diagram?: "workflow";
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
