import { useState, useEffect } from "react";
import { API_BASE_URL } from "../config/api";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import MysticalLoader from "../Components/MysticalLoader";
import { markMovedFromWishlist } from "../utils/wishlistHelper";
import "../assets/Css/Wishlist.css";

function Wishlist() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const getWishlist = async () => {
        try {
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            if (!loggedInUser || !loggedInUser.userId) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                `${API_BASE_URL}/wishlist/${loggedInUser.userId}`
            );
            setWishlistItems(response.data || []);
        } catch (error) {
            console.log(error);
            toast.error("Unable to load wishlist");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getWishlist();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const removeFromWishlist = async (wishlistId) => {
        try {
            const response = await axios.post(
                `${API_BASE_URL}/wishlist/remove/${wishlistId}`
            );
            toast.success(response.data?.message || "Book removed from wishlist");
            setWishlistItems((prev) =>
                prev.filter((item) => item.wishlistId !== wishlistId)
            );
        } catch (error) {
            console.log(error);
            toast.error("Unable to remove book");
        }
    };

    const moveToCart = async (item) => {
        try {
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            if (!loggedInUser || !loggedInUser.userId) {
                navigate("/login");
                return;
            }

            const cartResponse = await axios.post(
                `${API_BASE_URL}/addtocart`,
                {
                    userId: loggedInUser.userId,
                    bookId: item.bookId
                }
            );

            toast.success(cartResponse.data?.message || "Book added to cart!");
            markMovedFromWishlist(loggedInUser.userId, item.bookId);

            // Remove from wishlist after successfully adding to cart
            await axios.post(
                `${API_BASE_URL}/wishlist/remove/${item.wishlistId}`
            );
            setWishlistItems((prev) =>
                prev.filter((w) => w.wishlistId !== item.wishlistId)
            );
        } catch (error) {
            console.log(error);
            toast.error("Unable to move book to cart");
        }
    };

    return (
        <div className="wishlist-page">
            <div className="d-flex">
                <UserSideBar
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={toggleSidebar}
                    activePage="wishlist"
                />

                <div
                    className={
                        isSidebarOpen
                            ? "main-content flex-grow-1"
                            : "main-content flex-grow-1 expand"
                    }
                >
                    <SearchBar />

                    <div className="wishlist-container">
                        {/* Header */}
                        <div className="wishlist-header">
                            <div className="wishlist-title-box">
                                <h2>
                                    <i className="bi bi-heart-fill"></i>
                                    My Wishlist
                                </h2>
                                <p>Save your favorite books to read or purchase later.</p>
                            </div>
                            <div className="wishlist-count-badge">
                                <i className="bi bi-bookmark-heart"></i>
                                <span>{wishlistItems.length} Saved Items</span>
                            </div>
                        </div>

                        {loading ? (
                            <MysticalLoader text="Loading your wishlist..." />
                        ) : wishlistItems.length === 0 ? (
                            <div className="wishlist-empty">
                                <i className="bi bi-heartbreak wishlist-empty-icon"></i>
                                <h3>Your Wishlist is Empty</h3>
                                <p>
                                    Explore our book collection and click the heart icon to save
                                    books you love!
                                </p>
                                <button
                                    className="wishlist-explore-btn"
                                    onClick={() => navigate("/bookcatalog")}
                                >
                                    <i className="bi bi-book"></i>
                                    Explore Books Now
                                </button>
                            </div>
                        ) : (
                            <div className="wishlist-grid">
                                {wishlistItems.map((item) => (
                                    <div className="wishlist-card" key={item.wishlistId}>
                                        <button
                                            className="wishlist-remove-btn"
                                            title="Remove from Wishlist"
                                            onClick={() => removeFromWishlist(item.wishlistId)}
                                        >
                                            <i className="bi bi-x-lg"></i>
                                        </button>

                                        <div
                                            className="wishlist-card-img"
                                            onClick={() => navigate(`/book/${item.bookId}`)}
                                        >
                                            <img src={item.imageUrl} alt={item.title} />
                                        </div>

                                        <div className="wishlist-card-body">
                                            {item.categoryName && (
                                                <span className="wishlist-category-chip">
                                                    {item.categoryName}
                                                </span>
                                            )}

                                            <h5
                                                className="wishlist-card-title"
                                                onClick={() => navigate(`/book/${item.bookId}`)}
                                                title={item.title}
                                            >
                                                {item.title}
                                            </h5>

                                            <p className="wishlist-card-author">
                                                by {item.author}
                                            </p>

                                            <div className="wishlist-card-price-row">
                                                <span className="wishlist-price">
                                                    ₹{item.price}
                                                </span>
                                                <span
                                                    className={
                                                        item.stockQuantity > 0
                                                            ? "wishlist-stock-status in-stock"
                                                            : "wishlist-stock-status out-of-stock"
                                                    }
                                                >
                                                    {item.stockQuantity > 0
                                                        ? "In Stock"
                                                        : "Out of Stock"}
                                                </span>
                                            </div>

                                            <div className="wishlist-card-actions">
                                                <button
                                                    className="wishlist-cart-btn"
                                                    disabled={item.stockQuantity === 0}
                                                    onClick={() => moveToCart(item)}
                                                >
                                                    <i className="bi bi-cart-plus"></i>
                                                    {item.stockQuantity > 0
                                                        ? "Move to Cart"
                                                        : "Unavailable"}
                                                </button>

                                                <button
                                                    className="wishlist-view-btn"
                                                    onClick={() =>
                                                        navigate(`/book/${item.bookId}`)
                                                    }
                                                >
                                                    <i className="bi bi-eye"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <Footer />
                </div>
            </div>
        </div>
    );
}

export default Wishlist;
