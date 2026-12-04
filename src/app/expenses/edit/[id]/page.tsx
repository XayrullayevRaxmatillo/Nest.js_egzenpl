import ExpenseForm from "@/components/ExpenseForm";
import Link from "next/link";
export default async function EditExpensePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <main className="container">
      <Link href={`/expenses/${id}`} className="back">
        ← Tafsilotlarga qaytish
      </Link>
      <div className="hero">
        <div>
          <div className="eyebrow">TAHRIRLASH</div>
          <h1>Xarajatni tahrirlash</h1>
          <p className="sub">Kerakli maydonlarni o‘zgartiring va saqlang.</p>
        </div>
      </div>
      <ExpenseForm mode="edit" expenseId={id} />
    </main>
  );
}
