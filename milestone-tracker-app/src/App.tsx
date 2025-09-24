import { useState, useEffect, Fragment } from "react";
import { useGlobalStore } from "./store/globalStore";
import { useMilestones } from "./hooks/useMilestones";

// components
import "./App.css";
import OnDemandModal from "./components/OnDemandModal";
import Button from "./components/Button";
import AddMilestone from "./components/ModalContent/AddMilestone";
// import ShowLoading from "./components/ModalContent/ShowLoading";
import UpdateMilestone from "./components/ModalContent/UpdateMilestone";
// import ShowConfirmation from "./components/ModalContent/ShowConfirmation";
import Loader from "./components/Loader";
import MilestoneCard from "./components/MilestoneCard";
import type { Milestone } from "./api/types";

function App() {
  // stores
  const { showModalWithContent } = useGlobalStore();
  // hooks
  const {
    milestones,
    fetchLoading,
    fetchMilestones,
  } = useMilestones();
  // local states
  const [count, setCount] = useState(0);

  // === MODAL TRIGGER HANDLERS ===
  const handlerAddMilestone = () => {
    showModalWithContent({
      title: "Add New Milestone",
      size: "medium",
      componentNode: <AddMilestone cleanupAction={fetchMilestones} />,
    });
  };

  const handlerUpdateMilestone = (milestoneData: Milestone) => {
    showModalWithContent({
      title: "Update Milestone",
      size: "medium",
      componentNode: (
        <UpdateMilestone
          milestoneData={milestoneData}
          cleanupAction={fetchMilestones}
        />
      ),
    });
  };

  useEffect(() => {
    fetchMilestones();
  }, [fetchMilestones]);

  return (
    <div>
      <section id="page-header" className="h-12 mb-2 p-1">
        <h1 className="text-3xl font-bold w-fit border-b-1 border-solid border-b-gray-300 pb-1">
          Milestone Tracker
        </h1>
      </section>
      <section id="page-body">
        <div className="lg:mx-[20vw] flex flex-col gap-4">
          <div id="sticky-header" className="sticky top-9 z-10 h-10 p-1">
            <div className="flex flex-row justify-end-safe items-center gap-2">
              <Button actions={[handlerAddMilestone]} text="+ New Milestone" />
            </div>
          </div>
          <div id="main-content" className="min-h-[100vh] p-4">
            {/* Cards */}
            {/* {console.log('milestone data', milestones )} */}
            <div className="space-y-6">
              {fetchLoading ? (
                <Loader />
              ) : milestones && milestones.length > 0 ? (
                milestones.map((milestone) => (
                  <Fragment key={milestone.id}>
                    <MilestoneCard
                      actions={{
                        cleanup: () => fetchMilestones(),
                        update: () => handlerUpdateMilestone(milestone),
                      }}
                      milestoneData={{
                        id: milestone.id,
                        title: milestone.title,
                        dueDate: milestone.due_date,
                        status: milestone.status,
                      }}
                    />
                  </Fragment>
                ))
              ) : (
                <div className="w-full text-center mt-5 pt-5">
                  No Milestone record found.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* On-Demand Modal - Always present but conditionally rendered */}
      <OnDemandModal />
    </div>
  );
}

export default App;
