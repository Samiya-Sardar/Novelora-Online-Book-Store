import '../assets/Css/Admin.css';
import { Link, useNavigate } from 'react-router-dom';

function Sidebar({ isSidebarOpen, toggleSidebar, activePage }) {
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
                <div className="sidebar-group-label">Overview</div>
                <ul className="sidebar-menu">
                    <li className={activePage === "admin" ? "active" : ""}>
                        <Link to="/admin" data-label="Dashboard">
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
                        <Link to="/manageuser" data-label="Manage Users">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-people"></i>
                            </span>
                            <span className="sidebar-label">Manage Users</span>
                        </Link>
                    </li>

                    <li className={activePage === "book" ? "active" : ""}>
                        <Link to="/managebook" data-label="Manage Books">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-book"></i>
                            </span>
                            <span className="sidebar-label">Manage Books</span>
                        </Link>
                    </li>

                    <li className={activePage === "addbook" ? "active" : ""}>
                        <Link to="/addbook" data-label="Add Book">
                            <span className="sidebar-icon-pill">
                                <i className="bi bi-plus-circle"></i>
                            </span>
                            <span className="sidebar-label">Add Book</span>
                        </Link>
                    </li>

                    <li className={activePage === "orders" ? "active" : ""}>
                        <Link to="/manageorders" data-label="Manage Orders">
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
    );
}

export default Sidebar;
