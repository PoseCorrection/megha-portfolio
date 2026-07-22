const resumePath = new URL("../../public/Megha_Khandelwal_Resume.pdf", import.meta.url).href;

export const profile = {
  name: "Megha Khandelwal",
  role: "Social Media & Content Manager",
  location: "Bengaluru, India",
  availability: "Open to relocation across major Indian cities",
  email: "kh.megha28@gmail.com",
  phone: "+91 82103 73134",
  linkedin: "",
  resumePath,
  headline: "I turn scattered ideas into social content people notice, understand, and engage with.",
  summary:
    "Organic social media and content manager with 4+ years of experience managing multi-brand calendars, communities, podcast distribution, newsletters, YouTube, and WordPress publishing.",
};

export const metrics = [
  { value: "5–6", label: "brands managed simultaneously" },
  { value: "20–28", label: "posts and Reels delivered monthly" },
  { value: "15", label: "direct reports led" },
  { value: "+25%", label: "Instagram engagement growth" },
];

export const projects = [
  {
    id: "multi-brand",
    eyebrow: "Multi-brand content operations",
    title: "Building a reliable social publishing engine",
    description:
      "Owned organic social strategy and publishing across Instagram, Facebook, LinkedIn, and X for 5–6 brands at once—balancing brand voice, cadence, approvals, and performance review.",
    metrics: ["5–6 brands", "20–28 monthly posts/Reels", "200–1,000 new followers"],
    role: "Strategy, calendars, copy, creative direction, publishing, reporting",
    visual: "editorial",
  },
  {
    id: "podcast",
    eyebrow: "The India Energy Hour",
    title: "Turning every episode into a multi-format content system",
    description:
      "Coordinated the publishing and distribution of podcast episodes across Spotify, Apple Podcasts, YouTube, newsletters, and WordPress—extending each episode beyond a single platform.",
    metrics: ["20–25 episodes", "3,000–5,000 listens", "+200–500 YouTube subscribers"],
    role: "Distribution, platform optimisation, newsletters, web publishing, analytics",
    visual: "audio",
  },
  {
    id: "campaign",
    eyebrow: "Political communication campaigns",
    title: "Leading content and community at campaign speed",
    description:
      "Led a 15-member content and community team for two political candidates, coordinating daily publishing, approvals, reputation management, and high-volume audience communication.",
    metrics: ["2 candidates", "10,000+ voter network", "100+ daily interactions"],
    role: "Campaign planning, team leadership, community operations, briefing",
    visual: "campaign",
  },
];

export const capabilities = [
  {
    number: "01",
    title: "Social strategy",
    text: "Channel plans, audience research, content mix, editorial calendars, posting cadence, and brand voice.",
  },
  {
    number: "02",
    title: "Content direction",
    text: "Copywriting, creative briefs, Reels and carousel concepts, calls to action, and content repurposing.",
  },
  {
    number: "03",
    title: "Community operations",
    text: "Comments, DMs, reputation management, response workflows, and high-volume communication.",
  },
  {
    number: "04",
    title: "Multi-format distribution",
    text: "YouTube, podcasts, newsletters, WordPress, and platform analytics connected into one repeatable system.",
  },
];

export const experience = [
  {
    dates: "Jul 2023 — Present",
    company: "Aarrrmor Digital Marketing Agency",
    role: "Social Media Manager",
    detail:
      "Multi-brand organic social strategy, podcast and newsletter distribution, YouTube publishing, WordPress content, and analytics-led optimisation.",
  },
  {
    dates: "Sep 2022 — Apr 2023",
    company: "1st Poll Consulting",
    role: "Social Media Manager",
    detail:
      "Six-month campaigns for two political candidates, including direct leadership of a 15-member team and a 10,000+ voter WhatsApp network.",
  },
  {
    dates: "Jan 2022 — Jun 2022",
    company: "Karnika International Pvt. Ltd.",
    role: "Social Media Manager",
    detail:
      "Improved Instagram engagement by 25% through consistent publishing, stronger content mix, captions, CTAs, trends, and community engagement.",
  },
];
