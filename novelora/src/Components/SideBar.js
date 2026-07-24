import '../assets/Css/Admin.css';
import { Link } from 'react-router-dom';

function Sidebar({ isSidebarOpen, toggleSidebar, activePage }) {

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

            <li className={activePage === "admin" ? "active" : ""}>
                <Link to="/admin">
                    <i className="bi bi-house-door"></i>
                    <span>Dashboard</span>
                </Link>
            </li>
            <li className={activePage === "manageusers" ? "active" : ""}>
                <Link to="/manageuser">
                    <i className="bi bi-ticket-perforated"></i>
                    <span>Manage Users</span>
               </Link>
            </li>

            <li className={activePage==="book"? "active":" "}>
                <Link to="/managebook" >
                    <i className="bi bi-book"></i>
                    <span>Manage Books</span>
                </Link>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-grid"></i>
                    <span>Categories</span>
                </a>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-people"></i>
                    <span>Customers</span>
                </a>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-bag"></i>
                    <span>Orders</span>
                </a>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-envelope"></i>
                    <span>Subscribers</span>
                </a>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-star"></i>
                    <span>Reviews</span>
                </a>
            </li>

            

            <li>
                <a href="#">
                    <i className="bi bi-bar-chart"></i>
                    <span>Reports</span>
                </a>
            </li>

            <li>
                <a href="#">
                    <i className="bi bi-gear"></i>
                    <span>Settings</span>
                </a>
            </li>

        </ul>

        <div className="sidebar-bottom">

            <a href="#">
                <i className="bi bi-book"></i>
                <span>View Store</span>
            </a>

        </div>


        </aside>

    );

}

export default Sidebar;