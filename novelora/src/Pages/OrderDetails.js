import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config/api";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import "../assets/Css/OrderDetails.css";

const JOURNEY_STEPS = [
    { status: 1, title: "Initiated", subtitle: "Order received & confirmed", icon: "bi-receipt" },
    { status: 2, title: "Processing", subtitle: "Packing your books", icon: "bi-box-seam" },
    { status: 3, title: "Transit", subtitle: "On the way to you", icon: "bi-truck" },
    { status: 4, title: "Delivered", subtitle: "Delivered safely", icon: "bi-check-circle" }
];

const STATUS_LABELS = {
    1: "Initiated",
    2: "Processing",
    3: "Transit",
    4: "Delivered",
    5: "Cancelled",
    6: "Returned"
};

function OrderDetails() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [orderItems, setOrderItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancelling, setCancelling] = useState(false);

    const isSuccessPage = location.pathname === "/order-success";
    const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");

    const fetchOrderDetails = async () => {
        if (!loggedInUser?.userId) {
            navigate("/login");
            return;
        }
        try {
            const response = await axios.get(`${API_BASE_URL}/orders/${loggedInUser.userId}`);
            const allRows = response.data || [];

            if (allRows.length === 0) {
                setOrderItems([]);
                return;
            }

            let targetOrderId = orderId ? Number(orderId) : null;
            if (!targetOrderId) {
                // On /order-success, pick the most recent orderId
                targetOrderId = allRows.reduce(
                    (maxId, row) => (Number(row.orderId) > maxId ? Number(row.orderId) : maxId),
                    Number(allRows[0].orderId)
                );
            }

            const matched = allRows.filter((row) => Number(row.orderId) === targetOrderId);
            setOrderItems(matched);
        } catch (error) {
            console.error(error);
            toast.error("Unable to load order details");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrderDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [orderId, location.pathname]);

    const mainOrder = orderItems[0];
    const currentStatus = mainOrder ? Number(mainOrder.orderStatus) || 1 : 1;
    const isCancelled = currentStatus === 5;
    const isReturned = currentStatus === 6;
    const canCancel = currentStatus < 3; // Hidden once order reaches Transit (3) or higher
    const canReturn = currentStatus === 4; // Shown when Delivered (4)

    const handleReturnOrder = async () => {
        if (!mainOrder || !canReturn) return;
        if (!window.confirm(`Are you sure you want to return Order #${mainOrder.orderId}?`)) {
            return;
        }
        setCancelling(true);
        try {
            await axios.put(`${API_BASE_URL}/admin/orders/${mainOrder.orderId}/status`, {
                orderStatus: 6
            });
            setOrderItems((prev) => prev.map((item) => ({ ...item, orderStatus: 6 })));
            toast.success(`Return requested for Order #${mainOrder.orderId}`);
        } catch (error) {
            console.error(error);
            toast.error("Unable to submit return request");
        } finally {
            setCancelling(false);
        }
    };

    const handleCancelOrder = async () => {
        if (!mainOrder || !canCancel) return;
        if (!window.confirm(`Are you sure you want to cancel Order #${mainOrder.orderId}?`)) {
            return;
        }
        setCancelling(true);
        try {
            await axios.put(`${API_BASE_URL}/admin/orders/${mainOrder.orderId}/status`, {
                orderStatus: 5
            });
            setOrderItems((prev) => prev.map((item) => ({ ...item, orderStatus: 5 })));
            toast.success(`Order #${mainOrder.orderId} cancelled successfully`);
        } catch (error) {
            console.error(error);
            toast.error("Unable to cancel order");
        } finally {
            setCancelling(false);
        }
    };

    return (
        <div className="order-details-page">
            <UserSideBar
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
                activePage="orders"
            />

            <div className={isSidebarOpen ? "main-content" : "main-content expand"}>
                <SearchBar />

                <div className="order-details-container">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                        <button
                            type="button"
                            className="btn order-back-btn"
                            onClick={() => navigate("/myorders")}
                        >
                            <i className="bi bi-arrow-left me-2"></i>Back to My Orders
                        </button>

                        <button
                            type="button"
                            className="btn order-shop-btn"
                            onClick={() => navigate("/bookcatalog")}
                        >
                            <i className="bi bi-book me-2"></i>Continue Shopping
                        </button>
                    </div>

                    {loading ? (
                        <div className="order-details-card text-center py-5">
                            <div className="spinner-border" role="status"></div>
                            <p className="mt-3 mb-0">Loading order journey...</p>
                        </div>
                    ) : !mainOrder ? (
                        <div className="order-details-card text-center py-5">
                            <h4>Order Not Found</h4>
                            <p className="mb-3">We couldn't find details for this order.</p>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => navigate("/myorders")}
                            >
                                View All Orders
                            </button>
                        </div>
                    ) : (
                        <>
                            {isSuccessPage && !isCancelled && (
                                <div className="order-success-banner mb-4">
                                    <div className="success-icon-wrap">
                                        <i className="bi bi-bag-check-fill"></i>
                                    </div>
                                    <div>
                                        <span className="eyebrow">ORDER CONFIRMED</span>
                                        <h3 className="mb-1">Thank you for your order!</h3>
                                        <p className="mb-0">
                                            Order <strong>#{mainOrder.orderId}</strong> has been placed and is being tracked below.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Header Summary */}
                            <div className="order-details-card mb-4">
                                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                                    <div>
                                        <span className="eyebrow">ORDER TRACKING</span>
                                        <h2 className="mt-1 mb-1">Order #{mainOrder.orderId}</h2>
                                        <small>
                                            Placed on{" "}
                                            {mainOrder.orderDate
                                                ? new Date(mainOrder.orderDate).toLocaleString()
                                                : "—"}
                                        </small>
                                    </div>

                                    <div className="d-flex align-items-center gap-3 flex-wrap">
                                        <div className="order-total-pill">
                                            <span>Total Amount</span>
                                            <strong>₹{Number(mainOrder.totalAmount || 0).toFixed(2)}</strong>
                                        </div>

                                        <span className={`order-status-pill status-${currentStatus}`}>
                                            {STATUS_LABELS[currentStatus] || "Initiated"}
                                        </span>

                                        {canCancel && (
                                            <button
                                                type="button"
                                                className="btn order-cancel-btn"
                                                onClick={handleCancelOrder}
                                                disabled={cancelling}
                                            >
                                                {cancelling ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Cancelling...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-x-circle me-2"></i>
                                                        Cancel Order
                                                    </>
                                                )}
                                            </button>
                                        )}

                                        {canReturn && (
                                            <button
                                                type="button"
                                                className="btn order-return-btn"
                                                onClick={handleReturnOrder}
                                                disabled={cancelling}
                                            >
                                                {cancelling ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Processing...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="bi bi-arrow-return-left me-2"></i>
                                                        Return Order
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Order Journey Timeline */}
                            <div className="order-details-card mb-4">
                                <h5 className="mb-4">
                                    <i className="bi bi-signpost-split me-2"></i>Order Journey
                                </h5>

                                {isCancelled || isReturned ? (
                                    <div className={`order-terminal-state ${isCancelled ? "cancelled" : "returned"}`}>
                                        <i className={`bi ${isCancelled ? "bi-x-octagon-fill" : "bi-arrow-return-left"}`}></i>
                                        <div>
                                            <h6 className="mb-1">
                                                Order {isCancelled ? "Cancelled" : "Returned"}
                                            </h6>
                                            <p className="mb-0">
                                                {isCancelled
                                                    ? "This order has been cancelled and will not be shipped."
                                                    : "This order has been returned."}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="journey-stepper">
                                        {JOURNEY_STEPS.map((step, index) => {
                                            const isCompleted = currentStatus > step.status;
                                            const isCurrent = currentStatus === step.status;
                                            return (
                                                <div
                                                    key={step.status}
                                                    className={`journey-step ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}`}
                                                >
                                                    <div className="journey-node">
                                                        <i className={`bi ${isCompleted ? "bi-check-lg" : step.icon}`}></i>
                                                    </div>
                                                    {index < JOURNEY_STEPS.length - 1 && (
                                                        <div className={`journey-connector ${currentStatus > step.status ? "active" : ""}`}></div>
                                                    )}
                                                    <div className="journey-label">
                                                        <h6>{step.title}</h6>
                                                        <small>{step.subtitle}</small>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {/* Items in this Order */}
                            <div className="order-details-card">
                                <h5 className="mb-3">
                                    <i className="bi bi-bookshelf me-2"></i>Items in This Order ({orderItems.length})
                                </h5>
                                <div className="order-items-list">
                                    {orderItems.map((item) => (
                                        <div
                                            key={`${item.orderId}-${item.bookId}`}
                                            className="order-item-row"
                                            onClick={() => navigate(`/book/${item.bookId}`)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => e.key === "Enter" && navigate(`/book/${item.bookId}`)}
                                        >
                                            <img
                                                src={item.imageUrl}
                                                alt={item.title}
                                                className="order-item-thumb"
                                            />
                                            <div className="flex-grow-1">
                                                <h6 className="mb-1">{item.title}</h6>
                                                <small>{item.author}</small>
                                            </div>
                                            <div className="text-end">
                                                <div className="order-item-qty">Qty: {item.quantity}</div>
                                                <strong className="order-item-price">₹{item.price}</strong>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <Footer />
            </div>
        </div>
    );
}

export default OrderDetails;
