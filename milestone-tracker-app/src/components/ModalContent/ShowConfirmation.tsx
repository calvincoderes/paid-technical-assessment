import { useGlobalStore } from '../../store/globalStore'

const ShowConfirmation = () => {
  const { hideModal } = useGlobalStore()

  return (
    <div className="space-y-4">
      <p className="text-gray-700">
        Are you sure you want to delete this milestone? This action cannot be undone.
      </p>
      <div className="flex justify-end space-x-3">
        <button
          onClick={() => hideModal()}
          className="px-4 py-2 bg-gray-200 text-gray-900 rounded-md hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            console.log('Deleting milestone...');
            hideModal();
          }}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default ShowConfirmation;