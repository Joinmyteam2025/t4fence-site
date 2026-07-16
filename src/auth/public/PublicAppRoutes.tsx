import { ConvexProvider } from "convex/react";
import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLandingPage } from "@/pages/PublicLandingPage";
import { convex } from "../convexClient";

export function PublicAppRoutes() {
  return (
    <ConvexProvider client={convex}>
      <Routes>
        <Route path="/" element={<PublicLandingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ConvexProvider>
  );
}
