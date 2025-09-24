import { useState, useCallback } from 'react';
import {
  getAllMilestones,
  getMilestoneById,
  createMilestone,
  updateMilestone,
  deleteMilestone,
  // getMilestonesByStatus
} from '../api/milestones';
import type {
  Milestone,
  CreateMilestoneData,
  UpdateMilestoneData,
  // MilestoneStatus
} from '../api/types';

// Hook state interface with separate states for each operation
interface UseMilestonesState {
  // Shared data state
  milestones: Milestone[];

  // Fetch operation states
  fetchLoading: boolean;
  fetchError: string | null;

  // Create operation states
  createLoading: boolean;
  createError: string | null;

  // Update operation states
  updateLoading: boolean;
  updateError: string | null;

  // Delete operation states
  deleteLoading: boolean;
  deleteError: string | null;
}

/**
 * Custom hook for managing milestones data and operations
 * Provides CRUD operations with separate loading states and error handling
 */
export const useMilestones = () => {
  const [state, setState] = useState<UseMilestonesState>({
    milestones: [],
    fetchLoading: false,
    fetchError: null,
    createLoading: false,
    createError: null,
    updateLoading: false,
    updateError: null,
    deleteLoading: false,
    deleteError: null,
  });

  /**
   * Fetch all milestones
   */
  const fetchMilestones = useCallback(async () => {
    setState(prev => ({ ...prev, milestones: [], fetchLoading: true, fetchError: null }));
    try {
      const milestones = await getAllMilestones();
      setTimeout(() => {
        setState(prev => ({ ...prev, milestones, fetchLoading: false }));
      }, 1000);
    } catch (error) {
      setState(prev => ({
        ...prev,
        fetchLoading: false,
        fetchError: error instanceof Error ? error.message : 'Failed to fetch milestones'
      }));
    }
  }, []);

  /**
   * Fetch milestones filtered by status - COMMENTED OUT FOR EXERCISE
   */
  // const fetchMilestonesByStatus = useCallback(async (status: MilestoneStatus) => {
  //   setState(prev => ({ ...prev, fetchLoading: true, fetchError: null }));
  //   try {
  //     const milestones = await getMilestonesByStatus(status);
  //     setState(prev => ({ ...prev, milestones, fetchLoading: false }));
  //   } catch (error) {
  //     setState(prev => ({
  //       ...prev,
  //       fetchLoading: false,
  //       fetchError: error instanceof Error ? error.message : 'Failed to fetch milestones by status'
  //     }));
  //   }
  // }, []);

  /**
   * Create a new milestone and add to the current list
   */
  const createNewMilestone = useCallback(async (data: CreateMilestoneData): Promise<Milestone | null> => {
    setState(prev => ({ ...prev, createLoading: true, createError: null }));
    // Simulate a 1 second delay before running the try/catch logic
    await new Promise(resolve => setTimeout(resolve, 1000));
    try {
      const newMilestone = await createMilestone(data);
      console.log('@@@@123', newMilestone)
      // Add to current list instead of refetching all
      setState(prev => {
        const updatedMilestones = [...prev.milestones, newMilestone.milestone];
        updatedMilestones.sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime());
        return {
          ...prev,
          milestones: updatedMilestones,
          createLoading: false
        };
      });
      return newMilestone.milestone;
    } catch (error) {
      setState(prev => ({
        ...prev,
        createLoading: false,
        createError: error instanceof Error ? error.message : 'Failed to create milestone'
      }));
      return null;
    }
  }, []);

  /**
   * Update an existing milestone and update it in the current list
   */
  const updateExistingMilestone = useCallback(async (id: number, data: UpdateMilestoneData): Promise<Milestone | null> => {
    setState(prev => ({ ...prev, updateLoading: true, updateError: null }));
    try {
      const updatedMilestone = await updateMilestone(id, data);
      // Update the milestone in current list
      setState(prev => ({
        ...prev,
        milestones: prev.milestones.map(milestone =>
          milestone.id === id ? updatedMilestone : milestone
        ),
        updateLoading: false
      }));
      return updatedMilestone;
    } catch (error) {
      setState(prev => ({
        ...prev,
        updateLoading: false,
        updateError: error instanceof Error ? error.message : 'Failed to update milestone'
      }));
      return null;
    }
  }, []);

  /**
   * Delete a milestone and remove it from the current list
   */
  const removeExistingMilestone = useCallback(async (id: number): Promise<boolean> => {
    setState(prev => ({ ...prev, deleteLoading: true, deleteError: null }));
    try {
      await deleteMilestone(id);
      // Remove from current list
      setState(prev => ({
        ...prev,
        milestones: prev.milestones.filter(milestone => milestone.id !== id),
        deleteLoading: false
      }));
      return true;
    } catch (error) {
      setState(prev => ({
        ...prev,
        deleteLoading: false,
        deleteError: error instanceof Error ? error.message : 'Failed to delete milestone'
      }));
      return false;
    }
  }, []);

  /**
   * Clear specific operation errors
   */
  const clearFetchError = useCallback(() => {
    setState(prev => ({ ...prev, fetchError: null }));
  }, []);

  const clearCreateError = useCallback(() => {
    setState(prev => ({ ...prev, createError: null }));
  }, []);

  const clearUpdateError = useCallback(() => {
    setState(prev => ({ ...prev, updateError: null }));
  }, []);

  const clearDeleteError = useCallback(() => {
    setState(prev => ({ ...prev, deleteError: null }));
  }, []);

  /**
   * Clear all errors at once
   */
  const clearAllErrors = useCallback(() => {
    setState(prev => ({
      ...prev,
      fetchError: null,
      createError: null,
      updateError: null,
      deleteError: null,
    }));
  }, []);

  // Auto-fetch milestones on hook initialization - COMMENTED OUT FOR EXERCISE
  // useEffect(() => {
  //   fetchMilestones();
  // }, [fetchMilestones]);

  return {
    // Shared data state
    milestones: state.milestones,

    // Fetch operation states
    fetchLoading: state.fetchLoading,
    fetchError: state.fetchError,

    // Create operation states
    createLoading: state.createLoading,
    createError: state.createError,

    // Update operation states
    updateLoading: state.updateLoading,
    updateError: state.updateError,

    // Delete operation states
    deleteLoading: state.deleteLoading,
    deleteError: state.deleteError,

    // Actions
    fetchMilestones,
    // fetchMilestonesByStatus, // Commented out for exercise
    createNewMilestone,
    updateExistingMilestone,
    removeExistingMilestone,

    // Error clearing functions
    clearFetchError,
    clearCreateError,
    clearUpdateError,
    clearDeleteError,
    clearAllErrors,
  };
};

/**
 * Custom hook for managing a single milestone - COMMENTED OUT FOR EXERCISE
 * Useful for detail pages or individual milestone operations
 */
// export const useSingleMilestone = (id: number | null) => {
//   const [milestone, setMilestone] = useState<Milestone | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   /**
//    * Fetch milestone by ID
//    */
//   const fetchMilestone = useCallback(async (milestoneId: number) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const fetchedMilestone = await getMilestoneById(milestoneId);
//       setMilestone(fetchedMilestone);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : 'Failed to fetch milestone');
//       setMilestone(null);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // Auto-fetch when ID changes
//   useEffect(() => {
//     if (id) {
//       fetchMilestone(id);
//     } else {
//       setMilestone(null);
//       setError(null);
//     }
//   }, [id, fetchMilestone]);

//   return {
//     milestone,
//     loading,
//     error,
//     refetch: id ? () => fetchMilestone(id) : undefined,
//   };
// };