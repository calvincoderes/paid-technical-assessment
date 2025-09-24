import { create } from 'zustand';
import React from 'react';

// Define the modal state type
type ModalState = 'hidden' | 'shown';

// Define modal content interface for on-demand modals
interface ModalContent {
  title: string;
  componentNode: React.ReactNode;
  size?: 'small' | 'medium' | 'large';
  showCloseButton?: boolean;
}

// Define the global store interface
interface GlobalStore {
  // === MODAL STATE ===
  modalState: ModalState;
  modalContent: ModalContent | null;
  showModal: () => void;
  hideModal: () => void;

  // === ON-DEMAND MODAL METHODS ===
  showModalWithContent: (content: ModalContent) => void;
  clearModalContent: () => void;

  // === PAGE LOADING STATE ===
  isPageLoading: boolean;
  setPageLoading: (loading: boolean) => void;

 
}

// Create the global store using Zustand
export const useGlobalStore = create<GlobalStore>((set) => ({
  // === MODAL STATE IMPLEMENTATION ===
  modalState: 'hidden',
  modalContent: null,
  showModal: () => set({ modalState: 'shown' }),
  hideModal: () => set({ modalState: 'hidden', modalContent: null }),

  // === ON-DEMAND MODAL IMPLEMENTATION ===
  showModalWithContent: (content: ModalContent) => set({
    modalState: 'shown',
    modalContent: content
  }),
  clearModalContent: () => set({ modalContent: null }),

  // === PAGE LOADING STATE IMPLEMENTATION ===
  isPageLoading: false,
  setPageLoading: (loading: boolean) => set({ isPageLoading: loading }),

}));

// === USAGE EXAMPLES ===
// In your components, use the store like this:
//
// import { useGlobalStore } from '../store/globalStore';
//
// const MyComponent = () => {
//   const { modalState, showModal, hideModal } = useGlobalStore();
//   const { isPageLoading, setPageLoading } = useGlobalStore();
//
//   // Or destructure only what you need:
//   const showModal = useGlobalStore((state) => state.showModal);
//   const isLoading = useGlobalStore((state) => state.isPageLoading);
//
//   return (
//     <div>
//       {modalState === 'shown' && <Modal />}
//       {isPageLoading && <LoadingSpinner />}
//       <button onClick={showModal}>Show Modal</button>
//     </div>
//   );
// };