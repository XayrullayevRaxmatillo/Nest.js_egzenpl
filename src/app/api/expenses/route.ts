import { expenses } from "@/data";
import type { Expense, ExpenseInput } from "@/types/expense";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ success: true, data: expenses });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<ExpenseInput>;
    if (
      !body.title?.trim() ||
      typeof body.amount !== "number" ||
      body.amount <= 0 ||
      !body.category ||
      !body.date
    ) {
      return Response.json(
        {
          success: false,
          message: "Barcha majburiy maydonlarni to‘g‘ri to‘ldiring.",
        },
        { status: 400 },
      );
    }
    const newExpense: Expense = {
      id: Date.now().toString(),
      title: body.title.trim(),
      description: body.description?.trim() ?? "",
      amount: body.amount,
      category: body.category,
      date: body.date,
    };
    expenses.unshift(newExpense);
    return Response.json({ success: true, data: newExpense }, { status: 201 });
  } catch {
    return Response.json(
      { success: false, message: "JSON ma’lumotini o‘qib bo‘lmadi." },
      { status: 400 },
    );
  }
}
