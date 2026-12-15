import { useState, useEffect, useCallback, useRef } from "react";
import { API_BASE_URL } from "../config/api";
import { useNavigate, useLocation, Link } from "react-router-dom";
import axios from "axios";
import noveloraLogo from "../assets/Images/novelora-logo.jpg";

function SearchBar({ search, setSearch }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [internalSearch, setInternalSearch] = useState(search || "");
    const [isSearchExpanded, setIsSearchExpanded] = useState(Boolean(search));
    const searchInputRef = useRef(null);

    // Keep local fallback when pages don't pass search state
    const currentSearch = typeof search === "string" ? search : internalSearch;

    useEffect(() => {
        if (typeof search === "string") {
            setInternalSearch(search);
            if (search.trim()) setIsSearchExpanded(true);
        }
    }, [search]);

    // ---- Theme toggle ----
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    useEffect(() => {
        const syncTheme = (event) => setTheme(event.detail);
        window.addEventListener("novelora-theme-change", syncTheme);
        return () => window.removeEventListener("novelora-theme-change", syncTheme);
    }, []);

    const toggleTheme = () => {
        setTheme((prev) => {
            const next = prev === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
            window.dispatchEvent(new CustomEvent("novelora-theme-change", { detail: next }));
            return next;
        });
    };

    // ---- Profile picture ----
    const [profilePicUrl, setProfilePicUrl] = useState(null);
    const [userName, setUserName] = useState("");

    const loadProfilePic = useCallback(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");
        if (!loggedInUser?.userId) return;
        setUserName(loggedInUser.name || loggedInUser.username || "");

        axios
            .get(`${API_BASE_URL}/profile/${loggedInUser.userId}`)
            .then((res) => {
                if (res.data?.profilePicUrl) {
                    setProfilePicUrl(res.data.profilePicUrl);
                }
            })
            .catch(() => {
                /* silently ignore */
            });
    }, []);

    useEffect(() => {
        loadProfilePic();
    }, [loadProfilePic, location.pathname]);

    // ---- Logout ----
    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    // ---- Expandable Search Handlers ----
    const handleExpandSearch = () => {
        if (!isSearchExpanded) {
            setIsSearchExpanded(true);
            setTimeout(() => searchInputRef.current?.focus(), 120);
        } else if (currentSearch.trim()) {
            navigate(`/bookcatalog?search=${encodeURIComponent(currentSearch.trim())}`);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!isSearchExpanded) {
            handleExpandSearch();
            return;
        }
        const term = currentSearch.trim();
        if (term) {
            navigate(`/bookcatalog?search=${encodeURIComponent(term)}`);
        } else {
            navigate("/bookcatalog");
        }
    };

    const handleClearOrCollapse = () => {
        setInternalSearch("");
        if (typeof setSearch === "function") setSearch("");
        setIsSearchExpanded(false);
    };

    const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");
    const isUser = loggedInUser?.role === "User";

    return (
        <nav className={`navbar navbar-expand-lg ${isSearchExpanded ? "search-active" : ""}`}>
            <div className="container-fluid align-items-center navbar-inner-wrap">
                {/* Brand & Quick Nav Links (matching reference layout) */}
                <div className="d-flex align-items-center navbar-brand-group">
                    <Link
                        to={isUser ? "/user" : "/admin"}
                        className="navbar-brand-inline"
                    >
                        <img src={noveloraLogo} alt="Novelora" className="navbar-logo-img" />
                        <span>NOVELORA</span>
                    </Link>

                    {isUser && (
                        <div className="navbar-quick-links">
                            <Link
                                to="/user"
                                className={`navbar-quick-link ${location.pathname === "/user" ? "active" : ""}`}
                            >
                                Home
                            </Link>
                            <Link
                                to="/wishlist"
                                className={`navbar-quick-link ${location.pathname === "/wishlist" ? "active" : ""}`}
                            >
                                My Shelf
                            </Link>
                            <Link
                                to="/bookcatalog"
                                className={`navbar-quick-link ${location.pathname === "/bookcatalog" ? "active" : ""}`}
                            >
                                Explore
                            </Link>
                            <Link
                                to="/cart"
                                className={`navbar-quick-link ${location.pathname === "/cart" ? "active" : ""}`}
                            >
                                Cart
                            </Link>
                            <Link
                                to="/profile"
                                className={`navbar-quick-link ${location.pathname === "/profile" ? "active" : ""}`}
                            >
                                Profile
                            </Link>
                        </div>
                    )}
                </div>

                {/* Right Controls: Expandable Search + Theme Toggle + Avatar + Logout */}
                <div className="ms-auto d-flex align-items-center navbar-controls">
                    <form
                        className={`expandable-search ${isSearchExpanded ? "expanded" : "collapsed-search"}`}
                        onSubmit={handleSearchSubmit}
                    >
                        <button
                            type="button"
                            className="search-icon-btn"
                            aria-label="Search books"
                            title="Search books"
                            onClick={handleExpandSearch}
                        >
                            <i className="bi bi-search"></i>
                        </button>
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Search books, authors..."
                            aria-label="Search input"
                            value={currentSearch}
                            onChange={(e) => {
                                const value = e.target.value;
                                setInternalSearch(value);
                                if (typeof setSearch === "function") setSearch(value);
                            }}
                            onBlur={() => {
                                if (!currentSearch.trim()) {
                                    setIsSearchExpanded(false);
                                }
                            }}
                        />
                        {isSearchExpanded && (
                            <button
                                type="button"
                                className="search-clear-btn"
                                aria-label="Close search"
                                onMouseDown={(e) => {
                                    e.preventDefault();
                                    handleClearOrCollapse();
                                }}
                            >
                                <i className="bi bi-x-lg"></i>
                            </button>
                        )}
                    </form>

                    {/* Theme toggle */}
                    <button
                        type="button"
                        className="theme-toggle-btn"
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
                    >
                        <i className={theme === "light" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill"}></i>
                    </button>

                    {/* Avatar / profile (user pages only) */}
                    {isUser && (
                        <div
                            onClick={() => navigate("/profile")}
                            title="My Profile"
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === "Enter" && navigate("/profile")}
                            style={{ cursor: "pointer" }}
                        >
                            {profilePicUrl ? (
                                <img
                                    src={profilePicUrl}
                                    alt="Profile"
                                    className="topnav-avatar"
                                />
                            ) : (
                                <div className="topnav-avatar-placeholder">
                                    {userName ? userName.charAt(0).toUpperCase() : <i className="bi bi-person"></i>}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Logout */}
                    <button type="button" className="logout" onClick={logout}>
                        <i className="bi bi-box-arrow-right"></i>
                        <span>Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default SearchBar;
