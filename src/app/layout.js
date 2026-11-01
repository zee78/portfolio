import "./globals.css";
import "./tailwind-overrides.css";

export const metadata = {
  metadataBase: new URL("https://portfolio-zeeshan-masood.vercel.app"),
  title: {
    default: "Zeeshan Masood | Senior Full Stack Engineer",
    template: "%s | Zeeshan Masood",
  },
  description:
    "Portfolio of Zeeshan Masood, a senior full stack engineer building secure, scalable SaaS products with Laravel, Next.js, React, and TypeScript.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Zeeshan Masood",
    title: "Zeeshan Masood | Senior Full Stack Engineer",
    description:
      "Senior Full Stack Engineer building secure, scalable SaaS products with Laravel, Next.js, React, and TypeScript.",
  },
  twitter: {
    card: "summary",
    title: "Zeeshan Masood | Senior Full Stack Engineer",
    description:
      "Senior Full Stack Engineer building secure, scalable SaaS products with Laravel, Next.js, React, and TypeScript.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const preference = localStorage.getItem("portfolio-theme") || "system"; const resolved = preference === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : preference; document.documentElement.dataset.theme = resolved; document.documentElement.classList.toggle("dark", resolved === "dark"); } catch { document.documentElement.dataset.theme = "dark"; document.documentElement.classList.add("dark"); } })();`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Zeeshan Masood",
                  jobTitle: "Senior Full Stack Engineer",
                  url: "https://portfolio-zeeshan-masood.vercel.app/",
                  email: "zeeshanmsd93@gmail.com",
                  sameAs: [
                    "https://github.com/zee78/",
                    "https://www.linkedin.com/in/zeeshan-masood-b80b32b2/",
                  ],
                  knowsAbout: [
                    "Laravel",
                    "PHP",
                    "Next.js",
                    "React",
                    "TypeScript",
                    "Vue.js",
                    "SaaS architecture",
                    "PostgreSQL",
                    "Cloud deployment",
                  ],
                },
                {
                  "@type": "WebSite",
                  name: "Zeeshan Masood Portfolio",
                  url: "https://portfolio-zeeshan-masood.vercel.app/",
                  author: { "@type": "Person", name: "Zeeshan Masood" },
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
