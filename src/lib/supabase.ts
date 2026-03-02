import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials are missing');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      settings: {
        Row: {
          id: string;
          user_id: string;
          reserve_pct: number;
          invest_goal_pct: number;
          reserve_goal_months: number;
          reserve_current_balance: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          reserve_pct?: number;
          invest_goal_pct?: number;
          reserve_goal_months?: number;
          reserve_current_balance?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          reserve_pct?: number;
          invest_goal_pct?: number;
          reserve_goal_months?: number;
          reserve_current_balance?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      months: {
        Row: {
          id: string;
          user_id: string;
          month_key: string;
          income: number;
          reserve_contribution: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          month_key: string;
          income?: number;
          reserve_contribution?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month_key?: string;
          income?: number;
          reserve_contribution?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      expenses: {
        Row: {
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
        };
        Insert: {
          id?: string;
          user_id: string;
          month_id: string;
          date: string;
          amount: number;
          description: string;
          category: string;
          subcategory?: string | null;
          is_fixed?: boolean;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month_id?: string;
          date?: string;
          amount?: number;
          description?: string;
          category?: string;
          subcategory?: string | null;
          is_fixed?: boolean;
          note?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      investments: {
        Row: {
          id: string;
          user_id: string;
          month_id: string;
          type: string;
          name: string;
          amount: number;
          return_rate: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          month_id: string;
          type: string;
          name: string;
          amount: number;
          return_rate?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          month_id?: string;
          type?: string;
          name?: string;
          amount?: number;
          return_rate?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};
