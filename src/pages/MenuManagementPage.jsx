import React,{useState} from "react";
import restaurants from "../data/restaurants";

function MenuManagementPage(){

const [menu,setMenu] = useState(restaurants[0].menu);

const editItem = (id)=>{

const newName = prompt("Enter new item name");
const newPrice = prompt("Enter new price");

const updatedMenu = menu.map(item => {

if(item.id === id){
return {
...item,
name:newName || item.name,
price:newPrice || item.price
};
}

return item;

});

setMenu(updatedMenu);

};

const deleteItem = (id)=>{
const updatedMenu = menu.filter(item => item.id !== id);
setMenu(updatedMenu);
};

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

<h2 style={{textAlign:"center",color:"white"}}>Restaurant Menu Management</h2>

{categories.map(category => (

<div key={category}>

<h2 style={categoryTitle}>{category}</h2>

<div style={gridStyle}>

{menu
.filter(item => item.category === category)
.map(item => (

<div key={item.id} style={cardStyle}>

<h3>{item.name}</h3>

<p>Price ₹{item.price}</p>

<div>

<button style={editBtn} onClick={()=>editItem(item.id)}>
Edit
</button>

<button style={deleteBtn} onClick={()=>deleteItem(item.id)}>
Delete
</button>

</div>

</div>

))}

</div>

</div>

))}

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
gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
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

const editBtn = {
background:"#ff6600",
color:"white",
border:"none",
padding:"8px 15px",
marginRight:"10px",
cursor:"pointer"
}

const deleteBtn = {
background:"red",
color:"white",
border:"none",
padding:"8px 15px",
cursor:"pointer"
}

export default MenuManagementPage;