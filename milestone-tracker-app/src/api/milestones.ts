import { apiClient } from './config';
import type {
  Milestone,
  CreateMilestoneData,
  UpdateMilestoneData,
  MilestoneResponse,
  MilestonesResponse,
  DeleteResponse,
  MilestoneQueryParams,
  CreateMilestoneRes
} from './types';

// Base endpoints
const ENDPOINTS = {
  MILESTONES: '/api/milestones',
  MILESTONE_BY_ID: (id: number) => `/api/milestones/${id}`,
};

/**
 * Fetch all milestones or filter by status
 * @param params - Optional query parameters for filtering
 * @returns Promise with array of milestones
 */
export const getAllMilestones = async (params?: MilestoneQueryParams): Promise<Milestone[]> => {
  try {
    const response = await apiClient.get<Milestone[]>(ENDPOINTS.MILESTONES, { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch milestones:', error);
    throw error;
  }
};

/**
 * Fetch a single milestone by ID
 * @param id - Milestone ID
 * @returns Promise with milestone data
 */
export const getMilestoneById = async (id: number): Promise<Milestone> => {
  try {
    const response = await apiClient.get<Milestone>(ENDPOINTS.MILESTONE_BY_ID(id));
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch milestone ${id}:`, error);
    throw error;
  }
};

/**
 * Create a new milestone
 * @param data - Milestone creation data
 * @returns Promise with created milestone data
 */
export const createMilestone = async (data: CreateMilestoneData): Promise<CreateMilestoneRes> => {
  try {
    const response = await apiClient.post<CreateMilestoneRes>(ENDPOINTS.MILESTONES, data);
    return response.data;
  } catch (error) {
    console.error('Failed to create milestone:', error);
    throw error;
  }
};

/**
 * Update an existing milestone
 * @param id - Milestone ID to update
 * @param data - Updated milestone data
 * @returns Promise with updated milestone data
 */
export const updateMilestone = async (id: number, data: UpdateMilestoneData): Promise<Milestone> => {
  try {
    const response = await apiClient.put<Milestone>(ENDPOINTS.MILESTONE_BY_ID(id), data);
    return response.data;
  } catch (error) {
    console.error(`Failed to update milestone ${id}:`, error);
    throw error;
  }
};

/**
 * Delete a milestone (soft delete)
 * @param id - Milestone ID to delete
 * @returns Promise with deletion confirmation
 */
export const deleteMilestone = async (id: number): Promise<DeleteResponse> => {
  try {
    const response = await apiClient.delete<DeleteResponse>(ENDPOINTS.MILESTONE_BY_ID(id));
    return response.data;
  } catch (error) {
    console.error(`Failed to delete milestone ${id}:`, error);
    throw error;
  }
};

// Convenience functions for common operations

/**
 * Get milestones filtered by specific status
 * @param status - Status to filter by
 * @returns Promise with filtered milestones
 */
export const getMilestonesByStatus = async (status: MilestoneQueryParams['status']): Promise<Milestone[]> => {
  return getAllMilestones({ status });
};

/**
 * Update only the status of a milestone
 * @param id - Milestone ID
 * @param status - New status
 * @returns Promise with updated milestone
 */
export const updateMilestoneStatus = async (id: number, status: UpdateMilestoneData['status']): Promise<Milestone> => {
  return updateMilestone(id, { status });
};

/**
 * Create a milestone with pending status (default)
 * @param title - Milestone title
 * @param due_date - Due date in YYYY-MM-DD format
 * @returns Promise with created milestone
 */
export const createPendingMilestone = async (title: string, due_date: string): Promise<Milestone> => {
  return createMilestone({ title, due_date });
};