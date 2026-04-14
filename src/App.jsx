import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import UserGateway from "./components/UserGateway";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <UserGateway />
      <Footer />
    </div>
  );
}

export default App;