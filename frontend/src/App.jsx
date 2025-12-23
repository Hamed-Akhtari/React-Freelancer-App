import { Navigate, Route, Routes } from "react-router-dom";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import Auth from "./features/authentication/pages/Auth";
import CompleteProfile from "./features/authentication/pages/CompleteProfile";
import Projects from "./features/projects/pages/Projects";
import Home from "./features/authentication/pages/Home";
import NotFound from "./features/authentication/pages/NotFound";
import Project from "./features/project/pages/Project";
import { DarkModeProvider } from "./shared/context/DarkModeContext";
import OwnerLayout from "./features/owner/components/OwnerLayout";
import OwnerDashboard from "./features/owner/pages/OwnerDashboard";
import FreelancerDashboard from "./features/freelancer/pages/FreelancerDashboard";
import Proposals from "./features/proposals/pages/Proposals";
import SubmittedProjects from "./features/freelancer/pages/SubmittedProjects";
import FreelancerLayout from "./features/freelancer/components/FreelancerLayout";
import AdminLayout from "./features/admin/components/AdminLayout";
import AdminDashboard from "./features/admin/pages/AdminDashboard";
import Users from "./features/admin/pages/Users";
import Categories from "./features/categories/pages/Categories";
import ProtectedRoute from "./shared/components/layout/ProtectedRoute";

function App() {
  const queryClient = new QueryClient();

  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <Toaster />
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/complete-profile" element={<CompleteProfile />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="projects" element={<SubmittedProjects />} />
            <Route path="proposals" element={<Proposals />} />
            <Route path="categories" element={<Categories />} />
          </Route>
          <Route
            path="/owner"
            element={
              <ProtectedRoute>
                <OwnerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<OwnerDashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<Project />} />
          </Route>
          <Route
            path="/freelancer"
            element={
              <ProtectedRoute>
                <FreelancerLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<FreelancerDashboard />} />
            <Route path="proposals" element={<Proposals />} />
            <Route path="projects" element={<SubmittedProjects />} />
          </Route>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </QueryClientProvider>
    </DarkModeProvider>
  );
}

export default App;

// Authenticate: who is he/she : name , ...
// Authorized: permission, access to route or file
