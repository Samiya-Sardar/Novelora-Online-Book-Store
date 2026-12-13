import "../assets/Css/BookCatalog.css";
import { API_BASE_URL } from "../config/api";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

function BookCatalog() {
    const [books, setBooks] = useState([]);
    const [wishlistBookIds, setWishlistBookIds] = useState([]);
    const [search,setSearch]=useState("");
    const [categories,setCategories]=useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [bookTypes, setBookTypes] = useState([
        { bookTypeId: 1, bookTypeName: "PaperBack" },
        { bookTypeId: 2, bookTypeName: "HardBack" },
        { bookTypeId: 3, bookTypeName: "Limited Edition" },
        { bookTypeId: 4, bookTypeName: "Sprayed Edges" }
    ]);
    const [selectedBookType, setSelectedBookType] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const totalBooks=books.length;
    const getCategories = async () => {

    try {

        const response = await axios.get(
            `${API_BASE_URL}/categories`
        );

        setCategories(response.data);

    }
    catch (error) {

        console.log(error);

    }

};
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };
    const getBooks = async () => {

    try{

        const response = await axios.get(
            `${API_BASE_URL}/books`
        );

        setBooks(response.data);

    }
    catch(error){

        console.log(error);

    }

};

const addToCart = async (bookId) => {
    try {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (!loggedInUser || !loggedInUser.userId) {
            toast.warning("Please login to add books to cart");
            navigate("/login");
            return;
        }

        const response = await axios.post(
            `${API_BASE_URL}/addtocart`,
            {
                userId: loggedInUser.userId,
                bookId: bookId
            }
        );

        toast.success(response.data?.message || "Book added to cart successfully!");
    }
    catch(error){
        console.log(error);
        toast.error("Unable to add book to cart");
    }
};

const addToWishlist = async (bookId) => {
    try {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (!loggedInUser || !loggedInUser.userId) {
            toast.warning("Please login to add to wishlist");
            navigate("/login");
            return;
        }

        const response = await axios.post(`${API_BASE_URL}/wishlist/add`, {
            userId: loggedInUser.userId,
            bookId: bookId
        });

        setWishlistBookIds((prev) => (prev.includes(bookId) ? prev : [...prev, bookId]));
        toast.success(response.data?.message || "Book added to your wishlist");
    }
    catch (error) {
        console.log(error);
        toast.error("Unable to add book to wishlist");
    }
};

const filteredBooks = books.filter((book) => {

    const matchesCategory =
        selectedCategory === "" ||
        book.categoryId === Number(selectedCategory);

    const matchesBookType =
        selectedBookType === "" ||
        Number(book.bookTypeId ?? 1) === Number(selectedBookType);

    const keyword = search.trim().toLowerCase();

    const matchesSearch =
        [book.title, book.author, book.publisher, book.language]
            .filter(Boolean)
            .some(value => String(value).toLowerCase().includes(keyword));

    return matchesCategory && matchesBookType && matchesSearch;

});

useEffect(()=>{

    getBooks();
    getCategories();

    axios.get(`${API_BASE_URL}/book-types`)
        .then((res) => {
            if (Array.isArray(res.data) && res.data.length > 0) {
                setBookTypes(res.data);
            }
        })
        .catch(() => { /* keep default bookTypes fallback */ });

    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    if (loggedInUser && loggedInUser.userId) {
        axios.get(`${API_BASE_URL}/wishlist/${loggedInUser.userId}`)
            .then((res) => setWishlistBookIds((res.data || []).map((item) => item.bookId)))
            .catch((err) => console.log(err));
    }

    // Pre-fill search from URL query param e.g. /bookcatalog?search=harry
    const params = new URLSearchParams(location.search);
    const q = params.get("search");
    if (q) setSearch(q);

},[location.search]);

    return (

        <div className="book-catalog-page">

            <div className="d-flex">

                <UserSideBar
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={toggleSidebar}
                    activePage="books"
                />

                <div
                    className={
                        isSidebarOpen
                            ? "main-content flex-grow-1"
                            : "main-content flex-grow-1 expand"
                    }
                >

                    <SearchBar 
                    search={search} setSearch={setSearch} />

                    <div className="catalog-container">

                        {/* Heading */}

                        <div className="catalog-header">

                            <div>

                                <small className="catalog-subtitle">
                                    Explore Our Collection
                                </small>

                                <h2>
                                    Browse Books
                                </h2>

                            </div>

                            <div className="book-count">

                                <i className="bi bi-book-half"></i>

                                <span>
                                    {totalBooks} Books!
                                </span>

                            </div>

                        </div>

                        {/* Filters */}

                        <div className="filter-section">

                            <div className="row g-3">

                                <div className="col-lg-3">

                                    <label>
                                        Category
                                    </label>

<select
    className="form-select"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
>

    <option value="">
        All Categories
    </option>

    {
        categories.map((category) => (

            <option
                key={category.categoryId}
                value={category.categoryId}
            >
                {category.categoryName}
            </option>

        ))
    }

</select>

                                </div>

                                <div className="col-lg-3">

                                    <label>
                                        Book Type
                                    </label>

                                    <select
                                        className="form-select"
                                        value={selectedBookType}
                                        onChange={(e) => setSelectedBookType(e.target.value)}
                                    >
                                        <option value="">All Book Types</option>
                                        {bookTypes.map((bt) => (
                                            <option key={bt.bookTypeId} value={bt.bookTypeId}>
                                                {bt.bookTypeName}
                                            </option>
                                        ))}
                                    </select>

                                </div>

                            </div>

                        </div>

                        {/* Books */}

                       <div className="row g-4 mt-2">

{

filteredBooks.map((book)=>(

<div
className="col-lg-3 col-md-6"
key={book.bookId}
>

<div className="catalog-book-card">

<div className="catalog-book-image">

<img
src={book.imageUrl}
alt={book.title}
/>

<button
    className={`wishlist-button ${wishlistBookIds.includes(book.bookId) ? "wishlisted" : ""}`}
    onClick={() => addToWishlist(book.bookId)}
    title={wishlistBookIds.includes(book.bookId) ? "Added to Wishlist" : "Add to Wishlist"}
>
<i className={`bi ${wishlistBookIds.includes(book.bookId) ? "bi-heart-fill" : "bi-heart"}`}></i>
</button>

</div>

<div className="catalog-book-body">

<span className="book-category">

{book.categoryName}

</span>

<h5>

{book.title}

</h5>

<p>

{book.author}

</p>

<div className="price-row">

<span className="price">

₹{book.price}

</span>

<span
className={
book.stockQuantity>0
?
"stock in-stock"
:
"stock out-stock"
}
>

{
book.stockQuantity>0
?
"In Stock"
:
"Out of Stock"
}

</span>

</div>

<div className="book-actions">

<button
className="view-btn"

onClick={()=>
navigate(`/book/${book.bookId}`)
}
>

<i className="bi bi-eye"></i>

View

</button>

<button

className="cart-btn"

disabled={book.stockQuantity===0}

onClick={()=>
addToCart(book.bookId)
}

>

<i className="bi bi-cart-plus"></i>

{
book.stockQuantity>0
?
"Add"
:
"Unavailable"
}

</button>

</div>

</div>

</div>

</div>

))

}

</div>

             

                       

                    </div>

                    <Footer />

                </div>

            </div>

        </div>

    );

}

export default BookCatalog;
