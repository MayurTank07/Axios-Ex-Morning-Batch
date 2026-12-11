import React from "react";

import {
    NavLink,
    Outlet
} from "react-router-dom";

const Home = () => {

    const navClass = ({ isActive }) => {

        return isActive
            ? "btn btn-light"
            : "btn btn-outline-light";

    };

    return (

        <div className="bg-light min-vh-100">

            <nav className="navbar navbar-dark bg-dark py-3">

                <div className="container d-flex flex-wrap gap-3">

                    <NavLink
                        to="/"
                        className="navbar-brand fw-bold"
                    >
                        Employee Management
                    </NavLink>

                    <div className="d-flex flex-wrap gap-2">

                        <NavLink
                            to="/"
                            end
                            className={navClass}
                        >
                            Home
                        </NavLink>

                        <NavLink
                            to="/add"
                            className={navClass}
                        >
                            Add Employee
                        </NavLink>

                        <NavLink
                            to="/update"
                            className={navClass}
                        >
                            Update Employee
                        </NavLink>

                        <NavLink
                            to="/delete"
                            className={navClass}
                        >
                            Delete Employee
                        </NavLink>

                    </div>

                </div>

            </nav>

            <main className="pb-5">

                <Outlet />

            </main>

        </div>
    );
};

export default Home;