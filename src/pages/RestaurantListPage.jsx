import React from "react";
import restaurants from "../data/restaurants";
import {useNavigate} from "react-router-dom";

function RestaurantListPage(){

const navigate = useNavigate();

return(

<div style={mainStyle}>

<h2 style={{textAlign:"center",color:"white"}}>Restaurants</h2>

<div style={gridStyle}>

{restaurants.map(r => (

<div key={r.id} style={cardStyle}>

<h3>{r.name}</h3>

<button style={btnStyle} onClick={()=>navigate("/order/"+r.id)}>
View Menu
</button>

</div>

))}

</div>

</div>

)

}

const mainStyle = {
minHeight:"100vh",
padding:"30px",
backgroundImage:
"linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
backgroundSize:"cover",
backgroundPosition:"center"
}

const gridStyle = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
gap:"20px",
marginTop:"40px"
}

const cardStyle = {
background:"white",
padding:"20px",
borderRadius:"10px",
textAlign:"center",
boxShadow:"0 2px 8px rgba(0,0,0,0.3)"
}

const btnStyle = {
background:"#ff6600",
color:"white",
border:"none",
padding:"8px 15px",
cursor:"pointer"
}

export default RestaurantListPage;