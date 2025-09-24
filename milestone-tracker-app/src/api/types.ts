// Milestone status options based on API documentation
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'overdue';

// Milestone interface for API responses
export interface Milestone {
  id: number;
  title: string;
  due_date: string; // ISO date string
  status: MilestoneStatus;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}

export interface CreateMilestoneRes {
  message: string;
  milestone: Milestone
}

export interface MilestoneRes {
  milestones: Milestone[]
}

// Data for creating a new milestone
export interface CreateMilestoneData {
  title: string;
  due_date: string; // ISO date string (YYYY-MM-DD)
  status?: MilestoneStatus; // Optional, defaults to 'pending'
}

// Data for updating an existing milestone
export interface UpdateMilestoneData {
  title?: string;
  due_date?: string; // ISO date string (YYYY-MM-DD)
  status?: MilestoneStatus;
}

// API response wrapper for single milestone
export interface MilestoneResponse {
  success: boolean;
  data: Milestone;
  message?: string;
}

// API response wrapper for multiple milestones
export interface MilestonesResponse {
  success: boolean;
  data: Milestone[];
  message?: string;
}

// API response for delete operations
export interface DeleteResponse {
  success: boolean;
  message: string;
}

// Query parameters for filtering milestones
export interface MilestoneQueryParams {
  status?: MilestoneStatus;
}