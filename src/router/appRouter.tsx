import { Routes, Route, Navigate } from "react-router-dom";
import Aristotle from "../pages/Aristotle";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Aristotle />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
