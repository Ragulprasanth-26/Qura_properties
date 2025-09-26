import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const Index = ({ children }) => {
    return (
        <React.Fragment>
            <Header />
            <div className="main">{children}</div>
            <Footer />
        </React.Fragment>
    );
};

export default Index;
