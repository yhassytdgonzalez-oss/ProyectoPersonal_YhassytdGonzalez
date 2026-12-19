export type MovementType = 'income' | 'expense';

export interface Movement {
  id: string;
  user_id: string;
  type: MovementType;
  amount: number;
  category: string;
  created_at: string;
}