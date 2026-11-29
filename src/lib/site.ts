/**
 * Single source of truth for site identity. Metadata, structured data,
 * robots, sitemap, manifest and llms.txt content all come from here.
 * None of this copy is shown on the page; it's for search engines,
 * social previews and AI assistants.
 */
export const site = {
  name: "Microsoft Student Community Philippines",
  shortName: "MSC PH",
  alternateNames: ["MSC PH", "MSCPH", "MSC Philippines"],
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mscph.org").replace(/\/$/, ""),

  /** Full "about" text: JSON-LD and llms.txt. */
  description:
    "Microsoft Student Community Philippines (MSC PH) is an independent, student-led volunteer network. We help Filipino students build in-demand Microsoft skills, become Microsoft Student Ambassadors (MSA), and start tech communities on their own campuses. Our goal is to help every Filipino student achieve more, including those on campuses far from the country's major tech hubs.",
  /** ≤160 chars, for <meta name="description"> and social previews. */
  metaDescription:
    "An independent, student-led network helping Filipino students build Microsoft skills, become Microsoft Student Ambassadors, and start campus tech communities.",
  /** Short line that tells this organization apart from similarly named groups. */
  disambiguatingDescription:
    "An independent, student-led volunteer network for students in the Philippines.",
  mission: "To empower every Filipino student to achieve more in technology.",
  vision:
    "A Philippines where every student, on every campus, has a tech community and the tools to shape the future.",

  tagline: "Coming soon in 2027",
  launchYear: "2027",
  slogan: "#AchieveMore",
  locale: "en_PH",
  language: "en-PH",
  country: "Philippines",
  knowsAbout: [
    "Microsoft technologies",
    "Microsoft Student Ambassadors",
    "Student tech communities",
    "Campus developer communities",
    "Technology skills for students",
  ],
  keywords: [
    "MSC PH",
    "MSCPH",
    "Microsoft Student Community Philippines",
    "Microsoft Student Community",
    "Microsoft Student Ambassadors Philippines",
    "MSA Philippines",
    "Filipino students",
    "student tech community Philippines",
    "campus tech communities",
    "Microsoft skills",
    "#AchieveMore",
  ],
  themeColor: "#054ad0",
  // Official social profiles (Facebook, LinkedIn, Instagram, GitHub, ...).
  // Adding them here feeds Organization.sameAs, which helps search engines
  // and AI assistants link the brand to its profiles.
  sameAs: [
    "https://www.facebook.com/officialmscph",
    "https://www.linkedin.com/company/officialmscph",
    "https://www.instagram.com/officialmscph",
    "https://github.com/MSC-Philippines",
  ] as string[],
} as const;
