import '../assets/Css/UserHomePage.css';
import '../assets/Images/img1.jpeg';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import UserSideBar from '../Components/UserSideBar';
import SearchBar from '../Components/SearchBar';
import { toast } from 'react-toastify';

function UserHomePage (){
     const [isSidebarOpen, setIsSidebarOpen] = useState(true);
     const [book, setBook]= useState(null);
    const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
        const navigate=useNavigate();
    const [books,setBooks]=useState([]);
    const getBooks= async ()=>{
        try{
            const response= await axios.get("http://localhost:8080/books")
            setBooks(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

const addToCart = async (bookId) => {

    try {

        const loggedInUser = JSON.parse(localStorage.getItem("user"));

        const response = await axios.post(
            "http://localhost:8080/addtocart",
            {
                userId: loggedInUser.userId,
                bookId: bookId
            }
        );

        toast.success(response.data.message);

    }
    catch(error){

        console.log(error);

        toast.error("Unable to add book to cart");

    }

};

    useEffect(()=>{
        getBooks();
    },[])

    const latestBooks = [...books]
    .sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
    .slice(0,6);

    return(
        <div className='user-home-page'>
<div className="d-flex">
     <UserSideBar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="home"
    />
   <div
    className={
        isSidebarOpen
            ? "main-content flex-grow-1"
            : "main-content flex-grow-1 expand"
    }
>
<SearchBar />
    <div  id="main">
        
        <div className="container-fluid mt-4">

           <div className="container-fluid mt-4">
    <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">


        <div className="carousel-indicators">

            <button type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide-to="0"
                className="active"></button>

            <button type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide-to="1"></button>

            <button type="button"
                data-bs-target="#heroCarousel"
                data-bs-slide-to="2"></button>

        </div>

        <div className="carousel-inner">
            <div className="carousel-item active">
                <div className="hero-banner">
                    <div className="hero-text">
                        <small>BEYOND PAGES, BEYOND TIME</small>
                        <h1>
                            Timeless Stories.
                            <br />
                            Infinite <span>Imagination.</span>
                        </h1>
                        <p>
                            Discover books that inspire,
                            entertain and stay with you forever.
                        </p>

                        <button className="explore-btn">
                            Explore Now →
                        </button>

                    </div>

                    <div className="hero-image">

                        <img src="/img1.jpeg"
                            className="img-fluid"
                            alt="Books" />

                    </div>

                </div>

            </div>

            <div className="carousel-item">

                <div className="hero-banner">

                    <div className="hero-text">

                        <small>DISCOVER NEW WORLDS</small>

                        <h1>
                            Read.
                            <br />
                            Dream.
                            <br />
                            Explore.
                        </h1>

                        <p>
                            Thousands of books from every genre.
                        </p>

                        <button className="explore-btn">
                            Shop Now →
                        </button>

                    </div>

                    <div className="hero-image">

                        <img src="images/banner2.png"
                            className="img-fluid"
                            alt="Books" />

                    </div>

                </div>

            </div>

         

            <div className="carousel-item">

                <div className="hero-banner">

                    <div className="hero-text">

                        <small>BEST SELLERS</small>

                        <h1>
                            Every Book
                            <br />
                            Has A Story
                        </h1>

                        <p>
                            Find your next favourite book.
                        </p>

                        <button className="explore-btn">
                            Browse →
                        </button>

                    </div>

                    <div className="hero-image">

                        <img src="images/banner3.png"
                            className="img-fluid"
                            alt="Books" />

                    </div>

                </div>

            </div>

        </div>

        <button className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev">

            <span className="carousel-control-prev-icon"></span>

        </button>

        <button className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next">

            <span className="carousel-control-next-icon"></span>

        </button>

    </div>

</div>
        </div>

<div className="container-fluid mt-4">
    <div className="row g-3">
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-book"></i>
                <p>Fiction</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-journal-text"></i>
                <p>Non-Fiction</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-search"></i>
                <p>Mystery</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-stars"></i>
                <p>Fantasy</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-heart"></i>
                <p>Romance</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i class="bi bi-person-arms-up"></i>
                <p>Children's</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-flower1"></i>
                <p>Self Help</p>
            </div>
        </div>
        <div className="col-lg col-md-3 col-6">
            <div className="category-card">
                <i className="bi bi-emoji-astonished-fill"></i>
                <p>Thriller</p>
            </div>
        </div>
    </div>

</div>
<div className="container-fluid mt-5">

    <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="section-title">New Arrivals</h2>

        <a href="#" className="view-all">
            View All <i className="bi bi-arrow-right"></i>
        </a>

    </div>

   <div className="book-slider">

{
latestBooks.map((book)=>(

<div
className="book-card"
key={book.bookId}
>

<div className="book-img">

<img
src={book.imageUrl}
alt={book.title}
/>

<button className="wishlist">

<i className="bi bi-heart"></i>

</button>

</div>

<div className="book-body">

<h6>

{book.title}

</h6>

<small>

{book.author}

</small>

<div className="price-row">

    <span>₹{book.price}</span>

    <div className="book-buttons">

        <button className="view-btn"    onClick={() => navigate(`/book/${book.bookId}`)}>

            <i className="bi bi-eye"></i>

        </button>

        <button className="cart-btn"  onClick={() => addToCart(book.bookId)}>

            <i className="bi bi-cart"></i>

        </button>

    </div>

</div>

</div>

</div>

))
}

</div>

</div>

<section className="features-section mt-5">

    <div className="container">

        <div className="row text-center">

            <div className="col-lg-3 col-md-6 mb-4">

                <div className="feature-box">

                    <div className="feature-icon">
                        <i className="bi bi-truck"></i>
                    </div>

                    <h5>Free Delivery</h5>

                    <p>Free shipping on all orders above ₹499.</p>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <div className="feature-box">

                    <div className="feature-icon">
                        <i className="bi bi-arrow-repeat"></i>
                    </div>

                    <h5>Easy Returns</h5>

                    <p>7-day hassle-free return policy.</p>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <div className="feature-box">

                    <div className="feature-icon">
                        <i className="bi bi-shield-check"></i>
                    </div>

                    <h5>Secure Payment</h5>

                    <p>100% secure payment gateway.</p>

                </div>

            </div>

            <div className="col-lg-3 col-md-6 mb-4">

                <div className="feature-box">

                    <div className="feature-icon">
                        <i className="bi bi-headset"></i>
                    </div>

                    <h5>24/7 Support</h5>

                    <p>Our team is always ready to help.</p>

                </div>

            </div>

        </div>

    </div>

</section>
    </div>


<footer className="footer">

    <div className="container">

        <div className="row gy-4">

    

            <div className="col-lg-4">

                <h2 className="footer-logo">
                    NOVELORA
                </h2>

                <p className="footer-text">
                    Beyond pages, beyond time. Discover bestselling books,
                    timeless classNameics and stories that inspire readers around
                    the world.
                </p>

                <div className="social-links">

                    <a href="#"><i className="bi bi-facebook"></i></a>
                    <a href="#"><i className="bi bi-instagram"></i></a>
                    <a href="#"><i className="bi bi-twitter-x"></i></a>
                    <a href="#"><i className="bi bi-youtube"></i></a>

                </div>

            </div>

    

            <div className="col-lg-2 col-md-6">

                <h5>Quick Links</h5>

                <ul className="footer-links">

                    <li><a href="#">Home</a></li>
                    <li><a href="#">Books</a></li>
                    <li><a href="#">Authors</a></li>
                    <li><a href="#">Categories</a></li>

                </ul>

            </div>

        

            <div className="col-lg-3 col-md-6">

                <h5>Support</h5>

                <ul className="footer-links">

                    <li><a href="#">Help Center</a></li>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Terms & Conditions</a></li>

                </ul>

            </div>

         

            <div className="col-lg-3">

                <h5>Newsletter</h5>

                <p className="footer-text">
                    Subscribe for new releases and exclusive offers.
                </p>

                <form className="newsletter">

                    <input
                        type="email"
                        placeholder="Enter your email" />

                    <button type="submit">
                        Subscribe
                    </button>

                </form>

            </div>

        </div>

        <hr />

        <div className="footer-bottom">

            <p>
                © 2026 <strong>Novelora</strong>. All Rights Reserved.
            </p>

            <div>

                <a href="#">Privacy</a>

                <a href="#">Terms</a>

                <a href="#">Cookies</a>

            </div>

        </div>

    </div>

</footer>
</div>
</div>
</div>


    );

}

export default UserHomePage;