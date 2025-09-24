// LegacyMilestoneItem.tsx
import React from "react";

// NOTE: Apologies, I was using tailwind utility classes as I was thinking of the refactor so the styles where replaced with classes

// Define explicit prop types for clarity and maintainability
interface LegacyMilestoneItemProps {
  id: string;
  title: string;
  dueDate: string; // Could also be Date if you want stricter typing
  status: "Pending" | "Completed"; // Restricting status to valid values
  onUpdateStatus: (newStatus: "Pending" | "Completed") => void;
  onEdit: (id: string) => void;
}

// A small helper hook for toggle logic (can be reused in other components)
const useToggleStatus = (
  status: "Pending" | "Completed",
  onUpdateStatus: (newStatus: "Pending" | "Completed") => void
) => {
  const toggleStatus = () => {
    const nextStatus = status === "Pending" ? "Completed" : "Pending";
    onUpdateStatus(nextStatus);
  };
  return toggleStatus;
};

// Subcomponent: Display milestone details (makes rendering easier to extend)
const MilestoneDetails: React.FC<{
  title: string;
  dueDate: string;
  status: "Pending" | "Completed";
}> = ({ title, dueDate, status }) => (
  <div className="space-y-1">
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-sm text-gray-600">Due: {dueDate}</p>
    <p
      className={`text-sm font-medium ${
        status === "Completed" ? "text-green-600" : "text-orange-600"
      }`}
    >
      Status: {status}
    </p>
  </div>
);

// Main Component
const LegacyMilestoneItem: React.FC<LegacyMilestoneItemProps> = ({
  id,
  title,
  dueDate,
  status,
  onUpdateStatus,
  onEdit,
}) => {
  const toggleStatus = useToggleStatus(status, onUpdateStatus);

  return (
    <div className="border border-gray-300 rounded-xl p-4 shadow-sm space-y-3">
      {/* Reusable details section */}
      <MilestoneDetails title={title} dueDate={dueDate} status={status} />

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={toggleStatus}
          className="px-3 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-sm"
        >
          Toggle Status
        </button>
        <button
          onClick={() => onEdit(id)}
          className="px-3 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default LegacyMilestoneItem;
