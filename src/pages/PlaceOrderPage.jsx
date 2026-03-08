import React,{useState} from "react";
import {useParams,useNavigate} from "react-router-dom";
import restaurants from "../data/restaurants";

function PlaceOrderPage(){

const {id} = useParams();
const navigate = useNavigate();

const restaurant = restaurants.find(r => r.id === Number(id));

const [total,setTotal] = useState(0);

const addItem = (price)=>{
setTotal(total + price);
}

const placeOrder = ()=>{

const order = {
total: total,
status: "PLACED"
};

localStorage.setItem("order", JSON.stringify(order));

navigate("/track");

}

const categories = [
"Veg Starters",
"NonVeg Starters",
"Veg Main",
"NonVeg Main",
"Cool Drinks",
"Desserts",
"Family Packages"
];

return(

<div style={mainStyle}>

<h2 style={{textAlign:"center",color:"white"}}>{restaurant.name} Menu</h2>

{categories.map(category => (

<div key={category}>

<h2 style={categoryTitle}>{category}</h2>

<div style={gridStyle}>

{restaurant.menu
.filter(item => item.category === category)
.map(item => (

<div key={item.id} style={cardStyle}>

<h3>{item.name}</h3>

<p>Price ₹{item.price}</p>

<button style={btnStyle} onClick={()=>addItem(item.price)}>
Add to Cart
</button>

</div>

))}

</div>

</div>

))}

<h3 style={{textAlign:"center",marginTop:"30px",color:"white"}}>
Total ₹{total}
</h3>

<div style={{textAlign:"center"}}>

<button style={orderBtn} onClick={placeOrder}>
Place Order
</button>

</div>

</div>

)

}

const mainStyle = {
minHeight:"100vh",
padding:"20px",
backgroundImage:
"linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1555992336-03a23c6b3b7b')",
backgroundSize:"cover",
backgroundPosition:"center"
}

const categoryTitle = {
marginTop:"40px",
color:"#ffcc00"
}

const gridStyle = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
gap:"20px",
marginTop:"20px"
}

const cardStyle = {
background:"rgba(255,255,255,0.95)",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 2px 8px rgba(0,0,0,0.3)",
textAlign:"center"
}

const btnStyle = {
background:"#ff6600",
color:"white",
border:"none",
padding:"8px 15px",
cursor:"pointer"
}

const orderBtn = {
background:"green",
color:"white",
border:"none",
padding:"10px 20px",
marginTop:"20px",
cursor:"pointer"
}

export default PlaceOrderPage;