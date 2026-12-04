import Link from "next/link";
import { expenses } from "@/data";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export default async function ExpenseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = expenses.find((expense) => expense.id === id);
  if (!item) notFound();
  return (
    <main className="container">
      <Link href="/expenses" className="back">
        ← Xarajatlar ro‘yxatiga qaytish
      </Link>
      <div className="hero">
        <div>
          <div className="eyebrow">XARAJAT TAFSILOTI</div>
          <h1>{item.title}</h1>
          <p className="sub">Tanlangan xarajat haqida to‘liq ma’lumot.</p>
        </div>
        <Link href={`/expenses/edit/${item.id}`} className="btn">
          ✎ Tahrirlash
        </Link>
      </div>
      <section className="detail-card">
        <span className="pill">{item.category}</span>
        <div className="big-amount" style={{ marginTop: 20 }}>
          {item.amount.toLocaleString("uz-UZ")} so‘m
        </div>
        <div className="detail-grid">
          <div className="detail-item">
            <small>Xarajat nomi</small>
            <strong>{item.title}</strong>
          </div>
          <div className="detail-item">
            <small>Kategoriya</small>
            <strong>{item.category}</strong>
          </div>
          <div className="detail-item">
            <small>Sana</small>
            <strong>
              {new Date(`${item.date}T00:00:00`).toLocaleDateString("uz-UZ")}
            </strong>
          </div>
          <div className="detail-item">
            <small>ID</small>
            <strong>{item.id}</strong>
          </div>
          <div className="detail-item" style={{ gridColumn: "1/-1" }}>
            <small>Izoh</small>
            <strong>{item.description || "Izoh mavjud emas"}</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
