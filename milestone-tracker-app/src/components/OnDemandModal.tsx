import React from 'react';
import { useGlobalStore } from '../store/globalStore';

const OnDemandModal: React.FC = () => {
  const { modalState, modalContent, hideModal } = useGlobalStore();

  const handleClose = React.useCallback(() => {
    hideModal();
  }, [hideModal]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (modalState === 'shown') {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [modalState, handleClose]);

  if (modalState === 'hidden' || !modalContent) {
    return null;
  }

  const { title, componentNode, size = 'medium', showCloseButton = true } = modalContent;

  const sizeClasses = {
    small: 'max-w-md',
    medium: 'max-w-lg',
    large: 'max-w-4xl'
  };

  return (
    <>
    {/* Backdrop */}
    <div className="fixed inset-0 bg-gray-900 opacity-75 z-40"></div>
    {/* actual modal */}
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="on-demand-modal-title"
    >
      <div
        className={`bg-white rounded-lg shadow-xl w-full mx-4 ${sizeClasses[size]} max-h-[90vh] overflow-hidden flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="on-demand-modal-title" className="text-xl font-semibold text-gray-900">
            {title}
          </h2>
          {showCloseButton && (
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Close modal"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Modal Body - Dynamic Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {componentNode}
        </div>
      </div>
    </div>
    </>
  );
};

export default OnDemandModal;