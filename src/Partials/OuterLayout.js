import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const Outer = ({ children }) => {
    return (
        <React.Fragment>
            <Header/>   
            <div className="main">{children}</div>
            <Footer />
        </React.Fragment>
    );
};

export default Outer;
