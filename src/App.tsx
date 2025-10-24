import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import ProjectDetail from "./components/details/ProjectDetail";
import TaskDetail from "./components/details/TaskDetail";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/task/:id" element={<TaskDetail />} />
      </Routes>
    </Suspense>
  );
}

export default App;
