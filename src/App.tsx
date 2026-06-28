import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import RoadmapDetail from "@/pages/RoadmapDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap/:slug" element={<RoadmapDetail />} />
      </Routes>
    </Router>
  );
}
