export type Category =
  | "Oziq-ovqat"
  | "Transport"
  | "Kommunal"
  | "Ta'lim"
  | "Boshqa";

export interface Expense {
  id: string;
  title: string;
  description: string;
  amount: number;
  category: Category;
  date: string;
}

export interface ExpenseInput {
  title: string;
  description: string;
  amount: number;
  category: Category;
  date: string;
}
