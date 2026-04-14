const MainContent = () => {
  return (
    <div className="w-3/4 p-4">
      <h2 className="text-xl font-bold">Main Content</h2>
      <p>This is your dashboard area.</p>
        <h1 className="text-xl font-bold">
        Current Year: {new Date().getFullYear()}
  </h1>

    </div>
  );
};

export default MainContent;