import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container">
      <section className="detail-card" style={{ textAlign: "center" }}>
        <h1>404 — Topilmadi</h1>
        <p className="sub">Siz qidirgan xarajat mavjud emas.</p>
        <Link className="btn" href="/expenses" style={{ marginTop: 20 }}>
          Xarajatlarga qaytish
        </Link>
      </section>
    </main>
  );
}
