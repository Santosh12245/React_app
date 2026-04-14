const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <h2 className="text-lg font-semibold mb-6">Menu</h2>

      <ul className="space-y-4">
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">🏠 Home</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">👤 Profile</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">⚙️ Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;