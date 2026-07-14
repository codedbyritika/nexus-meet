import React from "react";

import "../App.css";
import { Link, useNavigate } from "react-router-dom";




export default function Landing(){
    const router =useNavigate();
    return(
         

        <div className="landingPageContainer">
            <nav>
                <div className="navHeader">
                    <h2>
    <span style={{color: "#3b36a0" }}>NeXus</span> Meet
</h2>


                </div>
                <div className="navlist">
                    <p 
                    onClick={()=>{
                       router("/randomfd2i23345fn45fs") 
                    }}>
                        Join as Guest</p>
                    <p onClick={()=>{
                       router("/auth") 
                    }}>Register</p>
                   <div role="button" className="loginBtn" onClick={()=>{
                       router("/auth") 
                    }}>
    <Link to="/auth">Login</Link>
</div>


                </div>
            </nav>

            <div className="landingMainContainer">
    <div>
        <h1>
            <span>Connect</span> with your loved ones
        </h1>

        <p style={{color: "#1f1420"}}>Stay close no matter where you are with NeXus Meet</p>

         <Link to={"/auth"} className="getStartedBtn">
            Get Started
        </Link>
    </div>
</div>


        </div>
    )
}