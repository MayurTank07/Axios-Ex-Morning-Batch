import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function logout() {
    sessionStorage.removeItem("adminLoggedIn");
    navigate("/", { replace: true });
  }

  const navClass = ({ isActive }) =>
    isActive ? "btn btn-light" : "btn btn-outline-light";

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-dark py-3">
        <div className="container d-flex flex-wrap align-items-center gap-2">
          <NavLink to="/" className="navbar-brand fw-bold me-auto">
            Employee Management
          </NavLink>

          <NavLink to="/admin" end className={navClass}>
            Dashboard
          </NavLink>
          <NavLink to="/admin/add" className={navClass}>
            Add
          </NavLink>

          <button
            type="button"
            className="btn btn-outline-warning"
            onClick={logout}
          >
            Log out
          </button>
        </div>
      </nav>

      <main className="pb-5">
        <Outlet />
      </main>
    </div>
  );
}
