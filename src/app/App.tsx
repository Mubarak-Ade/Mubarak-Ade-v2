import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { PortfolioPage } from "../features/portfolio/PortfolioPage";
import { ProjectDetailPage } from "../features/portfolio/pages/ProjectDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
