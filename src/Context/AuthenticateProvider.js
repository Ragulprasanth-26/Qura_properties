import React, { createContext, useContext, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

const AuthContext = createContext();

const AuthenticateProvider = ({ children }) => {

    const [userDetails, setUserDetails] = useState({})
    const token = Cookies.get('token')
    const [isAuthenticated, setIsAuthenticated] = useState(!!token);

    const dispatch = useDispatch();

    const logIn = (token, person) => {
        if (token) {
            Cookies.set("token", token);
            Cookies.set("person", person);
            setTimeout(() => {
                setIsAuthenticated(true);
            }, 500)
        }
    };
    const logOut = async () => {
        toast.success('Logout Successfully')
        setTimeout(() => {
            window.location.href = '/login'
            Object.keys(Cookies.get()).forEach((cookieName) => {
                Cookies.remove(cookieName);
            });
            setIsAuthenticated(false);
        }, 1500);
    }
    useEffect(() => {
        if (token) {
            setTimeout(() => {
                setIsAuthenticated(true);
            }, 1000)
        }
    }, [token]);
    return (

        <React.Fragment>
            <AuthContext.Provider value={{ logIn, logOut, isAuthenticated, userDetails, setIsAuthenticated }}>
                {children}
            </AuthContext.Provider>
        </React.Fragment>
    )
}

export default AuthenticateProvider;

export const useAuth = () => {
    return useContext(AuthContext);
};