import "./globals.css";
import "./tailwind-overrides.css";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata = {
  title: "Zeeshan Masood | Senior Full Stack Developer",
  description:
    "Portfolio of Zeeshan Masood, a senior full stack developer specialising in Laravel, React, Next.js, and Vue.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
        <ThemeToggle />
      </body>
    </html>
  );
}
