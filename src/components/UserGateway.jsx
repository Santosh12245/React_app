import Dashboard from "./dashboard/Dashboard";

const AdminPanel = () => {
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 m-4 rounded shadow">
      <h2 className="font-bold text-yellow-700">
        🔑 Admin Panel Access Granted
      </h2>
      <p className="text-sm text-gray-600">
        You have elevated privileges.
      </p>
    </div>
  );
};

const UserGateway = () => {
  const user = {
    name: "Alex",
    role: "admin",
    status: "active",
  };

  // Suspended case
  if (user.status === "suspended") {
    return (
      <div className="flex justify-center items-center h-screen bg-red-100">
        <div className="bg-white p-8 rounded shadow text-center">
          <h1 className="text-red-600 font-bold text-xl">
            Account Suspended
          </h1>
          <p className="text-gray-600 mt-2">
            Please contact support.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="p-4 text-lg font-semibold">
        👋 Welcome, {user.name}
      </div>

      {user.role === "admin" && <AdminPanel />}

      <Dashboard />
    </div>
  );
};

export default UserGateway;