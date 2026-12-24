import Add from "./components/Add";
import List from "./components/List";
import Orders from "./components/Orders";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLogin from "./components/AdminLogin";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import {Toaster} from 'react-hot-toast'
import Users from "./components/Users";
import Notifications from "./components/Notifications";


const App = () => {
  const location = useLocation();
  const showSidebar =
    Boolean(localStorage.getItem("adminToken")) &&
    location.pathname !== "/admin/login";

  return (
    <>
      <Toaster/>
      {showSidebar && <Sidebar />}
      <Routes>

        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/add"
          element={
            <ProtectedRoute>
              <Add />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/list"
          element={
            <ProtectedRoute>
              <List />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;