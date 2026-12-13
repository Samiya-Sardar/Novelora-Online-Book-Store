import { useState, useEffect } from 'react';
import '../assets/Css/Admin.css';
import { Link, useNavigate } from 'react-router-dom';

function UserSidebar({ isSidebarOpen, toggleSidebar, activePage }) {
    const navigate = useNavigate();
    const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 991);
    const [isMobileExpanded, setIsMobileExpanded] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 991;
            setIsMobile(mobile);
            if (!mobile) {
                setIsMobileExpanded(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const isExpanded = isMobile ? isMobileExpanded : isSidebarOpen;

    const handleToggle = () => {
        if (isMobile) {
            setIsMobileExpanded((prev) => !prev);
        } else if (typeof toggleSidebar === "function") {
            toggleSidebar();
        }
    };

    const handleLinkClick = () => {
        if (isMobile && isMobileExpanded) {
            setIsMobileExpanded(false);
        }
    };

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <>
            {isMobile && isMobileExpanded && (
                <div
                    className="sidebar-backdrop"
                    onClick={() => setIsMobileExpanded(false)}
                    aria-hidden="true"
                />
            )}
            <aside className={isExpanded ? "sidebar mobile-open" : "sidebar collapsed"}>
                <div className="logo-section">
                    <h3 className="logo">NOVELORA</h3>
                    <button
                        type="button"
                        className="toggle-btn"
                        onClick={handleToggle}
                        aria-label="Toggle sidebar"
                        title={isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
                    >
                        <i
                            className={
                                isExpanded
                                    ? "bi bi-chevron-left"
                                    : "bi bi-three-dots-vertical"
                            }
                        ></i>
                    </button>
                </div>

                <div className="sidebar-nav-scroll">
                    <div className="sidebar-group-label">Discover</div>
                    <ul className="sidebar-menu">
                        <li className={activePage === "home" ? "active" : ""}>
                            <Link to="/user" data-label="Home" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-house-door"></i>
                                </span>
                                <span className="sidebar-label">Home</span>
                            </Link>
                        </li>

                        <li className={activePage === "books" ? "active" : ""}>
                            <Link to="/bookcatalog" data-label="Books" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-book"></i>
                                </span>
                                <span className="sidebar-label">Books</span>
                            </Link>
                        </li>

                        <li className={activePage === "wishlist" ? "active" : ""}>
                            <Link to="/wishlist" data-label="Wishlist" onClick={handleLinkClick}>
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
                            <Link to="/cart" data-label="Cart" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-cart3"></i>
                                </span>
                                <span className="sidebar-label">Cart</span>
                            </Link>
                        </li>

                        <li className={activePage === "orders" ? "active" : ""}>
                            <Link to="/myorders" data-label="My Orders" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-bag"></i>
                                </span>
                                <span className="sidebar-label">My Orders</span>
                            </Link>
                        </li>

                        <li className={activePage === "profile" ? "active" : ""}>
                            <Link to="/profile" data-label="My Profile" onClick={handleLinkClick}>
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
        </>
    );
}

export default UserSidebar;
