import React from "react";
import axios from "axios";

import {
GoogleLogin
}
from "@react-oauth/google";

function LoginPage(){

const handleSuccess =
async(response)=>{

try{

const res =
await axios.post(
"http://localhost:5000/api/auth/google-login",
{
 token:response.credential
}
);

localStorage.setItem(
"token",
res.data.token
);

localStorage.setItem(
"user",
JSON.stringify(
res.data.user
)
);

window.location="/dashboard";

}
catch(err){

console.log(err);

}

};

return(

<div>

<h1>
GrabOn Smart Shopping Assistant
</h1>

<GoogleLogin
onSuccess={handleSuccess}
onError={()=>
console.log("Failed")
}
/>

</div>

);

}

export default LoginPage;