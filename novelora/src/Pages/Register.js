import '../assets/Css/Register.css';
import { API_BASE_URL } from "../config/api";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';


function Register() {
    const navigate=useNavigate();

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (loggedInUser && loggedInUser.userId) {
            if (loggedInUser.role === "Admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/user", { replace: true });
            }
        }
    }, [navigate]);

    const [user,setUser]=useState({
        username:"",
        fullname:"",
        emailId:"",
        password:""
    });
    const registerUser = async (e) =>{
        e.preventDefault();
        try{
            const response=await axios.post(`${API_BASE_URL}/register`,user);
            alert(response.data);
            if (response.data==="Registration Successfull!!"){
            navigate("/login");
            }
            
        }
        catch(error){
            alert("Registration Failed!");
            console.log(error);
        }
    }
    return (
          <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="register-container row g-0">
            <div className="col-lg-5 left-panel d-none d-lg-flex">
                <div className="left-content">

                    <i className="bi bi-book-half logo-icon"></i>

                    <h1>NOVELORA</h1>

                    <p>Beyond Pages, Beyond Time</p>

                </div>

            </div>

            <div className="col-lg-7">

                <div className="register-box">

                    <div className="text-center mb-4">

                        <i className="bi bi-book-half book-icon"></i>

                        <h2>Create Your Account</h2>

                        <p>Join Novelora and start your reading journey</p>

                    </div>

                    <form onSubmit={registerUser}>


                        <div className="mb-3">

                            <label className="form-label">Full Name</label>

                            <div className="input-group">

                                <span className="input-group-text">
                                    <i className="bi bi-person"></i>
                                </span>

                                <input type="text"
                                    className="form-control"
                                    placeholder="Enter your full name"
                                    required
                                    value={user.fullname}
                                    onChange={(e) =>
                                        setUser({...user,fullname:e.target.value})
                                    } />

                            </div>

                        </div>
                        <div className="mb-3">

                            <label className="form-label">Username</label>

                            <div className="input-group">

                                <span className="input-group-text">
                                    <i className="bi bi-person-circle"></i>
                                </span>

                                <input type="text"
                                    className="form-control"
                                    placeholder="Choose a username"
                                    required
                                    value={user.username}
                                    onChange={(e) => setUser({...user,username:e.target.value})} />

                            </div>

                        </div>
                        <div className="mb-3">

                            <label className="form-label">Email ID</label>

                            <div className="input-group">

                                <span className="input-group-text">
                                    <i className="bi bi-envelope"></i>
                                </span>

                                <input type="email"
                                    className="form-control"
                                    placeholder="Enter your email address"
                                    required 
                                    value={user.emailId}
                                    onChange={(e) => setUser({...user,emailId:e.target.value})}/>

                            </div>

                        </div>

                        <div className="mb-4">

                            <label className="form-label">Password</label>

                            <div className="input-group">

                                <span className="input-group-text">
                                    <i className="bi bi-lock"></i>
                                </span>

                                <input type="password"
                                    className="form-control"
                                    placeholder="Create a password"
                                    required 
                                    value={user.password}
                                    onChange={(e)=> setUser({...user,password:e.target.value})}/>

                                <span className="input-group-text">
                                    <i className="bi bi-eye"></i>
                                </span>

                            </div>

                        </div>

               

                        <button type="submit" className="btn register-btn">
                            Register
                        </button>

                    </form>

                    <div className="bottom-text">

                        Already have an account?

                        <Link to="/login">Login</Link>

                    </div>

                </div>

            </div>

        </div>

    </div>
    );
}
export default Register;