import '../assets/Css/BookDetails.css'
import { API_BASE_URL } from "../config/api";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import { useEffect, useState } from "react";
import SearchBar from '../Components/SearchBar';
import UserSideBar from '../Components/UserSideBar';
import Footer from '../Components/Footer';
import MysticalLoader from '../Components/MysticalLoader';
import { toast } from 'react-toastify';

function BookDetails (){
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate=useNavigate();
    const [similarBooks,setSimilarBooks]=useState([]);
    const [wishlistItem, setWishlistItem] = useState(null);
    const isWishlisted = Boolean(wishlistItem);
    const [showSimilar, setShowSimilar] = useState(false);
    const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
    const { id } = useParams();
    const [book, setBook]= useState(null);

    const getBook= async ()=>{
        try{
            const response= await axios.get(
                `${API_BASE_URL}/book/${id}`
            );
            setBook(response.data);
            
        }
        catch(error){
            console.log(error);
        }
    }

    const getAllBooks = async () => {

    try {

        const response = await axios.get(
            `${API_BASE_URL}/books`
        );

        setSimilarBooks(response.data);

    }
    catch (error) {

        console.log(error);

    }

};

const filteredSimilarBooks = similarBooks
    .filter((item) =>

        item.categoryId === book?.categoryId &&

        item.bookId !== book?.bookId

    )
    .slice(0, 4);

    const loadWishlistStatus = async () => {
        try {
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            if (loggedInUser && loggedInUser.userId) {
                const res = await axios.get(`${API_BASE_URL}/wishlist/${loggedInUser.userId}`);
                const found = (res.data || []).find((item) => Number(item.bookId) === Number(id));
                setWishlistItem(found || null);
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(()=> {
        getBook();
        getAllBooks();
        loadWishlistStatus();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    },[id])

    const addToCart = async () => {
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
                    bookId: book.bookId
                }
            );

            toast.success(response.data?.message || "Book added to cart successfully!");
        }
        catch(error){
            console.log(error);
            toast.error("Unable to add book to cart");
        }
    };

    const toggleWishlist = async () => {
        try {
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            if (!loggedInUser || !loggedInUser.userId) {
                toast.warning("Please login to manage your wishlist");
                navigate("/login");
                return;
            }

            if (wishlistItem) {
                await axios.post(`${API_BASE_URL}/wishlist/remove/${wishlistItem.wishlistId}`);
                setWishlistItem(null);
                toast.success("Book removed from your wishlist");
            } else {
                const response = await axios.post(`${API_BASE_URL}/wishlist/add`, {
                    userId: loggedInUser.userId,
                    bookId: book.bookId
                });
                await loadWishlistStatus();
                toast.success(response.data?.message || "Book added to your wishlist");
            }
        }
        catch (error) {
            console.log(error);
            toast.error("Unable to update wishlist");
        }
    };
    

    if(!book){

        return <MysticalLoader fullPage text="Unfurling book details..." />;

    }
    
    return(


<div className="book-details-page d-flex">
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
<SearchBar />



<div class="container-fluid py-4">


<nav>

<ol className="breadcrumb">

<li className="breadcrumb-item">

<Link to="/user">

Home

</Link>

</li>

<li className="breadcrumb-item">

<Link to="/bookcatalog">

Books

</Link>

</li>

<li className="breadcrumb-item active">{book.title}</li>

</ol>

</nav>

<div class="row g-4">



<div class="col-lg-3">

<div class="book-preview-card">

<div class="book-cover">

<img src={book.imageUrl} alt={book.title}
     class="img-fluid" />

</div>

<div class="price-card">

₹ {book.price}

</div>

<button class="btn add-cart-btn w-100" onClick={addToCart}>

<i class="bi bi-cart"></i>

Add to Cart

</button>

<button className={`btn wishlist-btn w-100 mt-3 ${isWishlisted ? "wishlisted" : ""}`} onClick={toggleWishlist}>

<i className={`bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}`}></i>

{isWishlisted ? "Wishlisted" : "Wishlist"}

</button>

<button class="btn review-btn w-100 mt-3">

<i class="bi bi-star"></i>

Review

</button>

</div>

</div>


<div class="col-lg-9">


<div class="book-detail-card">

<div class="d-flex justify-content-between">

<div>

<small class="book-id">

Book {book.title}

</small>

<h1 class="book-title">

{book.title}

</h1>

<h4 class="author-name">

{book.author}

<i class="bi bi-patch-check-fill text-primary"></i>

</h4>

</div>

<button
    type="button"
    className="btn share-btn"
    onClick={() => {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).catch(() => {});
        } else {
            const el = document.createElement("textarea");
            el.value = url;
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);
        }
        toast.success("Link copied!");
    }}
    title="Copy book link"
>

<i className="bi bi-share me-1"></i>

Share

</button>

</div>


<div class="rating-section mt-4">

<div class="stars">

<i class="bi bi-star-fill"></i>

<i class="bi bi-star-fill"></i>

<i class="bi bi-star-fill"></i>

<i class="bi bi-star-fill"></i>

<i class="bi bi-star-half"></i>

</div>

<h2>

3.99

</h2>

<span>

759,292 Ratings

</span>

<span>

120,649 Reviews

</span>

</div>



<div class="award-section mt-3">

<span class="award-badge">

Goodreads Choice Award

</span>

<span class="award-text">

Nominee for Readers' Favorite Romance (2024)

</span>

</div>



<div class="description mt-4">

<p>

{book.description}



</p>

<button
    type="button"
    className="btn p-0 border-0 bg-transparent show-more"
    onClick={() => setShowSimilar((prev) => !prev)}
>

{showSimilar ? "Show Less" : "Show More Like This"}

<i className={`bi ${showSimilar ? "bi-chevron-up" : "bi-chevron-down"} ms-1`}></i>

</button>

</div>



{book.categoryName && (
<span className="genre-chip">
    {book.categoryName}
</span>
)}

</div>



{showSimilar && (
<div className="row g-4 mt-2">

    {

        filteredSimilarBooks.map((item) => (

            <div
                className="col-lg-3 col-md-6"
                key={item.bookId}
            >

                <div className="similar-book-card">

                    <img
                        src={item.imageUrl}
                        alt={item.title}
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/book/${item.bookId}`)}
                    />

                    <h5>

                        {item.title}

                    </h5>

                    <p>

                        {item.author}

                    </p>

                    <div className="price-row">

                        <span>

                            ₹{item.price}

                        </span>

                        <button
                            className="view-btn"
                            onClick={() => navigate(`/book/${item.bookId}`)}
                        >

                            View

                        </button>

                    </div>

                </div>

            </div>

        ))

    }

</div>
)}

</div>

</div>
</div>
<Footer />
</div>
</div>

    )
}

export default BookDetails;