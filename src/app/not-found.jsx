import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <p className="eyebrow">404</p>
      <h1>This page is not available.</h1>
      <p>The page may have moved, or the link may no longer be valid.</p>
      <div>
        <Link className="button button-primary" href="/">Back to home</Link>
        <Link className="not-found-link" href="/projects">Browse projects</Link>
      </div>
    </main>
  );
}
