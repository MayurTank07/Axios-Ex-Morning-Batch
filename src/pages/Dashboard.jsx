import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import { EMPLOYEE_API, getPhotoUrl } from "../api";

export default function Dashboard() {
  const location = useLocation();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [designation, setDesignation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [message, setMessage] = useState("");

  async function deleteEmployee(employee) {
    if (!window.confirm(`Delete ${employee.empname}?`)) return;

    setDeletingId(employee.id);
    setError("");
    setMessage("");

    try {
      await axios.delete(`${EMPLOYEE_API}/${employee.id}`);
      setEmployees((current) => current.filter((item) => item.id !== employee.id));
      setMessage(`${employee.empname} was deleted.`);
    } catch (err) {
      console.error(err);
      setError("Could not delete this employee.");
    } finally {
      setDeletingId(null);
    }
  }

  useEffect(() => {
    async function loadEmployees() {
      try {
        const response = await axios.get(EMPLOYEE_API);
        setEmployees(response.data);
      } catch (err) {
        console.error(err);
        setError("Could not load employees.");
      } finally {
        setLoading(false);
      }
    }

    loadEmployees();
  }, []);

  const designations = useMemo(
    () =>
      [...new Set(employees.map((employee) => employee.empDesg).filter(Boolean))]
        .sort(),
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase();

    return employees.filter((employee) => {
      const matchesSearch = [
        employee.empID,
        employee.empname,
        employee.empDesg,
      ].some((value) => String(value ?? "").toLowerCase().includes(query));

      const matchesDesignation =
        !designation || employee.empDesg === designation;

      return matchesSearch && matchesDesignation;
    });
  }, [employees, search, designation]);

  const totalSalary = employees.reduce(
    (sum, employee) => sum + Number(employee.empSalary || 0),
    0
  );

  const averageSalary = employees.length
    ? totalSalary / employees.length
    : 0;

  const formatSalary = (value) =>
    `₹${Number(value).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;

  return (
    <div className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h2 mb-1">Admin dashboard</h1>
          <p className="text-muted mb-0">
            View employees and manage their records.
          </p>
        </div>

        <Link to="/admin/add" className="btn btn-primary">
          + Add employee
        </Link>
      </div>

      {location.state?.message && (
        <div className="alert alert-success">{location.state.message}</div>
      )}
      {message && <div className="alert alert-success">{message}</div>}

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-muted mb-1">Total employees</p>
                  <h2 className="mb-0">{employees.length}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-muted mb-1">Total salary</p>
                  <h2 className="mb-0">{formatSalary(totalSalary)}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <p className="text-muted mb-1">Average salary</p>
                  <h2 className="mb-0">{formatSalary(averageSalary)}</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="row g-3 mb-3">
                <div className="col-md-8">
                  <label htmlFor="employee-search" className="form-label">
                    Search employees
                  </label>
                  <input
                    id="employee-search"
                    type="search"
                    className="form-control"
                    placeholder="Search by name, ID, or designation"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label htmlFor="designation-filter" className="form-label">
                    Designation
                  </label>
                  <select
                    id="designation-filter"
                    className="form-select"
                    value={designation}
                    onChange={(event) => setDesignation(event.target.value)}
                  >
                    <option value="">All designations</option>
                    {designations.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="text-muted">
                Showing {filteredEmployees.length} of {employees.length} employees
              </p>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>ID</th>
                      <th>Designation</th>
                      <th>Salary</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((employee) => (
                      <tr key={employee.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {employee.profilePhoto && (
                              <img
                                src={getPhotoUrl(employee.profilePhoto)}
                                alt=""
                                className="rounded-circle"
                                style={{
                                  width: 40,
                                  height: 40,
                                  objectFit: "cover",
                                }}
                              />
                            )}
                            {employee.empname}
                          </div>
                        </td>
                        <td>{employee.empID}</td>
                        <td>{employee.empDesg || "Not assigned"}</td>
                        <td>{formatSalary(employee.empSalary)}</td>
                        <td className="text-end">
                          <div className="d-inline-flex gap-2">
                            {/* Open the edit form with this employee selected. */}
                            <Link
                              to={`/admin/update?employee=${encodeURIComponent(employee.id)}`}
                              className="btn btn-outline-primary btn-sm"
                              aria-label={`Edit ${employee.empname}`}
                              title={`Edit ${employee.empname}`}
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 20h9" />
                                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z" />
                              </svg>
                            </Link>
                            {/* Confirm and delete only this row's employee. */}
                            <button
                              type="button"
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => deleteEmployee(employee)}
                              disabled={deletingId !== null}
                              aria-label={`Delete ${employee.empname}`}
                              title={`Delete ${employee.empname}`}
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M3 6h18" />
                                <path d="M8 6V4h8v2" />
                                <path d="M5 6l1 14h12l1-14" />
                                <path d="M10 10v6M14 10v6" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredEmployees.length === 0 && (
                  <p className="text-center text-muted py-3">
                    No employees match your filters.
                  </p>
                )}
              </div>

            </div>
          </div>
        </>
      )}
    </div>
  );
}
