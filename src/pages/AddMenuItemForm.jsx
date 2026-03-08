import React from "react";

function AddMenuItemForm(){

return(

<div style={mainStyle}>

<div style={formContainer}>

<h2>Add Menu Item</h2>

<input style={inputStyle} placeholder="Item Name"/>

<input style={inputStyle} placeholder="Price"/>

<textarea style={inputStyle} placeholder="Description"/>

<button style={btnStyle}>Add Item</button>

</div>

</div>

)

}

const mainStyle = {
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
backgroundImage:
"linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1555992336-03a23c6b3b7b')",
backgroundSize:"cover",
backgroundPosition:"center"
}

const formContainer = {
background:"rgba(255,255,255,0.95)",
padding:"30px",
borderRadius:"10px",
width:"320px",
textAlign:"center",
boxShadow:"0 4px 10px rgba(0,0,0,0.3)"
}

const inputStyle = {
width:"100%",
padding:"10px",
margin:"10px 0",
borderRadius:"5px",
border:"1px solid #ccc"
}

const btnStyle = {
background:"#ff6600",
color:"white",
border:"none",
padding:"10px 15px",
cursor:"pointer",
borderRadius:"5px",
marginTop:"10px"
}

export default AddMenuItemForm;