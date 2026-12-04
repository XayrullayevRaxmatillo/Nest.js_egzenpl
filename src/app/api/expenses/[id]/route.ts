import { expenses } from "@/data";
import type { ExpenseInput } from "@/types/expense";
import { NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: Context) {
  const { id } = await context.params;
  const expense = expenses.find((item) => item.id === id);
  if (!expense)
    return Response.json(
      { success: false, message: "Xarajat topilmadi." },
      { status: 404 },
    );
  return Response.json({ success: true, data: expense });
}

export async function PATCH(request: NextRequest, context: Context) {
  const { id } = await context.params;
  const index = expenses.findIndex((item) => item.id === id);
  if (index === -1)
    return Response.json(
      { success: false, message: "Xarajat topilmadi." },
      { status: 404 },
    );
  try {
    const body = (await request.json()) as Partial<ExpenseInput>;
    if (
      body.amount !== undefined &&
      (typeof body.amount !== "number" || body.amount <= 0)
    ) {
      return Response.json(
        { success: false, message: "Summa 0 dan katta bo‘lishi kerak." },
        { status: 400 },
      );
    }
    expenses[index] = {
      ...expenses[index],
      ...body,
      title: body.title?.trim() || expenses[index].title,
      description: body.description?.trim() ?? expenses[index].description,
    };
    return Response.json({ success: true, data: expenses[index] });
  } catch {
    return Response.json(
      { success: false, message: "Noto‘g‘ri JSON." },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: NextRequest, context: Context) {
  const { id } = await context.params;
  const index = expenses.findIndex((item) => item.id === id);
  if (index === -1)
    return Response.json(
      { success: false, message: "Xarajat topilmadi." },
      { status: 404 },
    );
  const deleted = expenses.splice(index, 1)[0];
  return Response.json({
    success: true,
    data: deleted,
    message: "Xarajat o‘chirildi.",
  });
}
