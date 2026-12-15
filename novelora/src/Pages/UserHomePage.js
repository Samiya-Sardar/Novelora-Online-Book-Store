import '../assets/Css/UserHomePage.css';
import { API_BASE_URL } from "../config/api";
import hero1Img from '../assets/Images/hero1.jpg';
import hero2Img from '../assets/Images/hero2.jpg';
import hero3Img from '../assets/Images/hero3.jpg';
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import UserSideBar from '../Components/UserSideBar';
import SearchBar from '../Components/SearchBar';
import Footer from '../Components/Footer';
import { toast } from 'react-toastify';

function UserHomePage (){
     const [isSidebarOpen, setIsSidebarOpen] = useState(true);
     const [book, setBook]= useState(null);
    const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
        const navigate=useNavigate();
    const sliderRef = useRef(null);
    const [books,setBooks]=useState([]);
    const [wishlistItems, setWishlistItems] = useState([]);
    const wishlistBookIds = wishlistItems.map((item) => Number(item.bookId));
    const [activeSlide, setActiveSlide] = useState(0);
    const [isHeroPaused, setIsHeroPaused] = useState(false);
    const heroTouchStartX = useRef(null);

    const heroSlides = [
        {
            eyebrow: "BEYOND PAGES, BEYOND TIME",
            titleLine1: "Timeless Stories.",
            titleLine2: "Infinite",
            highlight: "Imagination.",
            subtitle: "Discover books that inspire, entertain and stay with you forever.",
            cta: "Explore Now →",
            image: hero1Img,
            alt: "Ornate indigo and gold hardcover books"
        },
        {
            eyebrow: "CURATED FOR EVERY READER",
            titleLine1: "Read Deeply.",
            titleLine2: "Dream",
            highlight: "Boundlessly.",
            subtitle: "Explore handpicked fiction, fantasy, and collector editions crafted to stay on your shelf.",
            cta: "Shop Now →",
            image: hero2Img,
            alt: "Open hardcover book with golden stars and celadon light"
        },
        {
            eyebrow: "LIMITED & COLLECTOR EDITIONS",
            titleLine1: "Every Book",
            titleLine2: "Holds A",
            highlight: "Universe.",
            subtitle: "From sprayed-edge hardbacks to bestselling paperbacks, find your next favourite story.",
            cta: "Browse Catalog →",
            image: hero3Img,
            alt: "Stack of collector edition books with sprayed edges"
        }
    ];

    useEffect(() => {
        if (isHeroPaused) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % heroSlides.length);
        }, 8000);
        return () => clearInterval(timer);
    }, [heroSlides.length, isHeroPaused]);

    const getWishlistIds = async () => {
        try {
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            if (!loggedInUser || !loggedInUser.userId) return;
            const response = await axios.get(`${API_BASE_URL}/wishlist/${loggedInUser.userId}`);
            setWishlistItems(response.data || []);
        } catch (error) {
            console.log(error);
        }
    };
    const getBooks= async ()=>{
        try{
            const response= await axios.get(`${API_BASE_URL}/books`)
            setBooks(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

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

const toggleWishlist = async (bookId) => {
    try {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        if (!loggedInUser || !loggedInUser.userId) {
            toast.warning("Please login to manage your wishlist");
            navigate("/login");
            return;
        }

        const existing = wishlistItems.find((item) => Number(item.bookId) === Number(bookId));
        if (existing) {
            await axios.post(`${API_BASE_URL}/wishlist/remove/${existing.wishlistId}`);
            setWishlistItems((prev) => prev.filter((item) => Number(item.bookId) !== Number(bookId)));
            toast.success("Book removed from your wishlist");
        } else {
            const response = await axios.post(`${API_BASE_URL}/wishlist/add`, {
                userId: loggedInUser.userId,
                bookId: bookId
            });
            await getWishlistIds();
            toast.success(response.data?.message || "Book added to your wishlist");
        }
    }
    catch (error) {
        console.log(error);
        toast.error("Unable to update wishlist");
    }
};

    useEffect(()=>{
        getBooks();
        getWishlistIds();
    },[])

    const latestBooks = [...books]
    .sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt))
    .slice(0,8);

    const scrollRight = () => {
        if (sliderRef.current) {
            sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
        }
    };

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
    <div
        id="heroCarousel"
        className="novelora-hero-carousel"
        onMouseEnter={() => setIsHeroPaused(true)}
        onMouseLeave={() => setIsHeroPaused(false)}
        onTouchStart={(e) => {
            heroTouchStartX.current = e.touches[0].clientX;
            setIsHeroPaused(true);
        }}
        onTouchEnd={(e) => {
            if (heroTouchStartX.current !== null) {
                const deltaX = e.changedTouches[0].clientX - heroTouchStartX.current;
                if (deltaX > 45) {
                    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
                } else if (deltaX < -45) {
                    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
                }
            }
            heroTouchStartX.current = null;
            setIsHeroPaused(false);
        }}
    >

        <div className="novelora-hero-indicators">
            {heroSlides.map((_, idx) => (
                <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    className={activeSlide === idx ? "active" : ""}
                    onClick={() => setActiveSlide(idx)}
                ></button>
            ))}
        </div>

        <div
            className="novelora-hero-track"
            style={{
                transform: `translateX(-${activeSlide * 100}%)`
            }}
        >
            {heroSlides.map((slide) => (
                <div
                    key={slide.eyebrow}
                    className="novelora-hero-slide"
                >
                    <div className="hero-banner">
                        <div className="hero-text">
                            <small>{slide.eyebrow}</small>
                            <h1>
                                {slide.titleLine1}
                                <br />
                                {slide.titleLine2} <span>{slide.highlight}</span>
                            </h1>
                            <p>{slide.subtitle}</p>

                            <button
                                type="button"
                                className="explore-btn"
                                onClick={() => navigate('/bookcatalog')}
                            >
                                {slide.cta}
                            </button>
                        </div>

                        <div className="hero-image">
                            <img
                                src={slide.image}
                                className="img-fluid"
                                alt={slide.alt}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>

        <button
            className="novelora-hero-arrow novelora-hero-prev"
            type="button"
            aria-label="Previous slide"
            onClick={() => setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
        >
            <i className="bi bi-chevron-left"></i>
        </button>

        <button
            className="novelora-hero-arrow novelora-hero-next"
            type="button"
            aria-label="Next slide"
            onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
        >
            <i className="bi bi-chevron-right"></i>
        </button>

    </div>

</div>

<div className="container-fluid mt-4">
    <div className="row g-3">
        {[
            { name: "Fiction", icon: "bi-book" },
            { name: "Non-Fiction", icon: "bi-journal-text" },
            { name: "Mystery", icon: "bi-search" },
            { name: "Fantasy", icon: "bi-stars" },
            { name: "Romance", icon: "bi-heart" },
            { name: "Children's", icon: "bi-person-arms-up" },
            { name: "Self Help", icon: "bi-flower1" },
            { name: "Thriller", icon: "bi-emoji-astonished-fill" }
        ].map((cat) => (
            <div className="col-lg col-md-3 col-6" key={cat.name}>
                <div
                    className="category-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(`/bookcatalog?category=${encodeURIComponent(cat.name)}`)}
                    onKeyDown={(e) => e.key === "Enter" && navigate(`/bookcatalog?category=${encodeURIComponent(cat.name)}`)}
                >
                    <i className={`bi ${cat.icon}`}></i>
                    <p>{cat.name}</p>
                </div>
            </div>
        ))}
    </div>

</div>
<div className="container-fluid mt-5">

    <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="section-title">New Arrivals</h2>

        <Link to="/bookcatalog" className="view-all">
            View All <i className="bi bi-arrow-right"></i>
        </Link>

    </div>

   <div className="book-slider-wrapper">
   <div className="book-slider" ref={sliderRef}>

{
latestBooks.map((book)=>(

<div
className="book-card"
key={book.bookId}
>

<div className="book-img" onClick={() => navigate(`/book/${book.bookId}`)}>

<img
src={book.imageUrl}
alt={book.title}
/>

<button
    className={`wishlist ${wishlistBookIds.includes(Number(book.bookId)) ? "wishlisted" : ""}`}
    onClick={(e) => {
        e.stopPropagation();
        toggleWishlist(book.bookId);
    }}
    title={wishlistBookIds.includes(Number(book.bookId)) ? "Remove from Wishlist" : "Add to Wishlist"}
>
<i className={`bi ${wishlistBookIds.includes(Number(book.bookId)) ? "bi-heart-fill" : "bi-heart"}`}></i>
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

   <button
       type="button"
       className="slider-scroll-btn"
       onClick={scrollRight}
       aria-label="Scroll books right"
       title="Scroll Right"
   >
       <i className="bi bi-arrow-right"></i>
   </button>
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

    <Footer />
</div>
</div>
</div>


    );

}

export default UserHomePage;