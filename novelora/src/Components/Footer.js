import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Footer() {
    const [newsletterEmail, setNewsletterEmail] = useState(() => {
        try {
            const user = JSON.parse(localStorage.getItem("user") || "{}");
            return user?.email || "";
        } catch {
            return "";
        }
    });

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!newsletterEmail.trim()) {
            toast.warning("Please enter your email address");
            return;
        }
        toast.success("Subscribed to Novelora updates!");
    };

    return (
        <footer className="footer novelora-footer">
            <div className="container">
                <div className="row gy-4">
                    <div className="col-lg-4">
                        <h2 className="footer-logo">NOVELORA</h2>
                        <p className="footer-text">
                            Beyond pages, beyond time. Discover bestselling books,
                            timeless classics and stories that inspire readers around
                            the world.
                        </p>
                        <div className="social-links d-flex gap-3 mt-3">
                            <a href="#facebook" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                            <a href="#instagram" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                            <a href="#twitter" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                            <a href="#youtube" aria-label="YouTube"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>

                    <div className="col-lg-2 col-md-6 col-6">
                        <h5>Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/user">Home</Link></li>
                            <li><Link to="/bookcatalog">Books</Link></li>
                            <li><Link to="/wishlist">Wishlist</Link></li>
                            <li><Link to="/myorders">My Orders</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 col-6">
                        <h5>Account</h5>
                        <ul className="footer-links">
                            <li><Link to="/profile">My Profile</Link></li>
                            <li><Link to="/cart">Shopping Cart</Link></li>
                            <li><Link to="/checkout">Checkout</Link></li>
                            <li><Link to="/bookcatalog">Explore All</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-3">
                        <h5>Newsletter</h5>
                        <p className="footer-text">
                            Subscribe for new releases and exclusive offers.
                        </p>
                        <form className="newsletter d-flex flex-column gap-2" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={newsletterEmail}
                                onChange={(e) => setNewsletterEmail(e.target.value)}
                            />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>

                <hr className="my-4" />

                <div className="footer-bottom">
                    <p className="mb-0">
                        © 2026 <strong style={{ color: "var(--accent-gold)" }}>Novelora</strong>. All Rights Reserved.
                    </p>
                    <div>
                        <a href="#privacy">Privacy</a>
                        <a href="#terms">Terms</a>
                        <a href="#cookies">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
