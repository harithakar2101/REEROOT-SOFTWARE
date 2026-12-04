import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { LandingPage } from "./components/LandingPage";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Profile } from "./components/Profile";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Dashboard } from "./components/Dashboard";
import { MachineMonitoring } from "./components/MachineMonitoring";
import { MachineControl } from "./components/MachineControl";
import { WasteCollection } from "./components/WasteCollection";
import { Marketplace } from "./components/Marketplace";
import { Orders } from "./components/Orders";
import { ProductComparison } from "./components/ProductComparison";
import { CropRecommendation } from "./components/CropRecommendation";
import { QualityPrediction } from "./components/QualityPrediction";
import { Sustainability } from "./components/Sustainability";
import { Support } from "./components/Support";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/app", element: <Dashboard /> },
      { path: "/app/dashboard", element: <Dashboard /> },
      { path: "/app/monitoring", element: <MachineMonitoring /> },
      { path: "/app/machine-control", element: <MachineControl /> },
      { path: "/app/waste", element: <WasteCollection /> },
      { path: "/app/marketplace", element: <Marketplace /> },
      { path: "/app/orders", element: <Orders /> },
      { path: "/app/product-comparison", element: <ProductComparison /> },
      { path: "/app/crops", element: <CropRecommendation /> },
      { path: "/app/quality", element: <QualityPrediction /> },
      { path: "/app/sustainability", element: <Sustainability /> },
      { path: "/app/support", element: <Support /> },
      { path: "/app/profile", element: <Profile /> },
    ],
  },
]);