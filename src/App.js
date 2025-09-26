import React, { useEffect, useState } from "react";
import Routers from "./Routers";
import AuthenticateProvider from "./Context/AuthenticateProvider";
import { ToastContainer } from "react-toastify";
import SkeletonLoader from "./Helpers/Loader";

function App() {
  const [loading, setLoading] = useState();

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  
  if (loading) {
    return <SkeletonLoader />;
  }

  return (
    <React.Fragment>
      <AuthenticateProvider>
        <Routers />
      </AuthenticateProvider>
      <ToastContainer theme="light" toastStyle={{ textTransform: 'capitalize' }} autoClose={2000} position="top-right" />
    </React.Fragment>
  );
}

export default App;