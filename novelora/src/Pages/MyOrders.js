import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import "../assets/Css/MyOrders.css";
import axios from "axios";


import { useEffect, useState } from "react";

function MyOrders() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const [orders, setOrders] = useState([]);

const [loading, setLoading] = useState(true);
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const fetchOrders = async () => {

    try {

        const response = await axios.get(

            `http://localhost:8080/orders/${loggedInUser.userId}`
            

        );

        setOrders(response.data);
        console.log("Response:", response.data);

    }

    catch (error) {

        console.log(error);

    }

    finally {

        setLoading(false);

    }

};



useEffect(() => {

    fetchOrders();

}, []);

if (loading) {

    return (

        <h3 className="text-center mt-5">

            Loading Orders...

        </h3>

    );

}

    return (
        <>
            <UserSideBar
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
                activePage="orders"
            />

            <div
                className={
                    isSidebarOpen
                        ? "main-content"
                        : "main-content expanded"
                }
            >
                <SearchBar />

                <div className="container-fluid py-4">

                    {/* Heading */}

                    <div className="orders-header">

                        <div>

                            <h2>
                                <i className="bi bi-bag-check me-2"></i>
                                My Orders
                            </h2>

                            <p>
                                Track all your purchases in one place.
                            </p>

                        </div>

                    </div>

{
    orders.length === 0 ?

    (

        <div className="text-center mt-5">

            <img
                src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                alt="No Orders"
                width="180"
            />

            <h3 className="mt-4">
                No Orders Yet
            </h3>

            <p className="text-muted">
                Looks like you haven't placed any orders.
            </p>

        </div>

    )

    :

    (

        orders.map((order) => (

            <div
                className="order-card"
                key={order.orderId + "-" + order.bookId}
            >

                <div className="row align-items-center">

                    {/* Book Image */}

                    <div className="col-lg-2 text-center">

                        <img
                            src={order.imageUrl}
                            alt={order.title}
                            className="order-book-img"
                        />

                    </div>

                    {/* Details */}

                    <div className="col-lg-5">

                        <h4>{order.title}</h4>

                        <p className="author">

                            {order.author}

                        </p>

                        <div className="order-info">

                            <span>

                                <i className="bi bi-receipt"></i>

                                Order #{order.orderId}

                            </span>

                            <span>

                                <i className="bi bi-calendar3"></i>

                                {
                                    new Date(order.orderDate)
                                    .toLocaleDateString()
                                }

                            </span>

                        </div>

                        <div className="quantity-price">

                            <span>

                                Qty : {order.quantity}

                            </span>

                            <span>

                                ₹{order.totalAmount}

                            </span>

                        </div>

                    </div>

                    {/* Status */}

                    <div className="col-lg-2 text-center">

                        <span

                            className={
                                `status ${order.orderStatus.toLowerCase()}`
                            }

                        >

                            {order.orderStatus}

                        </span>

                    </div>

                    {/* Buttons */}

                    <div className="col-lg-3 text-end">

                        <button
                            className="view-btn"
                        >

                            View Details

                        </button>

                        <button
                            className="buy-again-btn"
                        >

                            Buy Again

                        </button>

                    </div>

                </div>

            </div>

        ))

    )
}

                </div>

            </div>

        </>

    );

}

export default MyOrders;