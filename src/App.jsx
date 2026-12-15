import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import GetData from "./Components/GetData";
import Home from "./Components/Home";
import PostData from "./Components/PostData";
import UpdateData from "./Components/UpdateData";
import DeleteData from "./Components/DeleteData";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function ProtectedRoute({ children }) {
  const isLoggedIn = sessionStorage.getItem("adminLoggedIn") === "true";

  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GetData />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="add" element={<PostData />} />
          <Route path="update" element={<UpdateData />} />
          <Route path="delete" element={<DeleteData />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}