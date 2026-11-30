import Add from "./components/Add";
import List from "./components/List";
import Orders from "./components/Orders";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/protectedRoute";
import AdminLogin from "./components/AdminLogin";
import { Navigate, Route, Routes } from "react-router-dom";
import {Toaster} from 'react-hot-toast'


const App = () => {
  return (
    <>
      <Toaster/>
      <Sidebar />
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
      </Routes>
    </>
  );
};

export default App;