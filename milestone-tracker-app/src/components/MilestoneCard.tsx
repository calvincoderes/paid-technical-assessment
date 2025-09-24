/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import Button from "./Button";
import type { MilestoneStatus, Milestone } from "../api/types";
import { getStatusColor, toProperString } from "../utils";

import {
  getAllMilestones,
  createMilestone,
  updateMilestone,
  deleteMilestone,
  getMilestonesByStatus,
} from "../api/milestones";

type MilestoneData = {
  id: number;
  title: string;
  dueDate: string;
  status: MilestoneStatus;
};
interface ComponentProps {
  milestoneData: MilestoneData;
  actions: {
    create?: (param: any) => void;
    update?: (param: any) => void;
    delete?: (param: any) => void;
    complete?: (param: any) => void;
    cleanup?: () => void;
  };
}

const MilestoneCard: React.FC<ComponentProps> = ({
  actions,
  milestoneData,
}) => {
  const { id, title, dueDate, status } = milestoneData;
  console.log("actions", { actions, id });

  const statusColor = getStatusColor(status);

  const handleCompleteMilestone = async () => {
    if (milestoneData) {
      console.log("handle compelete milestone", milestoneData);
      try {
        const updatedMilestone = await updateMilestone(milestoneData.id, {
          status: "completed",
        });
        console.log("🔄 Updated Milestone:", updatedMilestone);
        if (actions && typeof actions.cleanup === "function") {
          actions.cleanup();
        }
      } catch (error) {
        console.error("❌ Failed to update milestone:", error);
      }
    } else {
      console.warn("⚠️ No milestones available to update");
    }
  };

   /**
   * Delete milestone using direct API call
   */
   const handleDeleteMilestone = async () => {
    if (milestoneData) {
      try {
        const deleteResult = await deleteMilestone(milestoneData.id);
        console.log('🗑️ Deleted Milestone:', deleteResult);
        if (actions && typeof actions.cleanup === "function") {
          actions.cleanup();
        }
      } catch (error) {
        console.error('❌ Failed to delete milestone:', error);
      }
    } else {
      console.warn('⚠️ No milestones available to delete');
    }
  };

  // const handleComplete = () => {
  //   if (actions && typeof actions.complete === 'function') {
  //     console.log('try complete')
  //     actions.complete(milestoneData);
  //   }
  // };

  const handleUpdate = () => {
    if (actions && typeof actions.update === "function") {
      actions.update(milestoneData);
    }
  };

  const handleDelete = () => {
    if (actions && typeof actions.delete === "function") {
      actions.delete(milestoneData);
    }
  };

  return (
    <>
      <div className="w-full min-h-30 hover:border-slate-400 rounded-lg border-1 border-slate-200 mb-10 p-6 grid grid-cols-4 gap-1 shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)]">
        <div className="col-span-3 flex flex-col">
          <h2 className="text-xl font-semibold mb-4">{title}</h2>
          <span>Due Date: {dueDate}</span>
          <div
            className={`${statusColor} w-fit min-h-10 text-center content-center px-4 py-2 mt-3 rounded`}
          >
            <span className="font-bold">{toProperString(status)}</span>
          </div>
        </div>
        <div className="col-span-1 flex flex-row gap-2 flex-wrap justify-end-safe h-fit">
          {status !== "completed" ? (
            <>
              <Button
                actions={[handleCompleteMilestone]}
                text="Complete"
                color="bg-green-500 hover:bg-green-600"
              />
              <Button
                actions={[handleUpdate]}
                text="Update"
                color="bg-sky-500 hover:bg-sky-600"
              />
              <Button
                actions={[handleDeleteMilestone]}
                text="Delete"
                color="bg-red-500 hover:bg-red-600"
              />
            </>
          ) : (
            <></>
          )}
        </div>
      </div>
    </>
  );
};

export default MilestoneCard;
