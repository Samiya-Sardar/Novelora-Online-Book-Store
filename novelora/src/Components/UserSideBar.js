import '../assets/Css/Admin.css';
import { Link, useNavigate } from 'react-router-dom';

function UserSidebar({ isSidebarOpen, toggleSidebar, activePage }) {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <aside className={isSidebarOpen ? "sidebar" : "sidebar collapsed"}>
            <div className="logo-section">
                <h3 className="logo">NOVELORA</h3>
                <button
                    type="button"
                    className="toggle-btn"
                    onClick={toggleSidebar}
                    aria-label="Toggle sidebar"
                    title={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                >
                    <i className={isSidebarOpen ? "bi bi-chevron-left" : "bi bi-list"}></i>
                </button>
            </div>

            <div className="sidebar-nav-scroll">
                <div className="sidebar-group-label">Discover</div>
                <ul className="sidebar-menu">
                    <li className={activePage === "home" ? "active" : ""}>
                        <Link to="/user" data-label="Home">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-house-door"></i>
                            </span>
                            <span className="sidebar-label">Home</span>
                        </Link>
                    </li>

                    <li className={activePage === "books" ? "active" : ""}>
                        <Link to="/bookcatalog" data-label="Books">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-book"></i>
                            </span>
                            <span className="sidebar-label">Books</span>
                        </Link>
                    </li>

                    <li className={activePage === "wishlist" ? "active" : ""}>
                        <Link to="/wishlist" data-label="Wishlist">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-heart"></i>
                            </span>
                            <span className="sidebar-label">Wishlist</span>
                        </Link>
                    </li>
                </ul>

                <div className="sidebar-group-label">My Space</div>
                <ul className="sidebar-menu">
                    <li className={activePage === "cart" ? "active" : ""}>
                        <Link to="/cart" data-label="Cart">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-cart3"></i>
                            </span>
                            <span className="sidebar-label">Cart</span>
                        </Link>
                    </li>

                    <li className={activePage === "orders" ? "active" : ""}>
                        <Link to="/myorders" data-label="My Orders">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-bag"></i>
                            </span>
                            <span className="sidebar-label">My Orders</span>
                        </Link>
                    </li>

                    <li className={activePage === "profile" ? "active" : ""}>
                        <Link to="/profile" data-label="My Profile">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-person-circle"></i>
                            </span>
                            <span className="sidebar-label">My Profile</span>
                        </Link>
                    </li>
                </ul>
            </div>

            <div className="sidebar-bottom">
                <button type="button" className="logout-btn" onClick={logout} title="Logout">
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}

export default UserSidebar;
