export default function PageHero({ title, sub }: { title: string; sub: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 className="h1">{title}</h1>
        <p>{sub}</p>
        <div className="gold-rule">
          <span className="l"></span>
          <span className="d"></span>
          <span className="r"></span>
        </div>
      </div>
    </section>
  );
}
