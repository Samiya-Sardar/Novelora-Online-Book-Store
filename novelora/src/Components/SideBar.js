import { useState, useEffect } from 'react';
import '../assets/Css/Admin.css';
import { Link, useNavigate } from 'react-router-dom';

function Sidebar({ isSidebarOpen, toggleSidebar, activePage }) {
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
                    <div className="sidebar-group-label">Overview</div>
                    <ul className="sidebar-menu">
                        <li className={activePage === "admin" ? "active" : ""}>
                            <Link to="/admin" data-label="Dashboard" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-house-door"></i>
                                </span>
                                <span className="sidebar-label">Dashboard</span>
                            </Link>
                        </li>
                    </ul>

                    <div className="sidebar-group-label">Catalog &amp; Users</div>
                    <ul className="sidebar-menu">
                        <li className={activePage === "manageusers" ? "active" : ""}>
                            <Link to="/manageuser" data-label="Manage Users" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-people"></i>
                                </span>
                                <span className="sidebar-label">Manage Users</span>
                            </Link>
                        </li>

                        <li className={activePage === "book" ? "active" : ""}>
                            <Link to="/managebook" data-label="Manage Books" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-book"></i>
                                </span>
                                <span className="sidebar-label">Manage Books</span>
                            </Link>
                        </li>

                        <li className={activePage === "addbook" ? "active" : ""}>
                            <Link to="/addbook" data-label="Add Book" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-plus-circle"></i>
                                </span>
                                <span className="sidebar-label">Add Book</span>
                            </Link>
                        </li>

                        <li className={activePage === "orders" ? "active" : ""}>
                            <Link to="/manageorders" data-label="Manage Orders" onClick={handleLinkClick}>
                                <span className="sidebar-icon-pill">
                                    <i className="bi bi-box-seam"></i>
                                </span>
                                <span className="sidebar-label">Manage Orders</span>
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

export default Sidebar;
