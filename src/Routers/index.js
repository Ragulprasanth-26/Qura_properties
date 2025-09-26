import React from 'react'
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Cookies from 'js-cookie';
import PublicRouters from '../Routers/PublicRouter'
import PrivateRouters from '../Routers/PrivateRouter'
import Login from '../Components/Auth/Login'
import Home from '../Pages/Home'
import Signup from '../Components/Auth/Signup';
import AddProperties from '../Components/properties/AddProperties'
import SearchProperties from '../Components/properties/SearchProperties'
import ViewProperty from '../Components/properties/ViewProperty'
import UpdateProperties from '../Components/properties/UpdateProperties'
import Subscribe from '../Components/Subscription/Subscribe'
import Profile from '../Components/User/Profile'
import UserList from '../Components/User/UserList';
import ViewUser from '../Components/User/ViewUser'
import Dashboard from '../Components/Admin/Dashboard'
import MyProperties from '../Components/User/Myproperties'
import EnquiriesDashboard from '../Components/Admin/Enquiries';
import TopViewedProperties from '../Components/Admin/PropertiesViews';
import About from '../Pages/About';
import Contact from '../Pages/Contact'
const index = () => {
    const userAuth = Cookies.get('person')
    console.log(userAuth , '+++++++++')
    return (
        <React.Fragment>    
            <Router>
                <Routes>
                    <Route element={<PublicRouters />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/properties" element={<SearchProperties />} />
                    </Route>
                    <Route element={<PrivateRouters />}>{
                        userAuth === "admin" ? 
                        <>
                              
                              <Route path="/addproduct" element={<AddProperties />} />
                              <Route path="/properties" element={<SearchProperties />} />
                              <Route path="/property/:property_id" element={<ViewProperty />} />
                              <Route path="/property/update/:property_id" element={<UpdateProperties />} />
                              <Route path="/profile" element={<Profile />} />
                              <Route path="/users" element={<UserList />} />
                              <Route path="/users/:id" element={<ViewUser />} />
                              <Route path="/dashboard" element={<Dashboard />} />
                              <Route path="/myproperties" element={<MyProperties />} />
                              <Route path="/enquiries" element={<EnquiriesDashboard />} />
                               <Route path="/properties-views" element={<TopViewedProperties />} />
                              
                        </>
                        :
                        <>
                              <Route path="/" element={<Home />} />
                              <Route path="/addproduct" element={<AddProperties />} />
                              <Route path="/properties" element={<SearchProperties />} />
                              <Route path="/property/:property_id" element={<ViewProperty />} />
                              <Route path="/property/update/:property_id" element={<UpdateProperties />} />
                              <Route path="/subscribe" element={<Subscribe />} />
                              <Route path="/profile" element={<Profile />} />
                               <Route path="/myproperties" element={<MyProperties />} />
                              
                        </>

                    }
                        
                    </Route> 
                </Routes>
            </Router>
        </React.Fragment>
    )
}

export default index