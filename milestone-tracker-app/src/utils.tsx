import type { MilestoneStatus } from './api/types';

export const capitalizeFirstLetter = (str: string): string => {
  if (!str || str.length === 0) {
    return str; // still valid since str is a string
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const getStatusColor = (status: MilestoneStatus): string => {
  const statusColor: Record<typeof status, string> = {
    pending: "bg-orange-200",
    in_progress: "bg-orange-200",
    completed: "bg-green-200",
    overdue: "bg-red-200",
  };
  return statusColor[status];
};

export const toProperString = (input: string): string => {
  if (!input) return input;

  return input
    // Replace underscores with spaces
    .replace(/_/g, " ")
    // Insert space before capital letters (camelCase / PascalCase)
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    // Lowercase everything
    .toLowerCase()
    // Capitalize the first letter
    .replace(/^./, (str) => str.toUpperCase());
};