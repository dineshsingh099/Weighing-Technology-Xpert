import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";

const Login = lazy(() => import("./pages/auth/Login.jsx"));
const Signup = lazy(() => import("./pages/auth/Signup.jsx"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword.jsx"));
const Privacy = lazy(() =>
  import("./pages/Legal.jsx").then((m) => ({ default: m.Privacy }))
);
const Terms = lazy(() =>
  import("./pages/Legal.jsx").then((m) => ({ default: m.Terms }))
);
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

const DashboardLayout = lazy(() => import("./pages/dashboard/DashboardLayout.jsx"));
const Dashboard = lazy(() => import("./pages/dashboard/Dashboard.jsx"));
const Pending = lazy(() => import("./pages/dashboard/Pending.jsx"));
const Vehicles = lazy(() => import("./pages/dashboard/Vehicles.jsx"));
const ShiftReport = lazy(() => import("./pages/dashboard/ShiftReport.jsx"));
const Owner = lazy(() => import("./pages/dashboard/Owner.jsx"));
const Settings = lazy(() => import("./pages/dashboard/Settings.jsx"));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="pending" element={<Pending />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="shift-report" element={<ShiftReport />} />
          <Route path="settings" element={<Settings />} />
          <Route path="owner" element={<Owner />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
