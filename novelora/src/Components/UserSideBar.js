import '../assets/Css/Admin.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function UserSidebar({ isSidebarOpen, toggleSidebar, activePage }) {
    const navigate=useNavigate();
    const logout=()=>{
        localStorage.clear();
        navigate("/login");
    }

    return (

        <aside className={isSidebarOpen ? "sidebar" : "sidebar collapsed"}>

            <div className="logo-section">

                <button
                    className="toggle-btn"
                    onClick={toggleSidebar}
                >
                    <i className="bi bi-list"></i>
                </button>

                <h3 className="logo">NOVELORA</h3>

            </div>

            <ul className="sidebar-menu">

                <li className={activePage === "home" ? "active" : ""}>
                    <Link to="/user">
                        <i className="bi bi-house-door"></i>
                        <span>Home</span>
                    </Link>
                </li>

                <li className={activePage === "books" ? "active" : ""}>
                    <Link to="/bookcatalog">
                        <i className="bi bi-book"></i>
                        <span>Books</span>
                    </Link>
                </li>

                {/* <li className={activePage === "categories" ? "active" : ""}>
                    <Link to="/categories">
                        <i className="bi bi-grid"></i>
                        <span>Categories</span>
                    </Link>
                </li> */}

                <li className={activePage === "wishlist" ? "active" : ""}>
                    <Link to="/wishlist">
                        <i className="bi bi-heart"></i>
                        <span>Wishlist</span>
                    </Link>
                </li>

                <li className={activePage === "cart" ? "active" : ""}>
                    <Link to="/cart">
                        <i className="bi bi-cart3"></i>
                        <span>Cart</span>
                    </Link>
                </li>

                <li className={activePage === "orders" ? "active" : ""}>
                    <Link to="/myorders">
                        <i className="bi bi-bag"></i>
                        <span>My Orders</span>
                    </Link>
                </li>

                <li className={activePage === "profile" ? "active" : ""}>
                    <Link to="/profile">
                        <i className="bi bi-person-circle"></i>
                        <span>My Profile</span>
                    </Link>
                </li>

                {/* <li className={activePage === "reviews" ? "active" : ""}>
                    <Link to="/myreviews">
                        <i className="bi bi-star"></i>
                        <span>My Reviews</span>
                    </Link>
                </li> */}

                {/* <li className={activePage === "settings" ? "active" : ""}>
                    <Link to="/usersettings">
                        <i className="bi bi-gear"></i>
                        <span>Settings</span>
                    </Link>
                </li> */}

            </ul>

            <div className="sidebar-bottom">

                <button className="logout-btn" onClick={logout}>
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>
                

            </div>

        </aside>

    );

}

export default UserSidebar;