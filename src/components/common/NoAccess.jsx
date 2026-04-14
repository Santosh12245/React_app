const NoAccess = () => {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="bg-white shadow-lg rounded-xl p-8 text-center max-w-md">
        <h2 className="text-xl font-bold text-red-600 mb-2">
          Access Restricted
        </h2>

        <p className="text-gray-600">
          You do not have sufficient privileges to access this section.
        </p>

        <p className="text-sm text-gray-400 mt-2">
          Please contact your administrator if you believe this is an error.
        </p>
      </div>
    </div>
  );
};

export default NoAccess;