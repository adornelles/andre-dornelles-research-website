import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-label">404 — Page not found</p>
      <h1>This route does not exist.</h1>
      <p>The research portfolio and its published work remain available.</p>
      <Link className="button button-primary" href="/">
        Return to the portfolio
      </Link>
    </main>
  );
}
