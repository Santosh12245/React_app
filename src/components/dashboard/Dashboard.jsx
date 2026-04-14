import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import StatusFooter from "./StatusFooter";

const Dashboard = () => {
  return (
    <div className="flex">
      
      <Sidebar />

      <div className="flex flex-col flex-1 min-h-screen">
        <MainContent />
        <StatusFooter />
      </div>

    </div>
  );
};

export default Dashboard;