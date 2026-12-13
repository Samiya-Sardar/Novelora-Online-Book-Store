import '../assets/Css/Admin.css';
import { API_BASE_URL } from "../config/api";
import { useEffect, useState } from "react";
import Sidebar from '../Components/SideBar';
import SearchBar from '../Components/SearchBar';
import { Link } from 'react-router-dom';
import axios from 'axios';


function AdminHomePage (){

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [categories, setCategories] = useState([]);
    const toggleSidebar = () => {

    setIsSidebarOpen(!isSidebarOpen);

}
const [books,setBooks]=useState([]);
const getBooks = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/books`);
        setBooks(response.data);
    }

    catch(error){
        console.log(error);
    }

}

const getCategories = async () => {

    try {

        const response = await axios.get(`${API_BASE_URL}/categories`);

        setCategories(response.data);

    }

    catch (error) {

        console.log(error);

    }

}

useEffect(()=>{
    getBooks();
    getCategories();
},[]);

const recentBooks = [...books]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

const totalBooks=books.length;

    return(
<div className="d-flex">
  <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="admin"
    />
   <div
    className={
        isSidebarOpen
            ? "main-content flex-grow-1"
            : "main-content flex-grow-1 expanded"
    }
>
<SearchBar />
        <div className="container-fluid py-4">

            <div className="welcome-section">

                <h2>
                    Welcome back, Admin!
                </h2>

                <p>
                    Here's an overview of your store.
                </p>

            </div>


<div className="row g-4 mb-5">

    <div className="col-lg col-md-6">

        <div className="stat-card pastel-purple">

            <div className="icon">
                <i className="bi bi-book-half"></i>
            </div>

            <div className="stat-info">
                <h6>Total Books</h6>
                <h2>{totalBooks}</h2>
                <small>+12 this week</small>
            </div>

        </div>

    </div>

    <div className="col-lg col-md-6">

        <div className="stat-card pastel-pink">

            <div className="icon">
                <i className="bi bi-people"></i>
            </div>

            <div className="stat-info">
                <h6>Customers</h6>
                <h2>5,982</h2>
                <small>+84 today</small>
            </div>

        </div>

    </div>

    <div className="col-lg col-md-6">

        <div className="stat-card pastel-blue">

            <div className="icon">
                <i className="bi bi-bag-check"></i>
            </div>

            <div className="stat-info">
                <h6>Orders</h6>
                <h2>1,235</h2>
                <small>42 Pending</small>
            </div>

        </div>

    </div>

    <div className="col-lg col-md-6">

        <div className="stat-card pastel-green">

            <div className="icon">
                <i className="bi bi-envelope-heart"></i>
            </div>

            <div className="stat-info">
                <h6>Subscribers</h6>
                <h2>3,460</h2>
                <small>+14 today</small>
            </div>

        </div>

    </div>

    <div className="col-lg col-md-6">

        <div className="stat-card pastel-gold">

            <div className="icon">
                <i className="bi bi-currency-rupee"></i>
            </div>

            <div className="stat-info">
                <h6>Revenue</h6>
                <h2>₹2.8L</h2>
                <small>This Month</small>
            </div>

        </div>

    </div>

</div>


<div className="mb-5">

    <div className="d-flex justify-content-between align-items-center mb-4">

        <h4 className="section-title">
            Quick Actions
        </h4>

    </div>

    <div className="row g-4">

        <div className="col-lg-3 col-md-6">

            <Link to="/addbook"><div className="action-card">

                <div className="action-icon">

                    <i className="bi bi-plus-circle"></i>

                </div>

                <h5>Add Book</h5>

                <p>Create a new listing.</p>

            </div></Link>

        </div>

        <div className="col-lg-3 col-md-6">

            <div className="action-card">

                <div className="action-icon">

                    <i className="bi bi-tags"></i>

                </div>

                <h5>Add Category</h5>

                <p>Create book categories.</p>

            </div>

        </div>

       <div className="col-lg-3 col-md-6">

            <Link to="/manageuser"> <div className="action-card">

                <div className="action-icon">

                    <i className="bi bi-ticket-detailed"></i>

                </div>

                <h5>Manage Users</h5>

                <p>Add Update Users</p>

            </div></Link>

        </div>

        <div className="col-lg-3 col-md-6">

            <Link to="/manageorders"><div className="action-card">

                <div className="action-icon">

                    <i className="bi bi-box-seam"></i>

                </div>

                <h5>Manage Orders</h5>

                <p>Review and update statuses.</p>

            </div></Link>

        </div>

    </div>

</div>



<div className="row g-4">



    <div className="col-lg-6">

        <div className="dashboard-card">

            <div className="card-header-custom">

                <h5>Recent Books</h5>

                <Link to="/managebook">View All</Link>

            </div>

            <table className="table align-middle">

                <thead>

                    <tr>

                        <th>Book</th>

                        <th>Category</th>

                        <th>Price</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

{
    recentBooks.map((book) => (

        <tr key={book.bookId}>

            <td>{book.title}</td>

            <td>

                {
                    categories.find(
                        category => category.categoryId === book.categoryId
                    )?.categoryName
                }

            </td>

            <td>

                ₹{book.price}

            </td>

            <td>

                <span
                    className={
                        book.status === "Available"
                            ? "badge bg-success"
                            : "badge bg-warning text-dark"
                    }
                >

                    {
                        book.status === "Available"
                            ? "Active"
                            : "Draft"
                    }

                </span>

            </td>

        </tr>

    ))
}

</tbody>

            </table>

        </div>

    </div>
      

    <div className="col-lg-6">

        <div className="dashboard-card">

            <div className="card-header-custom">

                <h5>Recent Orders</h5>

                <a href="#">View All</a>

            </div>

            <table className="table align-middle">

                <thead>

                    <tr>

                        <th>Order ID</th>

                        <th>Customer</th>

                        <th>Amount</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>#1001</td>
                        <td>Samiya</td>
                        <td>₹899</td>
                        <td>
                            <span className="badge bg-success">
                                Delivered
                            </span>
                        </td>

                    </tr>

                    <tr>

                        <td>#1002</td>
                        <td>Rahul</td>
                        <td>₹599</td>
                        <td>
                            <span className="badge bg-warning text-dark">
                                Pending
                            </span>
                        </td>

                    </tr>

                    <tr>

                        <td>#1003</td>
                        <td>Priya</td>
                        <td>₹1299</td>
                        <td>
                            <span className="badge bg-primary">
                                Shipped
                            </span>
                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

    </div>

    

    <div className="col-lg-6">

        <div className="dashboard-card">

            <div className="card-header-custom">

                <h5>Latest Subscribers</h5>

                <a href="#">View All</a>

            </div>

            <ul className="list-group list-group-flush">

                <li className="list-group-item d-flex justify-content-between align-items-center">
                    Olivia Wilson
                    <span>Today</span>
                </li>

                <li className="list-group-item d-flex justify-content-between align-items-center">
                    James Carter
                    <span>Today</span>
                </li>

                <li className="list-group-item d-flex justify-content-between align-items-center">
                    Emma Thomas
                    <span>Yesterday</span>
                </li>

                <li className="list-group-item d-flex justify-content-between align-items-center">
                    Liam Brown
                    <span>Yesterday</span>
                </li>

            </ul>

        </div>

    </div>

   

    <div className="col-lg-6">

        <div className="dashboard-card">

            <div className="card-header-custom">

                <h5>Top Categories</h5>

            </div>

            <div className="category-progress">

                <div className="mb-4">

                    <div className="d-flex justify-content-between">

                        <span>Fiction</span>
                        <span>65%</span>

                    </div>

                    <div className="progress">

                        <div className="progress-bar bg-primary"
                             style={{width:"65%" }}></div>

                    </div>

                </div>

                <div className="mb-4">

                    <div className="d-flex justify-content-between">

                        <span>Fantasy</span>
                        <span>48%</span>

                    </div>

                    <div className="progress">

                        <div className="progress-bar bg-success"
                             style={{width:"48%" }}></div>

                    </div>

                </div>

                <div className="mb-4">

                    <div className="d-flex justify-content-between">

                        <span>Self Help</span>
                        <span>38%</span>

                    </div>

                    <div className="progress">

                        <div className="progress-bar bg-warning"
                             style={{width:"38%"}}></div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>



<div className="row mt-5 g-4">

    <div className="col-lg-4">

        <div className="summary-card">

            <i className="bi bi-star-fill"></i>

            <h3>4.9</h3>

            <p>Average Rating</p>

        </div>

    </div>

    <div className="col-lg-4">

        <div className="summary-card">

            <i className="bi bi-truck"></i>

            <h3>95%</h3>

            <p>Orders Delivered</p>

        </div>

    </div>

    <div className="col-lg-4">

        <div className="summary-card">

            <i className="bi bi-heart-fill"></i>

            <h3>98%</h3>

            <p>Customer Satisfaction</p>

        </div>

    </div>

</div>

</div>


</div>


</div>
    );

}
export default AdminHomePage;
