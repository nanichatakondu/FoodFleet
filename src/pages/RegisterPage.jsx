import React,{useState} from "react";
import {useNavigate} from "react-router-dom";

function RegisterPage(){

const navigate = useNavigate();

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");
const [role,setRole] = useState("");

const handleRegister = ()=>{

if(username === "" || password === "" || role === ""){
alert("Please fill all fields");
return;
}

const user = {
username: username,
password: password,
role: role
};

localStorage.setItem("user", JSON.stringify(user));

alert("Registration successful");

navigate("/");

}

return(

<div className="container">

<h2>Register</h2>

<input
placeholder="Enter Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<select value={role} onChange={(e)=>setRole(e.target.value)}>

<option value="">Select Role</option>
<option>Customer</option>
<option>Restaurant</option>
<option>Driver</option>

</select>

<button onClick={handleRegister}>Register</button>

</div>

)

}

export default RegisterPage;