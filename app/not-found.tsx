import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell">
      <p className="kicker">Missing page</p>
      <h1 className="page-title">That piece is not on the desk.</h1>
      <p className="page-lead">It may have been deleted, or the address may be incomplete.</p>
      <Link className="button button-primary" href="/">
        Return home
      </Link>
    </div>
  );
}
