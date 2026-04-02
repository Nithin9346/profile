import React from "react";
import { useState } from "react";
function Profile(){
    let [user,setuser]= useState (true);
    return(
        <>
        { user?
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
            <button onClick={()=>setuser(false)}> login</button>
            </p>
          </div>
          
         :
           <div>
          <label>
            <b>Login Page</b></label>
          <ol>
            <input type="email" placeholder="email"></input><br></br>
            <input type="password" placeholder="password"></input>
          </ol>
          <button onClick={()=>setuser(true)}>logout</button>
          <p>New user
          <button onClick={()=>setuser(true)}>Signup</button></p>
           </div>
         }
       
        </>
    )
}
export default Profile