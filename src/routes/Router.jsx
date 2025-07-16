import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "../layouts/RootLayout";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import AuthLayout from "../layouts/AuthLayout";
import SignUp from "../features/auth/pages/SignUp";
import SignIn from "../features/auth/pages/SignIn";
import AllScholarships from "../features/scholarships/pages/AllScholarships";
import ScholarshipDetails from "../features/scholarships/pages/ScholarshipDetails";
import ApplyScholarshipForm from "../features/scholarships/pages/ApplyScholarshipForm";
import Payment from "../features/payment/pages/Payment";
import TermsAndConditions from "../pages/TermsAndConditions";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../features/dashboard/Dashboard";
import AddScholarship from "../features/dashboard/moderator/pages/AddScholarship";
import MyApplications from "../features/dashboard/user/pages/MyApplications";
import EditApplicationForm from "../features/dashboard/user/components/EditApplicationForm";
import MyApplicationDetails from "../features/dashboard/user/components/MyApplicationDetails";
import MyReviews from "../features/dashboard/user/pages/MyReviews";
import MyProfile from "../features/dashboard/profile/pages/MyProfile";
import ManageScholarships from "../features/dashboard/moderator/pages/ManageScholarships";
import AllReviews from "../features/dashboard/moderator/pages/AllReviews";
import AllAppliedScholarships from "../features/dashboard/moderator/pages/AllAppliedScholarships";
import ManageUsers from "../features/dashboard/admin/pages/ManageUsers";
import AdminAnalyticsChart from "../features/dashboard/admin/pages/AdminAnalyticsChart";
import ModeratorOrAdminRoute from "./ModeratorOrAdminRoute";
import AdminRoute from "./AdminRoute";
import Forbidden from "../pages/Forbidden";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <NotFound></NotFound>,
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: "/all-scholarship",
          Component: AllScholarships
        },
        {
          path: "/all-scholarship/:id",
          element: <PrivateRoute><ScholarshipDetails></ScholarshipDetails></PrivateRoute>
        },
        {
          path: "/apply-scholarship/:id",
          element: <PrivateRoute><ApplyScholarshipForm></ApplyScholarshipForm></PrivateRoute>
        },
        {
          path: "/payment/:applicationId",
          element: <PrivateRoute><Payment></Payment></PrivateRoute>
        },
        {
          path: "/terms-conditions",
          Component: TermsAndConditions
        }
    ]
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "signup",
        Component: SignUp
      },
      {
        path: "signin",
        Component: SignIn
      }
    ]
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout></DashboardLayout></PrivateRoute>,
    children: [
      {
        index: true,
        element: <Navigate to="my-profile" replace />
      },
      {
        path: "my-profile",
        element: <PrivateRoute><MyProfile></MyProfile></PrivateRoute>
      },
      {
        path: "my-applications",
        element: <PrivateRoute><MyApplications></MyApplications></PrivateRoute>
      },
      {
        path: "my-application/:id",
        element: <PrivateRoute><MyApplicationDetails></MyApplicationDetails></PrivateRoute>
      },
      {
        path: "edit-application/:id",
        element: <PrivateRoute><EditApplicationForm></EditApplicationForm></PrivateRoute>
      },
      {
        path: "my-reviews",
        element: <PrivateRoute><MyReviews></MyReviews></PrivateRoute>
      },
      {
        path: "add-scholarship",
        element: <ModeratorOrAdminRoute><AddScholarship></AddScholarship></ModeratorOrAdminRoute>
      },
      {
        path: "manage-scholarships",
        element: <ModeratorOrAdminRoute><ManageScholarships></ManageScholarships></ModeratorOrAdminRoute>
      },
      {
        path: "all-reviews",
        element: <ModeratorOrAdminRoute><AllReviews></AllReviews></ModeratorOrAdminRoute>
      },
      {
        path: "all-applied-scholarships",
        element: <ModeratorOrAdminRoute><AllAppliedScholarships></AllAppliedScholarships></ModeratorOrAdminRoute>
      },
      {
        path: "manage-users",
        element: <AdminRoute><ManageUsers></ManageUsers></AdminRoute>
      },
      {
        path: "admin-analytics-chart",
        element: <AdminRoute><AdminAnalyticsChart></AdminAnalyticsChart></AdminRoute>
      }
    ]
  },
  {
    path: "/forbidden",
    Component: Forbidden
  },
]);