import ExpenseForm from "@/components/ExpenseForm";
export default function AddExpensePage() {
  return (
    <main className="container">
      <a href="/expenses" className="back">
        ← Xarajatlar ro‘yxatiga qaytish
      </a>
      <div className="hero">
        <div>
          <div className="eyebrow">YANGI YOZUV</div>
          <h1>Xarajat qo‘shish</h1>
          <p className="sub">Yangi xarajat ma’lumotlarini kiriting.</p>
        </div>
      </div>
      <ExpenseForm mode="create" />
    </main>
  );
}
