import React from "react";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";

const App = () => {
    return (
        <div className="container">
            <Menu />
            <hr />
            <Orders />
        </div>
    );
};

export default App;
