import Link from "next/link";

export default function NotFound() {
  return (
    <section className="content" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: 520 }}>
        <div style={{ fontSize: 72, fontWeight: 800, color: "var(--navy-900)", letterSpacing: "-0.03em" }}>404</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--gray-900)", margin: "8px 0 12px" }}>
          Page not found
        </h1>
        <p style={{ color: "var(--gray-500)", lineHeight: 1.7, marginBottom: 28 }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Link href="/" className="btn btn-solid">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
