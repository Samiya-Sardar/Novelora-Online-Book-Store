import { useNavigate } from "react-router-dom";

function SearchBar ({search,setSearch}){
    const navigate = useNavigate();
    const logout =()=>{
        localStorage.clear();
        navigate("/login");
    };
    return(
                <nav className="navbar navbar-expand-lg px-4 py-3">

            <div className="container-fluid">
                <div className="search-box">

                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search books, customers, orders..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}/>

                </div>

                <div className="ms-auto d-flex align-items-center gap-4">

                    <div className="notification">

                        <i className="bi bi-bell"></i>

                        <span className="badge rounded-pill bg-danger">
                            3
                        </span>

                    </div>
                    <button className="logout border-0 bg-transparent" onClick={logout}>
                    

                        <i className="bi bi-box-arrow-right"></i>

                        Logout

                    
                    </button>

                </div>

            </div>

        </nav>
    )
}
export default SearchBar;