import axios from 'axios'
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';

// ✅ Axios instance
const api = axios.create({
    baseURL: "http://localhost/qura_properties",
});

// ✅ Request Interceptor for token
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get("token"); 
        if (token) {
            config.headers["Authorization"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ Response Interceptor for 401
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // 🔹 Clear cookies
            Cookies.remove("token");
            
            // 🔹 Show message
            toast.error("Session expired, please login again.");

            // 🔹 Redirect to login page
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const req = async (method, url, data = {}, config = {}) => {
    try {
        const response = await api({ method, url, data, ...config });
        console.log(response)
        if (response?.data?.success) {
            toast.success(response?.data?.msg);
            return response;
        } else {
            
            toast.error(response?.data?.msg);
            return null;
        }
    } catch (error) {
        if (error?.response) {
            toast.error(error?.response?.msg || error?.response.data?.errors[0] || "Request failed");
        } else if (error.request) {
            
            toast.error("No response from server");
             console.error("API Error:", error);
        } else {
            toast.error(error.msg);
        }
        console.error("API Error:", error);
        return null;
    }
};

export default api;
