const RoleSelector = ({ role, setRole }) => {
  return (
    <div className="flex items-center gap-3">
      <label className="font-medium text-gray-700">Select Role:</label>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default RoleSelector;