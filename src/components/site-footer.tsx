import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="ex-footer">
      <div className="ex-shell">
        <span>© 2026 Ambika G</span>
        <span>Residential Interior Designer · Bengaluru</span>
        <Link href="#site-top">Back to top ↑</Link>
      </div>
    </footer>
  );
}
