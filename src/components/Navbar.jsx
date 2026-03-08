import React from "react";
import {Link} from "react-router-dom";

function Navbar(){

const role = localStorage.getItem("role");

return(

<div style={navStyle}>

<h2 style={{color:"white"}}>FoodFleet</h2>

<div>

<Link to="/" style={linkStyle}>Home</Link>

{/* CUSTOMER NAVBAR */}

{role === "Customer" && (
<>

<Link to="/restaurants" style={linkStyle}>Restaurants</Link>

<Link to="/browse-menu" style={linkStyle}>Browse Menu</Link>

<Link to="/restaurants" style={linkStyle}>Place Order</Link>

<Link to="/track" style={linkStyle}>Track Order</Link>

<Link to="/order-history" style={linkStyle}>Order History</Link>

<Link to="/rate" style={linkStyle}>Rate Order</Link>

<Link to="/offers" style={linkStyle}>Offers</Link>

<Link to="/profile" style={linkStyle}>Profile</Link>

<Link to="/" style={linkStyle}>Logout</Link>

</>
)}

{/* RESTAURANT NAVBAR */}

{role === "Restaurant" && (
<>

<Link to="/restaurant/add-menu" style={linkStyle}>Add Menu Item</Link>

<Link to="/restaurant/menu" style={linkStyle}>Menu Management</Link>

<Link to="/restaurant/orders" style={linkStyle}>Restaurant Orders</Link>

<Link to="/restaurant/menu" style={linkStyle}>Dashboard</Link>

<Link to="/restaurant/orders" style={linkStyle}>Ratings</Link>

<Link to="/profile" style={linkStyle}>Profile</Link>

<Link to="/" style={linkStyle}>Logout</Link>

</>
)}

{/* DRIVER NAVBAR */}

{role === "Driver" && (
<>

<Link to="/driver/deliveries" style={linkStyle}>Assigned Deliveries</Link>

<Link to="/driver/deliveries" style={linkStyle}>Pickup Orders</Link>

<Link to="/driver/deliveries" style={linkStyle}>Update Delivery</Link>

<Link to="/driver/deliveries" style={linkStyle}>Delivery History</Link>

<Link to="/profile" style={linkStyle}>Profile</Link>

<Link to="/" style={linkStyle}>Logout</Link>

</>
)}

</div>

</div>

)

}

const navStyle = {
display:"flex",
justifyContent:"space-between",
background:"#ff6600",
padding:"10px",
flexWrap:"wrap"
}

const linkStyle = {
color:"white",
margin:"8px",
textDecoration:"none",
fontWeight:"bold"
}

export default Navbar;