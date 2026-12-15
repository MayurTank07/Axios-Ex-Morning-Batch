import React, { useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";

import EmployeeForm from "./EmployeeForm";

import {
    EMPLOYEE_API,
    uploadProfilePhoto
} from "../api";

const PostData = () => {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({

        empID: "",
        empname: "",
        empSalary: "",
        empDesg: ""

    });

    const [profilePhoto, setProfilePhoto] = useState(null);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);


    // Handle all text input fields

    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee((previousEmployee) => ({

            ...previousEmployee,

            [name]: value

        }));

    };


    // POST - Add Employee

    const addEmployee = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            let imagePath = "";

            // Step 1: Upload Employee Image

            if (profilePhoto) {

                imagePath = await uploadProfilePhoto(
                    profilePhoto
                );

            }


            // Step 2: Create Employee Object

            const newEmployee = {

                ...employee,

                profilePhoto: imagePath

            };


            // Step 3: Store Employee in db.json

            const response = await axios.post(

                EMPLOYEE_API,

                newEmployee

            );

            console.log(response.data);


            // Step 4: Return to the admin dashboard after creating an employee.

            navigate("/admin", {
                state: {
                    message: "Employee Added Successfully!"
                }
            });

        } catch (error) {

            console.log(error);

            setMessage(

                error.response?.data?.message ||
                "Error Adding Employee!"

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

                        <div className="card-header bg-primary text-white p-3">

                            <h4 className="mb-0">
                                Add New Employee
                            </h4>

                        </div>

                        <div className="card-body p-4">

                            {message && (

                                <div className="alert alert-danger">
                                    {message}
                                </div>

                            )}

                            <EmployeeForm

                                employee={employee}

                                handleChange={handleChange}

                                setProfilePhoto={setProfilePhoto}

                                handleSubmit={addEmployee}

                                loading={loading}

                                buttonText="Add Employee"

                                buttonClass="btn-primary"

                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default PostData;
