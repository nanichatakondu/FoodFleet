
import React,{useState} from "react";

function RateOrderPage(){

const [rating,setRating]=useState("");

return(

<div className="container">

<h2>Rate Order</h2>

<input
value={rating}
onChange={(e)=>setRating(e.target.value)}
placeholder="Rating 1-5"
/>

<textarea placeholder="Review"/>

<button>Submit</button>

</div>

)

}

export default RateOrderPage;
