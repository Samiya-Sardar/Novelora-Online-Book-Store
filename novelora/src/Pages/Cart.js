import UserSideBar from "../Components/UserSideBar";
import { API_BASE_URL } from "../config/api";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import "../assets/Css/Cart.css";
import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { consumeMovedFromWishlist } from "../utils/wishlistHelper";

function Cart() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [cartItems, setCartItems] = useState([]);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const getCart = async () => {

    try {

        const loggedInUser = JSON.parse(localStorage.getItem("user"));

        const response = await axios.get(
            `${API_BASE_URL}/cart/${loggedInUser.userId}`
        );

        setCartItems(response.data);

    }
    catch (error) {

        console.log(error);

    }

};

const removeFromCart = async (item) => {

    try {
        const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");

        await axios.post(
            `${API_BASE_URL}/cart/remove/${item.cartId}`
        );

        const wasWishlisted = consumeMovedFromWishlist(loggedInUser.userId, item.bookId);
        if (wasWishlisted && loggedInUser?.userId) {
            await axios.post(`${API_BASE_URL}/wishlist/add`, {
                userId: loggedInUser.userId,
                bookId: item.bookId
            });
            toast.success("Removed from cart and returned to your wishlist!");
        } else {
            toast.success("Book removed from cart");
        }

        getCart();

    }
    catch (error) {

        console.log(error);

        toast.error("Unable to remove book");

    }

};

const subtotal = cartItems.reduce(
    (sum, item) => sum + item.totalPrice,
    0
);

const shipping = cartItems.length > 0 ? 50 : 0;

const total = subtotal + shipping;

const increaseQuantity = async (cartId) => {

    try {

        await axios.post(
            `${API_BASE_URL}/cart/increase/${cartId}`
        );

        getCart();

    }
    catch (error) {

        console.log(error);
        toast.error("Unable to increase quantity");

    }

};

const decreaseQuantity = async (cartId) => {

    try {

        await axios.post(
            `${API_BASE_URL}/cart/decrease/${cartId}`
        );

        getCart();

    }
    catch (error) {

        console.log(error);
        toast.error("Unable to decrease quantity");

    }

};

useEffect(() => {

    getCart();

}, []);

    return (
        <>
            <UserSideBar
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
                activePage="cart"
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

                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="cart-title">
                                <i className="bi bi-cart3 me-2"></i>
                                Shopping Cart
                            </h2>

                           <p className="cart-subtitle">
                    You have {cartItems.length} book{cartItems.length !== 1 ? "s" : ""} in your cart.</p>
                        </div>
                    </div>

                    <div className="row">

                        {/* ================= CART ITEMS ================= */}

                        <div className={cartItems.length > 0 ? "col-lg-8" : "col-12"}>

                       {cartItems.length > 0 ? (

    cartItems.map((item) => (

        <div className="cart-card" key={item.cartId}>

            <img
                src={item.imageUrl}
                alt={item.title}
                className="cart-book-img"
            />

            <div className="cart-details">

                <h4>{item.title}</h4>

                <p>{item.author}</p>

                <span className="book-price">
                    ₹{item.price}
                </span>

                <div className="quantity-box">

                    <button  onClick={() => decreaseQuantity(item.cartId)}>
                        <i className="bi bi-dash"></i>
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.cartId)}>
                        <i className="bi bi-plus"></i>
                    </button>

                </div>

            </div>

            <div className="cart-actions">

                <button className="wishlist-btn">
                    <i className="bi bi-heart"></i>
                </button>

                <button className="remove-btn"  onClick={() => removeFromCart(item)}>
                    <i className="bi bi-trash"></i>
                </button>

            </div>

        </div>

    ))

) : (

    <div className="text-center mt-5">

        <i
            className="bi bi-cart-x"
            style={{ fontSize: "80px", color: "#A9CDBE" }}
        ></i>

        <h3 className="mt-3">
            Your cart is empty
        </h3>

        <p className="text-muted">
            Add some books to your cart.
        </p>

    </div>

)}
                        </div>

                        {/* ================= ORDER SUMMARY (only when cart has items) ================= */}

                        {cartItems.length > 0 && (
                        <div className="col-lg-4">

                            <div className="summary-card">

                                <h4>Order Summary</h4>

                                <hr />

                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal}</span>
                                </div>

                                

                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span>₹{shipping}</span>
                                            </div>

                                <hr />

                                <div className="summary-total">

                                    <span>Total</span>

                                    <span>₹{total}</span>

                                </div>
                                <Link to="/checkout">
                                <button className="payment-btn">
                                    Proceed To Payment
                                </button>
                            </Link>
                            </div>

                        </div>
                        )}

                    </div>

                </div>

                <Footer />

            </div>

        </>
    );
}

export default Cart;