"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Expense } from "@/types/expense";

const money = (n: number) => `${n.toLocaleString("uz-UZ")} so‘m`;

export default function ExpensesClient() {
  const [items, setItems] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Barchasi");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const perPage = 6;

  async function load() {
    setLoading(true);
    try {
      const response = await fetch("/api/expenses", { cache: "no-store" });
      const result = await response.json();
      setItems(result.data ?? []);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    void load();
  }, []);

  const filtered = useMemo(() => {
    const result = items.filter(
      (item) =>
        (item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())) &&
        (category === "Barchasi" || item.category === category),
    );
    return result.sort((a, b) =>
      sort === "amount-asc"
        ? a.amount - b.amount
        : sort === "amount-desc"
          ? b.amount - a.amount
          : sort === "oldest"
            ? a.date.localeCompare(b.date)
            : b.date.localeCompare(a.date),
    );
  }, [items, query, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  async function remove(id: string) {
    if (!window.confirm("Ushbu xarajatni o‘chirmoqchimisiz?")) return;
    const response = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    if (response.ok) {
      await load();
      setPage(1);
    } else alert("O‘chirishda xatolik yuz berdi.");
  }

  return (
    <main className="container">
      <div className="hero">
        <div>
          <div className="eyebrow">BOSHQARUV PANELI</div>
          <h1>Xarajatlar</h1>
          <p className="sub">Barcha xarajatlaringizni bir joyda boshqaring.</p>
        </div>
        <Link className="btn" href="/expenses/add">
          ＋ Yangi xarajat
        </Link>
      </div>
      <section className="stats">
        <div className="stat">
          <div className="stat-top">
            <span>Jami xarajatlar</span>
            <span className="stat-icon">↗</span>
          </div>
          <div className="stat-value">{money(total)}</div>
          <div className="stat-note">Barcha kiritilgan xarajatlar</div>
        </div>
        <div className="stat">
          <div className="stat-top">
            <span>Tranzaksiyalar</span>
            <span className="stat-icon">▤</span>
          </div>
          <div className="stat-value">{items.length}</div>
          <div className="stat-note">Jami yozuvlar soni</div>
        </div>
        <div className="stat">
          <div className="stat-top">
            <span>O‘rtacha xarajat</span>
            <span className="stat-icon">◈</span>
          </div>
          <div className="stat-value">
            {money(items.length ? Math.round(total / items.length) : 0)}
          </div>
          <div className="stat-note">Bitta xarajatga o‘rtacha</div>
        </div>
      </section>
      <section className="panel">
        <div className="toolbar">
          <input
            className="field search"
            placeholder="Xarajat nomi bo‘yicha qidirish..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
          <select
            className="field"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            {[
              "Barchasi",
              "Oziq-ovqat",
              "Transport",
              "Kommunal",
              "Ta'lim",
              "Boshqa",
            ].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <select
            className="field"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Sana: yangidan eskiga</option>
            <option value="oldest">Sana: eskidan yangiga</option>
            <option value="amount-desc">Summa: kamayish</option>
            <option value="amount-asc">Summa: o‘sish</option>
          </select>
        </div>
        {loading ? (
          <div className="empty">Ma’lumotlar yuklanmoqda...</div>
        ) : visible.length === 0 ? (
          <div className="empty">
            <strong>Xarajat topilmadi</strong>Qidiruv yoki filter shartlarini
            o‘zgartirib ko‘ring.
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Xarajat</th>
                  <th>Kategoriya</th>
                  <th>Sana</th>
                  <th>Summa</th>
                  <th>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="expense-title">{item.title}</div>
                      <div className="expense-desc">
                        {item.description || "Tavsif kiritilmagan"}
                      </div>
                    </td>
                    <td>
                      <span className="pill">{item.category}</span>
                    </td>
                    <td>
                      {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                        "uz-UZ",
                      )}
                    </td>
                    <td className="amount">{money(item.amount)}</td>
                    <td>
                      <div className="actions">
                        <Link
                          className="icon-btn"
                          href={`/expenses/${item.id}`}
                          title="Ko‘rish"
                        >
                          Ko‘rish
                        </Link>
                        <Link
                          className="icon-btn"
                          href={`/expenses/edit/${item.id}`}
                          title="Tahrirlash"
                        >
                          ✎
                        </Link>
                        <button
                          className="icon-btn"
                          onClick={() => void remove(item.id)}
                          title="O‘chirish"
                        >
                          ×
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="pagination">
          <span>
            {filtered.length} ta natijadan{" "}
            {filtered.length ? (page - 1) * perPage + 1 : 0}–
            {Math.min(page * perPage, filtered.length)} ko‘rsatilmoqda
          </span>
          <div className="pages">
            <button
              className="page-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`page-btn ${page === i + 1 ? "current" : ""}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              className="page-btn"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              →
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
