import React,{useState} from "react";
import {useNavigate} from "react-router-dom";

function LoginPage(){

const navigate = useNavigate();

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("");

const handleLogin = () => {

if(username === "" || password === "" || role === ""){
alert("Please fill all fields");
return;
}

const savedUser = JSON.parse(localStorage.getItem("user"));

if(!savedUser){
alert("Please register first");
return;
}

if(
username === savedUser.username &&
password === savedUser.password &&
role === savedUser.role
){

localStorage.setItem("role", role);

if(role === "Customer"){
navigate("/restaurants");
}

else if(role === "Restaurant"){
navigate("/restaurant/menu");
}

else if(role === "Driver"){
navigate("/driver/deliveries");
}

}else{

alert("Invalid login details");

}

}

return(

<div style={mainStyle}>

<div className="container">

<h2>Login</h2>

<input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<select value={role} onChange={(e)=>setRole(e.target.value)}>

<option value="">Select Role</option>
<option>Customer</option>
<option>Restaurant</option>
<option>Driver</option>

</select>

<button onClick={handleLogin}>Login</button>

<p style={{marginTop:"15px"}}>
Don't have an account?
</p>

<button onClick={()=>navigate("/register")}>
Register
</button>

</div>

</div>

)

}

const mainStyle = {
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
backgroundImage:"url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
backgroundSize:"cover",
backgroundPosition:"center"
}

export default LoginPage;