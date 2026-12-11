import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Home from "./Components/Home";
import GetData from "./Components/GetData";
import PostData from "./Components/PostData";
import UpdateData from "./Components/UpdateData";
import DeleteData from "./Components/DeleteData";

const App = () => {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Home />}>

                    <Route
                        index
                        element={<GetData />}
                    />

                    <Route
                        path="add"
                        element={<PostData />}
                    />

                    <Route
                        path="update"
                        element={<UpdateData />}
                    />

                    <Route
                        path="delete"
                        element={<DeleteData />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>

    );
};

export default App;