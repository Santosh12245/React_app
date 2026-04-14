import { useState } from "react";
import Dashboard from "./dashboard/Dashboard";
import RoleSelector from "./common/RoleSelector";
import NoAccess from "./common/NoAccess";
import StatusSelector from "./common/StatusSelector";


const AdminPanel = () => {
  return (
    <div className="bg-green-100 border-l-4 border-green-500 p-4 m-4 rounded shadow">
      <h2 className="font-bold text-green-700">
        Admin Panel Active
      </h2>
    </div>
  );
};

const UserGateway = () => {
  const [role, setRole] = useState("admin");
  const [status, setStatus] = useState("active");

  const user = {
    name: "Alex",
    role: role,
    status: status,
  };

  if (user.status === "suspended") {
    return (
      <div className="flex justify-center items-center h-screen bg-white-100">
        <div className="bg-white p-10 rounded-xl shadow-lg text-center">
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
      {/* Top Bar */}
      <div className="flex justify-between items-center p-4 bg-gray-100 shadow">
        <h1 className="text-lg font-semibold">
          👋 Welcome, {user.name}
        </h1>

        <div className="flex gap-4">
          <RoleSelector role={role} setRole={setRole} />
          <StatusSelector status={status} setStatus={setStatus} /> {/* ✅ NEW */}
        </div>
      </div>

      {/* Role-based Rendering */}
      {user.role === "admin" ? (
        <>
          <AdminPanel />
          <Dashboard />
        </>
      ) : (
        <NoAccess />
      )}
    </div>
  );
};

export default UserGateway;