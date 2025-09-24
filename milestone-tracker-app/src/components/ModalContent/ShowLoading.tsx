
const ShowLoading = () => {

  return (
    <div className="text-center py-6">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Please wait while we process your request...</p>
    </div>
  )
}

export default ShowLoading;