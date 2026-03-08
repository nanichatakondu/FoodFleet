import React from "react";

function TrackOrderPage(){

const order = JSON.parse(localStorage.getItem("order"));

return(

<div style={{textAlign:"center", marginTop:"40px"}}>

<h2>Order Tracking</h2>

{order ? (
<>
<h3>Total ₹{order.total}</h3>
<h3>Status: {order.status}</h3>
</>
) : (
<h3>No order found</h3>
)}

</div>

)

}

export default TrackOrderPage;