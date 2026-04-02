import React from "react";
import { useState } from "react";
function Profile(){
    let [user,setuser]= useState ("signup");
    return(
        <>
        { user === "signup"?
       <div>
         <label>
            <b>Signup Page</b></label>
         
          <ol>
            <input type="text" placeholder="name"></input>
            <br></br>
             <input type="email" placeholder="email"></input>
             <br></br>
              <input type="numbers" placeholder="phone no"></input>
          </ol>
          <p>Already Have An account
            <button onClick={()=>setuser("login")}> login</button>
            </p>
          </div>
          
         : user ==="login"?
           <div>
          <label>
            <b>Login Page</b></label>
          <ol>
            <input type="email" placeholder="email"></input><br></br>
            <input type="password" placeholder="password"></input>
          </ol>
          <button onClick={()=>setuser("profile")}>submit</button>
          <p>New user
          <button onClick={()=>setuser("signup")}>Signup</button></p>
           </div>
           :user==="profile"?
           <div>
            <h1>Profile page</h1>
             <p>hellow user</p>
           </div>: null
         }
       
        </>
    )
}
export default Profile