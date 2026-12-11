import React from "react";

import { getPhotoUrl } from "../api";

const EmployeeForm = ({

    employee,
    handleChange,
    setProfilePhoto,
    currentPhoto,
    handleSubmit,
    loading,
    buttonText,
    buttonClass

}) => {

    return (

        <form onSubmit={handleSubmit}>

            {/* Employee ID */}

            <div className="mb-3">

                <label className="form-label">
                    Employee ID
                </label>

                <input
                    type="text"
                    name="empID"
                    className="form-control"
                    placeholder="e.g. Emp-004"
                    value={employee.empID}
                    onChange={handleChange}
                    required
                />

            </div>

            {/* Employee Name */}

            <div className="mb-3">

                <label className="form-label">
                    Employee Name
                </label>

                <input
                    type="text"
                    name="empname"
                    className="form-control"
                    placeholder="Enter Employee Name"
                    value={employee.empname}
                    onChange={handleChange}
                    required
                />

            </div>

            {/* Employee Salary */}

            <div className="mb-3">

                <label className="form-label">
                    Employee Salary
                </label>

                <input
                    type="number"
                    name="empSalary"
                    className="form-control"
                    placeholder="Enter Employee Salary"
                    min="0"
                    value={employee.empSalary}
                    onChange={handleChange}
                    required
                />

            </div>

            {/* Employee Designation */}

            <div className="mb-3">

                <label className="form-label">
                    Employee Designation
                </label>

                <select
                    name="empDesg"
                    className="form-select"
                    value={employee.empDesg}
                    onChange={handleChange}
                >

                    <option value="">
                        Select Designation
                    </option>

                    <option value="Developer">
                        Developer
                    </option>

                    <option value="Admin">
                        Admin
                    </option>

                    <option value="HR">
                        HR
                    </option>

                    <option value="Manager">
                        Manager
                    </option>

                    <option value="Intern">
                        Intern
                    </option>

                </select>

            </div>

            {/* Existing Profile Photo */}

            {currentPhoto && (

                <div className="mb-3">

                    <p className="form-label">
                        Current Profile Photo
                    </p>

                    <img
                        src={getPhotoUrl(currentPhoto)}
                        alt="Current Employee"
                        className="rounded border"
                        style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover"
                        }}
                    />

                </div>

            )}

            {/* Upload Profile Photo */}

            <div className="mb-4">

                <label className="form-label">
                    Employee Profile Photo
                </label>

                <input
                    type="file"
                    className="form-control"
                    accept="image/jpeg,image/png,image/webp"

                    onChange={(e) => {

                        setProfilePhoto(
                            e.target.files[0] || null
                        );

                    }}
                />

                <small className="text-muted">
                    JPG, PNG or WEBP. Maximum size: 5 MB.
                </small>

            </div>

            {/* Submit Button */}

            <button
                type="submit"
                className={`btn ${buttonClass} w-100`}
                disabled={loading}
            >

                {loading ? "Please wait..." : buttonText}

            </button>

        </form>

    );
};

export default EmployeeForm;