export type TaskType = {
  id: number;
  title: string;
  description: string | null;
  user_id: number;
  start_date: string | null;
  end_date: string | null;
  status: string;
  created_at?: string;
  updated_at?: string;
};
