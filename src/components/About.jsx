import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../components/styles.css";

function About() {
    const location = useLocation();
    const [message, setMessage] = useState("");  

    return (
        <>
            <div className="head">
                <Link to="/" state={{ course: message }}>Main</Link>  {}
                <Link to="/home" state={{ course: message }}>Home</Link>
                <Link to="/about" state={{ course: message }}>About</Link>
                <Link to="/contact" state={{ course: message }}>Contact</Link>
                <br />
                <h1>This is the about page u know!!!!</h1>
                <input 
                    type="text"
                    placeholder="Enter Message"
                    style={{width:400, height:100, padding:10, color:"blue", backgroundColor:"#daeff5ff", fontSize:20}}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
            </div>
            <p>I'm belongs to ---{location.state?.course}</p>  {}
        </>
    );
}

export default About;
