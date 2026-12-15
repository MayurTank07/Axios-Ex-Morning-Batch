import React, {
    useState,
    useEffect
} from "react";

import axios from "axios";

import {
    Link,
    useLocation
} from "react-router-dom";

import {
    EMPLOYEE_API,
    getPhotoUrl
} from "../api";

const GetData = () => {

    const location = useLocation();

    const [employees, setEmployees] = useState([]);

    const [loading, setLoading] = useState(true);

    const [message, setMessage] = useState("");


    // GET - Fetch Employees

    const getEmployees = async () => {

        setLoading(true);
        setMessage("");

        try {

            const response = await axios.get(
                EMPLOYEE_API
            );

            setEmployees(response.data);

        } catch (error) {

            console.log(error);

            setMessage("Error Fetching Employees!");

        } finally {

            setLoading(false);

        }

    };


    // Automatically fetch employees

    useEffect(() => {

        getEmployees();

    }, []);


    return (

        <div className="container mt-5">

            {/* Public site heading, visible without an admin login. */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h3 mb-0">Employee Management</h1>
            </div>

            {/* Page Header */}

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">

                <div>

                    <h2 className="fw-bold">
                        All Employees
                    </h2>

                    <p className="text-muted mb-0">

                        Total Employees: {employees.length}

                    </p>

                </div>

                <div className="d-flex gap-2">

                    <button
                        className="btn btn-outline-primary"
                        onClick={getEmployees}
                        disabled={loading}
                    >
                        Refresh
                    </button>

                    {/* Visitors log in; signed-in admins can open their dashboard. */}
                    {sessionStorage.getItem("adminLoggedIn") === "true" ? (
                        <Link to="/admin" className="btn btn-primary">
                            Admin dashboard
                        </Link>
                    ) : (
                        <Link to="/login" className="btn btn-primary">
                            Admin login
                        </Link>
                    )}

                </div>

            </div>


            {/* Success Message */}

            {location.state?.message && (

                <div className="alert alert-success">

                    {location.state.message}

                </div>

            )}


            {/* Error Message */}

            {message && (

                <div className="alert alert-danger">

                    {message}

                </div>

            )}


            {/* Loading */}

            {loading && (

                <div className="text-center py-5">

                    <div className="spinner-border text-primary" />

                    <p className="mt-3">
                        Loading Employees...
                    </p>

                </div>

            )}



            {/* Employee Cards */}

            {!loading && (

                <div className="row g-4">

                    {employees.map((employee) => (

                        <div
                            className="col-sm-6 col-lg-4"
                            key={employee.id}
                        >

                            <div className="card border-0 shadow-sm h-100">

                                <div className="card-body text-center p-4">

                                    {/* Employee Profile Photo */}

                                    {employee.profilePhoto ? (

                                        <img

                                            src={getPhotoUrl(
                                                employee.profilePhoto
                                            )}

                                            alt={employee.empname}

                                            className="rounded-circle border mb-3"

                                            style={{

                                                width: "120px",

                                                height: "120px",

                                                objectFit: "cover"

                                            }}

                                        />

                                    ) : (

                                        <div

                                            className="rounded-circle bg-secondary text-white d-flex justify-content-center align-items-center mx-auto mb-3"

                                            style={{

                                                width: "120px",

                                                height: "120px",

                                                fontSize: "45px"

                                            }}

                                        >

                                            {employee.empname
                                                ?.charAt(0)
                                                .toUpperCase()}

                                        </div>

                                    )}


                                    {/* Employee Details */}

                                    <h4 className="fw-bold">

                                        {employee.empname}

                                    </h4>

                                    <span className="badge bg-primary mb-3">

                                        {employee.empDesg || "Not Assigned"}

                                    </span>

                                    <hr />

                                    <p className="text-muted">

                                        Employee ID: {employee.empID}

                                    </p>

                                    <h5 className="text-success">

                                        ₹{Number(
                                            employee.empSalary
                                        ).toLocaleString("en-IN")}

                                    </h5>

                                    <small className="text-muted">

                                        Employee Salary

                                    </small>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}


            {/* Empty Employee List */}

            {!loading && !message && employees.length === 0 && (

                <div className="text-center py-5">

                    <h4>No Employees Found</h4>

                    {/* Creating the first employee requires admin access. */}
                    <Link to="/login" className="btn btn-primary mt-3">
                        Admin login
                    </Link>

                </div>

            )}

        </div>

    );
};

export default GetData;
