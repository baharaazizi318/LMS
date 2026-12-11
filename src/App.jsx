import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Dashboard />

      <Footer />
    </div>
  );
}

export default App;