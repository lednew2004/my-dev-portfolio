import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./page/Home";
import ProjectDetail from "./page/ProjectDetail";
import WhatsAppButton from "./components/WhatsAppButton"; // import do botão

function App() {
  return (
    <BrowserRouter>
      <div className="bg-slate-950 text-white min-h-screen relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
        </Routes>

        {/* Botão flutuante do WhatsApp */}
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}

export default App;
