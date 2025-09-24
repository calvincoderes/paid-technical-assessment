import { useState, useEffect } from "react";
import { useGlobalStore } from "../../store/globalStore";
import { useMilestones } from "../../hooks/useMilestones";
import type { Milestone } from "../../api/types";

type AddMilestoneProps = {
  milestoneData: Milestone;
  cleanupAction?: () => void;
};

const UpdateMilestone = ({ milestoneData, cleanupAction }: AddMilestoneProps) => {
  const { hideModal } = useGlobalStore();
  const { updateExistingMilestone, createError, createLoading } = useMilestones();

  const [formData, setFormData] = useState({
    title: milestoneData.title ?? "",
    dueDate: milestoneData.due_date ?? "2025-01-01",
  });

  const [error, setError] = useState("");
  const [isSuccess, setSuccess] = useState<boolean | null>(null)

   
   const handleUpdateWithHook = async () => {
    if (milestoneData) {
      const updatedMilestone = await updateExistingMilestone(milestoneData.id, {
        title: formData.title,
        due_date: formData.dueDate,
      });
      if (updatedMilestone) {
        console.log('🎣 Hook Updated Milestone:', updatedMilestone);
      }
    } else {
      console.warn('⚠️ No milestones available to update via hook');
    }
  };

  const isButtonDisabled = !formData.title || !formData.dueDate;
  const submitButtonColorStyle = isButtonDisabled
    ? "bg-gray-300 text-gray-400 rounded-md hover:bg-gray-300"
    : "bg-blue-600 text-white rounded-md hover:bg-blue-700";

  useEffect(() => {
    if (createError) {
      setError("Operation Failed.");
    }
  }, [createError]);

  useEffect(() => {
    if (isSuccess) {
      if (cleanupAction) {
        cleanupAction()
      }
      setTimeout(() => {
        hideModal();
      }, 1000);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess,cleanupAction])
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Milestone Title
        </label>
        <input
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter milestone title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <input
          type="date"
          id="due_date"
          name="trip-start"
          min="2025-01-01"
          max="2100-12-31"
          value={formData.dueDate}
          onChange={(e) =>
            setFormData({ ...formData, dueDate: e.target.value })
          }
        />
        {/* <textarea
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter milestone description"
            /> */}
      </div>

      <section id="form-notice-section">
        {error || createError ? (
          <>
            <div className="w-full p-2 my-2 min-h-10 bg-rose-200 rounded-md text-red-800 font-medium">
              <span>{error}</span>
            </div>
          </>
        ) : (
          <></>
        )}
        {isSuccess ? (
          <>
            <div className="w-full p-2 my-2 min-h-10 bg-green-300 rounded-md text-green-800 font-medium">
              <span>Milestone added successfully</span>
            </div>
          </>
        ) : (
          <></>
        )}
      </section>
      <section id="modal-actions">
        <div className="flex justify-end space-x-3 pt-4">
          <button
            onClick={() => hideModal()}
            className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200"
            disabled={createLoading}
          >
            Cancel
          </button>
          {createLoading ? (
            <>
              <button
                onClick={() => {}}
                className={`px-4 py-2 bg-blue-700 text-white rounded-md`}
                disabled
              >
                Creating Milestone...
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleUpdateWithHook}
                className={`px-4 py-2 ${submitButtonColorStyle}`}
                disabled={isButtonDisabled}
              >
                Update Milestone
              </button>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default UpdateMilestone;
