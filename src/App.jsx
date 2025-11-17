import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home"
import SavedJobs from "./pages/SavedJobs";
import Resume from "./pages/Resume";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/saved" element={<SavedJobs />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
