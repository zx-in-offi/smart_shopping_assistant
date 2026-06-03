import React from "react";

function DashboardPage(){

const user =
JSON.parse(
localStorage.getItem("user")
);

return(

<div>

    <h2>
    Welcome {user?.name}
    </h2>

    <img
    src={user?.picture}
    alt=""
    />

</div>

);

}

export default DashboardPage;