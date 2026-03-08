import React,{useState} from "react";

function DriverDeliveriesPage(){

const [status,setStatus] = useState("ASSIGNED");

const updateStatus = (newStatus)=>{
setStatus(newStatus);
}

return(

<div style={{padding:"20px"}}>

<h2 style={{textAlign:"center"}}>Driver Dashboard</h2>

<div style={gridStyle}>

<div style={cardStyle}>

<h3>Order #101</h3>

<p>Restaurant: FoodFleet Restaurant</p>

<p>Customer: Subbarayudu</p>

<p>Address: Warangal</p>

<h4>Status: {status}</h4>

<div>

<button style={btnStyle} onClick={()=>updateStatus("PICKED UP")}>
Pick Up
</button>

<button style={btnStyle} onClick={()=>updateStatus("DELIVERED")}>
Delivered
</button>

</div>

</div>

</div>

</div>

)

}

const gridStyle = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",
gap:"20px",
marginTop:"30px"
}

const cardStyle = {
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 2px 8px rgba(0,0,0,0.2)",
textAlign:"center"
}

const btnStyle = {
background:"#ff6600",
color:"white",
border:"none",
padding:"8px 15px",
margin:"5px",
cursor:"pointer"
}

export default DriverDeliveriesPage;