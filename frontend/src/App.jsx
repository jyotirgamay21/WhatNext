import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Skills from "./pages/Skills";
import JobTrends from "./pages/JobTrends";
import Performance from "./pages/Performance";
import Login from "./pages/Login";
function App() {
  return (
    <BrowserRouter>

      <Navbar />   {/* 👈 YE LINE ADD KAR */}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/job-trends" element={<JobTrends />} />
        <Route path="/performance" element={<Performance />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;