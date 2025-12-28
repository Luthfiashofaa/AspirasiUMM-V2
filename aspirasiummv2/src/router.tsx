import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./pages/LandingPage/LandingPage";
import Login from "./pages/Auth/login";
import Register from "./pages/Auth/Register";
import ComplaintForm from "./pages/Complaint/ComplaintForm";
import ComplaintView from "./pages/Complaint/ComplaintView";
import DetailFasilitas from "./pages/Complaint/DetailFasilitas";
import DetailLayanan from "./pages/Complaint/DetailLayanan";
import DetailAkademik from "./pages/Complaint/DetailAkademik";
import DetailKebersihan from "./pages/Complaint/DetailKebersihan";
import ViewDetailComplaint from "./pages/Complaint/ViewDetailComplaint";
import Faq from "./pages/FAQ/Faq";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import Statistik from "./pages/Statistik/Statistik";

const router = createBrowserRouter([
{
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/form-pengaduan",
    element: <ComplaintForm />,
  },
  {
    path: "/pengaduan",
    element: <ComplaintView />,
  },
  {
    path: "/pengaduan/fasilitas",
    element: <DetailFasilitas />,
  },
  {
    path: "/pengaduan/layanan",
    element: <DetailLayanan />,
  },
  {
    path: "/pengaduan/akademik",
    element: <DetailAkademik />,
  },
  {
    path: "/pengaduan/kebersihan",
    element: <DetailKebersihan />,
  },
  {
    path: "/complaint/:id",
    element: <ViewDetailComplaint />,
  },
  {
    path: "/comment/:id",
    element: <ViewDetailComplaint />,
  },
  {
    path: "/faq",
    element: <Faq />,
  },
  {
    path: "/admin/dashboard",
    element: <AdminDashboard />,
  },
  {
    path: "/statistik",
    element: <Statistik />,
  },
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;