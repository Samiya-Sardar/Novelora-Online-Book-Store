import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config/api";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from "../Components/SideBar";
import SearchBar from "../Components/SearchBar";
import "../assets/Css/ManageOrders.css";

const ORDER_STATUS = [
    { value: 1, label: "Initiated" },
    { value: 2, label: "Processing" },
    { value: 3, label: "Transit" },
    { value: 4, label: "Delivered" },
    { value: 5, label: "Cancelled" },
    { value: 6, label: "Returned" }
];

function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/admin/orders`);
            setOrders(response.data || []);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchOrders(); }, []);

    const updateStatus = async (orderId, status) => {
        try {
            await axios.put(`${API_BASE_URL}/admin/orders/${orderId}/status`, { orderStatus: Number(status) });
            setOrders(current => current.map(order => order.orderId === orderId ? { ...order, orderStatus: Number(status) } : order));
            toast.success("Order status updated");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to update order status");
        }
    };

    return (
        <div className="manage-orders-page">
            <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(value => !value)} activePage="orders" />
            <main className={isSidebarOpen ? "main-content" : "main-content expanded"}>
                <SearchBar />
                <div className="manage-orders-container">
                    <div className="page-heading-row">
                        <div><span className="eyebrow">OPERATIONS</span><h1>Manage Orders</h1><p>Review orders and keep customers informed.</p></div>
                        <span className="orders-total"><i className="bi bi-box-seam me-2"></i>{orders.length} orders</span>
                    </div>
                    <div className="orders-table-card">
                        {loading ? <div className="orders-loading"><span className="spinner-border spinner-border-sm me-2"></span>Loading orders...</div> : (
                            <div className="table-responsive">
                                <table className="table align-middle">
                                    <thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Placed</th><th>Status</th></tr></thead>
                                    <tbody>
                                        {orders.length === 0 ? <tr><td colSpan="6" className="text-center py-5">No orders found.</td></tr> : orders.map(order => (
                                            <tr key={order.orderId}>
                                                <td><strong>#{order.orderId}</strong><small>{order.email}</small></td>
                                                <td>{order.fullName}<small>{order.city}, {order.state}</small></td>
                                                <td>₹{Number(order.totalAmount || 0).toFixed(2)}</td>
                                                <td>{order.paymentMethod}</td>
                                                <td>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "—"}</td>
                                                <td><select className="form-select order-status-select" value={Number(order.orderStatus) || 1} onChange={event => updateStatus(order.orderId, event.target.value)}>{ORDER_STATUS.map(status => <option key={status.value} value={status.value}>{status.label}</option>)}</select></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default ManageOrders;
