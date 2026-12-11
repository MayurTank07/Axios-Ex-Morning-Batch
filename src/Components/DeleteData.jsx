import React, {
    useState,
    useEffect
} from "react";

import axios from "axios";

import {
    EMPLOYEE_API,
    getPhotoUrl
} from "../api";

const DeleteData = () => {

    const [employees, setEmployees] = useState([]);

    const [message, setMessage] = useState("");

    const [loadingId, setLoadingId] = useState(null);

    const [loading, setLoading] = useState(true);


    // GET - Fetch Employees

    const getEmployees = async () => {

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


    useEffect(() => {

        getEmployees();

    }, []);


    // DELETE - Remove Employee

    const deleteEmployee = async (id) => {

        const confirmDelete = window.confirm(

            "Are you sure you want to delete this employee?"

        );

        if (!confirmDelete) {
            return;
        }

        setLoadingId(id);
        setMessage("");

        try {

            const response = await axios.delete(

                `${EMPLOYEE_API}/${id}`

            );

            console.log(response.data);

            setMessage("Employee Deleted Successfully!");


            // Remove deleted employee from state

            setEmployees((previousEmployees) =>

                previousEmployees.filter(

                    (employee) => employee.id !== id

                )

            );

        } catch (error) {

            console.log(error);

            setMessage("Error Deleting Employee!");

        } finally {

            setLoadingId(null);

        }

    };


    return (

        <div className="container mt-5">

            <div className="card shadow border-0">

                <div className="card-header bg-danger text-white p-3">

                    <h4 className="mb-0">

                        Delete Employees

                    </h4>

                </div>


                <div className="card-body p-4">

                    {message && (

                        <div className="alert alert-info">

                            {message}

                        </div>

                    )}


                    {loading ? (

                        <p className="text-center">

                            Loading Employees...

                        </p>

                    ) : (

                        <div className="table-responsive">

                            <table className="table table-bordered table-hover align-middle">

                                <thead className="table-dark">

                                    <tr>

                                        <th>Photo</th>

                                        <th>Employee ID</th>

                                        <th>Name</th>

                                        <th>Salary</th>

                                        <th>Designation</th>

                                        <th>Action</th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {employees.map((employee) => (

                                        <tr key={employee.id}>

                                            <td>

                                                {employee.profilePhoto ? (

                                                    <img

                                                        src={getPhotoUrl(
                                                            employee.profilePhoto
                                                        )}

                                                        alt={employee.empname}

                                                        className="rounded-circle"

                                                        style={{

                                                            width: "50px",

                                                            height: "50px",

                                                            objectFit: "cover"

                                                        }}

                                                    />

                                                ) : (

                                                    <span className="text-muted">

                                                        No Photo

                                                    </span>

                                                )}

                                            </td>

                                            <td>

                                                {employee.empID}

                                            </td>

                                            <td>

                                                {employee.empname}

                                            </td>

                                            <td>

                                                ₹{employee.empSalary}

                                            </td>

                                            <td>

                                                {employee.empDesg || "N/A"}

                                            </td>

                                            <td>

                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        deleteEmployee(employee.id)

                                                    }

                                                    disabled={loadingId !== null}

                                                >

                                                    {loadingId === employee.id

                                                        ? "Deleting..."

                                                        : "Delete"

                                                    }

                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>


                            {employees.length === 0 && (

                                <p className="text-center text-muted">

                                    No Employees Found

                                </p>

                            )}

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
};

export default DeleteData;