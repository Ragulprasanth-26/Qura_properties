import React from "react";
import { Outlet } from "react-router-dom";
import Outer from "../Partials/OuterLayout";

const PublicRouters = ({ children }) => {
  return (
    <React.Fragment>
      <Outer>
        {children}
        <Outlet />
      </Outer>
    </React.Fragment>
  );
};

export default PublicRouters;
