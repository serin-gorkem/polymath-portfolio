export const siteConfig = {
  name: "Görkem Serin",
  title: "Full-Stack Developer & Creative Technologist",
  description:
    "Full-stack web development, digital product design and interactive experiences by Görkem Serin.",

  url: "https://www.gorkemserin.com",

  email: "hello@gorkemserin.com",

  links: {
    github: "https://github.com/serin-gorkem",
    linkedin: "https://www.linkedin.com/in/gorkem-serin-097606227/",
  },

  navigation: [
    {
      label: "About",
      href: "#about",
    },
    {
      label: "Projects",
      href: "#projects",
    },
    {
      label: "Experience",
      href: "#experience",
    },
    {
      label: "Contact",
      href: "#contact",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;