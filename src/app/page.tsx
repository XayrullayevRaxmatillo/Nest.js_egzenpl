import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container">
      <section className="home-hero">
        <div>
          <div className="eyebrow" style={{ color: "#c7c3ff" }}>
            SMART EXPENSE TRACKER
          </div>
          <h1>Pulingiz qayerga ketayotganini biling.</h1>
          <p>
            Shaxsiy va kichik jamoa xarajatlarini bitta qulay joyda yozib
            boring, tahlil qiling va boshqaring.
          </p>
          <Link href="/expenses" className="btn">
            Xarajatlarni ko‘rish →
          </Link>
        </div>
        <div className="hero-art">
          <div style={{ color: "#dedcff", fontSize: 13 }}>Jami xarajatlar</div>
          <div className="art-total">1 034 000 so‘m</div>
          {["Oziq-ovqat", "Transport", "Ta'lim"].map((item, i) => (
            <div className="art-line" key={item}>
              <span>{item}</span>
              <strong>{["42%", "18%", "25%"][i]}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="features">
        <article className="feature">
          <div className="feature-icon">✚</div>
          <h3>Oson boshqaruv</h3>
          <p>
            Xarajatlarni bir necha soniyada qo‘shing, tahrirlang yoki o‘chiring.
          </p>
        </article>
        <article className="feature">
          <div className="feature-icon">⌕</div>
          <h3>Tezkor qidiruv</h3>
          <p>Kategoriya, sana va nom orqali kerakli xarajatni toping.</p>
        </article>
        <article className="feature">
          <div className="feature-icon">▤</div>
          <h3>Tartibli ro‘yxat</h3>
          <p>Saralash va sahifalash yordamida ma’lumotlarni qulay ko‘ring.</p>
        </article>
      </section>
    </main>
  );
}
