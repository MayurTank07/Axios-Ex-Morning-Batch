import React, {
    useState,
    useEffect
} from "react";

import axios from "axios";

import { useNavigate, useSearchParams } from "react-router-dom";

import EmployeeForm from "./EmployeeForm";

import {
    EMPLOYEE_API,
    uploadProfilePhoto
} from "../api";

const UpdateData = () => {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const requestedId = searchParams.get("employee");

    const [employees, setEmployees] = useState([]);

    const [selectedId, setSelectedId] = useState("");

    const [employee, setEmployee] = useState({

        empID: "",
        empname: "",
        empSalary: "",
        empDesg: "",
        profilePhoto: ""

    });

    const [profilePhoto, setProfilePhoto] = useState(null);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);


    // GET - Fetch existing employees

    useEffect(() => {
      const getEmployees = async () => {

        try {

            const response = await axios.get(
                EMPLOYEE_API
            );

            setEmployees(response.data);

            // Preselect the employee named by a dashboard edit icon.
            const requestedEmployee = response.data.find(
                (emp) => String(emp.id) === requestedId
            );

            if (requestedEmployee) {
                setSelectedId(String(requestedEmployee.id));
                setEmployee({
                    empID: requestedEmployee.empID,
                    empname: requestedEmployee.empname,
                    empSalary: requestedEmployee.empSalary,
                    empDesg: requestedEmployee.empDesg || "",
                    profilePhoto: requestedEmployee.profilePhoto || ""
                });
            }

        } catch (error) {

            console.log(error);

            setMessage("Error Fetching Employees!");

        }

      };

      getEmployees();
    }, [requestedId]);


    // Select Employee

    const selectEmployee = (id) => {

        setSelectedId(id);

        setMessage("");

        setProfilePhoto(null);

        const selectedEmployee = employees.find(

            (emp) => String(emp.id) === id

        );

        if (selectedEmployee) {

            setEmployee({

                empID: selectedEmployee.empID,

                empname: selectedEmployee.empname,

                empSalary: selectedEmployee.empSalary,

                empDesg: selectedEmployee.empDesg || "",

                profilePhoto: selectedEmployee.profilePhoto || ""

            });

        } else {

            setEmployee({

                empID: "",
                empname: "",
                empSalary: "",
                empDesg: "",
                profilePhoto: ""

            });

        }

    };


    // Handle input changes

    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee((previousEmployee) => ({

            ...previousEmployee,

            [name]: value

        }));

    };


    // PUT - Update Employee

    const updateEmployee = async (e) => {

        e.preventDefault();

        if (!selectedId) {
            return;
        }

        setLoading(true);
        setMessage("");

        try {

            // Preserve existing image path

            let imagePath = employee.profilePhoto;


            // Upload new image if selected

            if (profilePhoto) {

                imagePath = await uploadProfilePhoto(
                    profilePhoto
                );

            }


            // Updated Employee Object

            const updatedEmployee = {

                ...employee,

                id: selectedId,

                profilePhoto: imagePath

            };


            // PUT Request

            const response = await axios.put(

                `${EMPLOYEE_API}/${selectedId}`,

                updatedEmployee

            );

            console.log(response.data);


            // Return to the admin dashboard after updating an employee.
            navigate("/admin", {

                state: {

                    message: "Employee Updated Successfully!"

                }

            });

        } catch (error) {

            console.log(error);

            setMessage(

                error.response?.data?.message ||
                "Error Updating Employee!"

            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-7">

                    <div className="card shadow border-0">

                        <div className="card-header bg-warning p-3">

                            <h4 className="mb-0">

                                Update Employee

                            </h4>

                        </div>


                        <div className="card-body p-4">

                            {message && (

                                <div className="alert alert-danger">

                                    {message}

                                </div>

                            )}


                            {/* Employee Selection */}

                            <div className="mb-4">

                                <label className="form-label">

                                    Select Employee

                                </label>

                                <select

                                    className="form-select"

                                    value={selectedId}

                                    disabled={loading}

                                    onChange={(e) =>

                                        selectEmployee(e.target.value)

                                    }

                                >

                                    <option value="">

                                        Select Employee

                                    </option>

                                    {employees.map((emp) => (

                                        <option
                                            key={emp.id}
                                            value={emp.id}
                                        >

                                            {emp.empID} - {emp.empname}

                                        </option>

                                    ))}

                                </select>

                            </div>


                            {/* Display form after selecting employee */}

                            {selectedId && (

                                <EmployeeForm

                                    key={selectedId}

                                    employee={employee}

                                    handleChange={handleChange}

                                    setProfilePhoto={setProfilePhoto}

                                    currentPhoto={employee.profilePhoto}

                                    handleSubmit={updateEmployee}

                                    loading={loading}

                                    buttonText="Update Employee"

                                    buttonClass="btn-warning"

                                />

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default UpdateData;
