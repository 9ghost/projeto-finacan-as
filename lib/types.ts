export interface Month {
  id: string;
  user_id: string;
  month_key: string;
  income: number;
  reserve_contribution: number;
  created_at: string;
  updated_at: string;
}

export interface Expense {
  id: string;
  user_id: string;
  month_id: string;
  date: string;
  amount: number;
  description: string;
  category: string;
  subcategory: string | null;
  is_fixed: boolean;
  note: string | null;
  created_at: string;
  updated_at: string;
}

export interface Investment {
  id: string;
  user_id: string;
  month_id: string;
  type: string;
  name: string;
  amount: number;
  return_rate: number | null;
  created_at: string;
  updated_at: string;
}

export interface Settings {
  id: string;
  user_id: string;
  reserve_pct: number;
  invest_goal_pct: number;
  reserve_goal_months: number;
  reserve_current_balance: number;
  created_at: string;
  updated_at: string;
}
