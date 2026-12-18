import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound">
      <h1 className="disp" style={{ fontSize: "2rem", fontWeight: 900 }}>
        That page isn’t here
      </h1>
      <p style={{ color: "var(--ink-soft)", margin: "12px 0 22px" }}>
        The guide may have moved. Head back to the full list and pick another
        money move.
      </p>
      <Link className="btn btn-green" href="/#guides">
        See all guides
      </Link>
    </div>
  );
}
