import UserSideBar from "../Components/UserSideBar";
import { API_BASE_URL } from "../config/api";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import MysticalLoader from "../Components/MysticalLoader";
import "../assets/Css/MyOrders.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ORDER_STATUS = {
    1: "Initiated",
    2: "Processing",
    3: "Transit",
    4: "Delivered",
    5: "Cancelled",
    6: "Returned"
};

function MyOrders() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate = useNavigate();
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const fetchOrders = async () => {
        try {
            const response = await axios.get(
                `${API_BASE_URL}/orders/${loggedInUser.userId}`
            );
            setOrders(response.data || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (loading) {
        return <MysticalLoader fullPage text="Loading your orders..." />;
    }

    const groupedOrders = Object.values(
        orders.reduce((acc, row) => {
            if (!acc[row.orderId]) {
                acc[row.orderId] = {
                    orderId: row.orderId,
                    orderDate: row.orderDate,
                    orderStatus: row.orderStatus,
                    totalAmount: row.totalAmount,
                    items: []
                };
            }
            acc[row.orderId].items.push(row);
            return acc;
        }, {})
    ).sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

    return (
        <>
            <UserSideBar
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
                activePage="orders"
            />

            <div className={isSidebarOpen ? "main-content" : "main-content expanded"}>
                <SearchBar />

                <div className="container-fluid py-4">
                    <div className="orders-header">
                        <div>
                            <h2>
                                <i className="bi bi-bag-check me-2"></i>
                                My Orders
                            </h2>
                            <p>Track all your purchases in one place.</p>
                        </div>
                    </div>

                    {groupedOrders.length === 0 ? (
                        <div className="text-center mt-5">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                                alt="No Orders"
                                width="180"
                            />
                            <h3 className="mt-4">No Orders Yet</h3>
                            <p className="text-muted">Looks like you haven't placed any orders.</p>
                        </div>
                    ) : (
                        groupedOrders.map((order) => (
                            <div className="order-card" key={order.orderId}>
                                {/* Grouped Order Header */}
                                <div
                                    className="d-flex justify-content-between align-items-center flex-wrap gap-3 pb-3 mb-3 border-bottom"
                                    style={{ borderColor: "var(--border-subtle)" }}
                                >
                                    <div className="order-info mb-0">
                                        <span>
                                            <i className="bi bi-receipt"></i>
                                            Order #{order.orderId}
                                        </span>
                                        <span>
                                            <i className="bi bi-calendar3"></i>
                                            {new Date(order.orderDate).toLocaleDateString()}
                                        </span>
                                        <span className="quantity-price mb-0">
                                            <span>Total: ₹{order.totalAmount}</span>
                                        </span>
                                    </div>

                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <span className={`status status-${Number(order.orderStatus)}`}>
                                            {ORDER_STATUS[Number(order.orderStatus)] || "Initiated"}
                                        </span>

                                        <button
                                            type="button"
                                            className="view-btn"
                                            title="View Order Journey"
                                            onClick={() => navigate(`/order-details/${order.orderId}`)}
                                        >
                                            <i className="bi bi-eye me-1"></i>
                                            View Details
                                        </button>
                                    </div>
                                </div>

                                {/* Books inside this Order */}
                                <div className="d-flex flex-column gap-3">
                                    {order.items.map((item) => (
                                        <div className="row align-items-center" key={`${order.orderId}-${item.bookId}`}>
                                            <div className="col-lg-2 col-3 text-center">
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.title}
                                                    className="order-book-img"
                                                />
                                            </div>

                                            <div className="col-lg-7 col-9">
                                                <h5 className="mb-1">{item.title}</h5>
                                                <p className="author mb-1">{item.author}</p>
                                                <div className="quantity-price">
                                                    <span>Qty : {item.quantity}</span>
                                                    {item.price && <span>₹{item.price}</span>}
                                                </div>
                                            </div>

                                            <div className="col-lg-3 text-lg-end mt-2 mt-lg-0">
                                                <button
                                                    type="button"
                                                    className="buy-again-btn"
                                                    onClick={() => navigate(`/book/${item.bookId}`)}
                                                >
                                                    Buy Again
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <Footer />
            </div>
        </>
    );
}

export default MyOrders;
