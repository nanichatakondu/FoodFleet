import React from "react";
import {BrowserRouter, Routes, Route, useLocation} from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import RestaurantListPage from "./pages/RestaurantListPage";
import PlaceOrderPage from "./pages/PlaceOrderPage";
import TrackOrderPage from "./pages/TrackOrderPage";
import RateOrderPage from "./pages/RateOrderPage";

import AddMenuItemForm from "./pages/AddMenuItemForm";
import MenuManagementPage from "./pages/MenuManagementPage";
import RestaurantOrdersPage from "./pages/RestaurantOrdersPage";
import DriverDeliveriesPage from "./pages/DriverDeliveriesPage";

import Navbar from "./components/Navbar";

function Layout(){

const location = useLocation();

const hideNavbar = location.pathname === "/" || location.pathname === "/register";

return(

<>

{!hideNavbar && <Navbar/>}

<Routes>

<Route path="/" element={<LoginPage/>}/>
<Route path="/register" element={<RegisterPage/>}/>

{/* CUSTOMER ROUTES */}

<Route path="/restaurants" element={<RestaurantListPage/>}/>
<Route path="/browse-menu" element={<RestaurantListPage/>}/>
<Route path="/order/:id" element={<PlaceOrderPage/>}/>
<Route path="/track" element={<TrackOrderPage/>}/>
<Route path="/order-history" element={<TrackOrderPage/>}/>
<Route path="/rate" element={<RateOrderPage/>}/>
<Route path="/offers" element={<RestaurantListPage/>}/>
<Route path="/profile" element={<LoginPage/>}/>

{/* RESTAURANT ROUTES */}

<Route path="/restaurant/add-menu" element={<AddMenuItemForm/>}/>
<Route path="/restaurant/menu" element={<MenuManagementPage/>}/>
<Route path="/restaurant/orders" element={<RestaurantOrdersPage/>}/>

{/* DRIVER ROUTES */}

<Route path="/driver/deliveries" element={<DriverDeliveriesPage/>}/>

</Routes>

</>

)

}

function App(){

return(

<BrowserRouter>

<Layout/>

</BrowserRouter>

)

}

export default App;