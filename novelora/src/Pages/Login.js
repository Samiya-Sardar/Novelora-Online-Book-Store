import '../assets/Css/Login.css';
import { API_BASE_URL } from "../config/api";
import { Link } from 'react-router-dom';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";

function Login(){
    const [user,setUser]=useState({
        username:"",
        password:""
    });
    const [showPassword, setShowPassword] = useState(false);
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
    const loginUser=async(e)=>{
        e.preventDefault();
        try{
            const response=await axios.post(`${API_BASE_URL}/login`,user);
            if(response.data.message==="SUCCESS"){
                toast.success(
                    `Welcome ${response.data.name || response.data.username} to Novelora!`,
                    { autoClose: 4000 }
                );
                localStorage.setItem("user",JSON.stringify(response.data));
                setTimeout(()=>{
                    if(response.data.role==="Admin"){
                        navigate("/admin");
                    }
                    else{
                        navigate("/user")
                    }
                },800);
            }
            else{
                toast.error(response.data.message);
            }
        }
        catch(error){
            toast.error("Login Failed");
            console.log(error);
        }
    }
    return(
           <div className="container">

        <div className="row justify-content-center align-items-center min-vh-100">

            <div className="col-lg-10">

                <div className="login-card">
                    <div className="login-left">

                        <div>

                            <i className="bi bi-book-half logo-icon"></i>

                            <h1>NOVELORA</h1>

                            <p>Beyond Pages, Beyond Time</p>

                        </div>

                    </div>

                

                    <div className="login-right">

                        <h2>Welcome</h2>

                        <p className="login-subtitle">
                            Login to continue reading
                        </p>

                        <form onSubmit={loginUser}>

                            <div className="mb-4">

                                <label className="form-label">

                                    Username

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Username"
                                    required
                                    value={user.username}
                                    onChange={(e)=> setUser({...user,username:e.target.value})} />

                            </div>

                            <div className="mb-4">

                                <label className="form-label">

                                    Password

                                </label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control"
                                        placeholder="Enter Password"
                                        required 
                                        value={user.password}
                                        onChange={(e)=> setUser({...user,password:e.target.value})}/>
                                    <button
                                        type="button"
                                        className="password-toggle-btn"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                                    </button>
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn login-btn w-100">

                                Login

                            </button>

                        </form>

                        <div className="divider">

                            <span>OR</span>

                        </div>

                        <p className="signup-text">

                            Don't have an account?

                        </p>

                        <Link to="/"
                            className="btn signup-btn">

                            Sign Up

                            <i className="bi bi-arrow-right"></i>

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    </div>
    );
}

export default Login;