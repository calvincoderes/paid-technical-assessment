export interface Milestone {
  id?: number;
  title: string;
  due_date: string;
  status: 'pending' | 'in_progress' | 'completed' | 'overdue';
  created_at?: string;
  updated_at?: string | null;
  deleted_at?: string | null;
}

export interface CreateMilestoneData {
  title: string;
  due_date: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'overdue';
}

export interface UpdateMilestoneData {
  title?: string;
  due_date?: string;
  status?: 'pending' | 'in_progress' | 'completed' | 'overdue';
  updated_at?: string | null;
}