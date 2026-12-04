# Expense Management System

Next.js App Router + TypeScript asosida yaratilgan xarajatlarni boshqarish ilovasi.

## Ishga tushirish

1. Node.js LTS o‘rnating: https://nodejs.org
2. Terminalda loyiha papkasiga kiring.
3. Kutubxonalarni o‘rnating:

```bash
npm install
```

4. Development serverni ishga tushiring:

```bash
npm run dev
```

5. Brauzerda http://localhost:3000 manzilini oching.

## Asosiy imkoniyatlar

- Xarajatlarni ko‘rish, qo‘shish, tahrirlash va o‘chirish
- ID bo‘yicha detail sahifasi
- Qidiruv, kategoriya filteri, sort va pagination
- API: GET/POST `/api/expenses`, GET/PATCH/DELETE `/api/expenses/[id]`

## Eslatma

Ma’lumotlar `src/data.ts` ichidagi vaqtinchalik massivda saqlanadi. Bu imtihon topshirig‘idagi talabga mos. Doimiy database emas: serverless hostingda instance almashishi yoki server qayta ishga tushishi natijasida o‘zgarishlar saqlanmasligi mumkin.

## Vercel deploy

GitHub'ga push qiling, Vercel'da repository import qiling va Deploy bosing. Build command `npm run build`, install command `npm install`.
