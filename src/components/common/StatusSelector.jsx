const StatusSelector = ({ status, setStatus }) => {
  return (
    <select
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="active">Active</option>
      <option value="suspended">Suspended</option>
    </select>
  );
};

export default StatusSelector;