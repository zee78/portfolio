import { caseStudies } from "@/data/case-studies";

const siteUrl = "https://portfolio-zeeshan-masood.vercel.app";

export default function sitemap() {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...caseStudies.map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
