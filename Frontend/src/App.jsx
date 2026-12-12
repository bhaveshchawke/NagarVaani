import "./App.css";
import { Routes, Route } from "react-router-dom";
import { AppLayout } from "./layout/AppLayout";
import { DashBoard } from "./pages/DashBoard";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AppLayout />} />
        <Route index element={<DashBoard />} />
      </Routes>
    </>
  );
}

export default App;
