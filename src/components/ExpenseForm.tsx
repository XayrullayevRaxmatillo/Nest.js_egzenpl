"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import type { Category, ExpenseInput } from "@/types/expense";

const categories: Category[] = [
  "Oziq-ovqat",
  "Transport",
  "Kommunal",
  "Ta'lim",
  "Boshqa",
];
type Props = { expenseId?: string; mode: "create" | "edit" };

export default function ExpenseForm({ expenseId, mode }: Props) {
  const [form, setForm] = useState<ExpenseInput>({
    title: "",
    description: "",
    amount: 0,
    category: "Oziq-ovqat",
    date: new Date().toISOString().slice(0, 10),
  });
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode !== "edit" || !expenseId) return;
    fetch(`/api/expenses/${expenseId}`)
      .then(async (r) => {
        const result = await r.json();
        if (!r.ok) throw new Error(result.message || "Xarajat topilmadi");
        const item = result.data;
        setForm({
          title: item.title,
          description: item.description,
          amount: item.amount,
          category: item.category,
          date: item.date,
        });
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Xatolik"))
      .finally(() => setLoading(false));
  }, [mode, expenseId]);

  function update<K extends keyof ExpenseInput>(
    key: K,
    value: ExpenseInput[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!form.title.trim() || form.amount <= 0 || !form.date) {
      setError("Nom, musbat summa va sanani kiriting.");
      return;
    }
    setSaving(true);
    try {
      const response = await fetch(
        mode === "create" ? "/api/expenses" : `/api/expenses/${expenseId}`,
        {
          method: mode === "create" ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Saqlashda xatolik");
      window.location.href =
        mode === "create" ? "/expenses" : `/expenses/${expenseId}`;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Noma’lum xatolik");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="empty">Ma’lumot yuklanmoqda...</div>;
  return (
    <form className="form-card" onSubmit={submit}>
      <div className="form-grid">
        <div className="form-group full">
          <label htmlFor="title">Xarajat nomi *</label>
          <input
            id="title"
            className="field"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="Masalan: Oziq-ovqat xaridi"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="amount">Summa (so‘m) *</label>
          <input
            id="amount"
            className="field"
            type="number"
            min="1"
            value={form.amount || ""}
            onChange={(e) => update("amount", Number(e.target.value))}
            placeholder="50000"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="category">Kategoriya *</label>
          <select
            id="category"
            className="field"
            value={form.category}
            onChange={(e) => update("category", e.target.value as Category)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="form-group full">
          <label htmlFor="date">Sana *</label>
          <input
            id="date"
            className="field"
            type="date"
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            required
          />
        </div>
        <div className="form-group full">
          <label htmlFor="description">Izoh</label>
          <textarea
            id="description"
            className="field"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Xarajat haqida qisqacha..."
          />
        </div>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="form-actions">
        <Link href="/expenses" className="btn secondary">
          Bekor qilish
        </Link>
        <button className="btn" disabled={saving}>
          {saving
            ? "Saqlanmoqda..."
            : mode === "create"
              ? "Xarajatni qo‘shish"
              : "O‘zgarishlarni saqlash"}
        </button>
      </div>
    </form>
  );
}
