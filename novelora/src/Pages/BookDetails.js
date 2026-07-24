import '../assets/Css/BookDetails.css'
import { useParams } from "react-router-dom";
import axios from 'axios';
import { useEffect, useState } from "react";
import SearchBar from '../Components/SearchBar';
import UserSideBar from '../Components/UserSideBar';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function BookDetails (){
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate=useNavigate();
    const [similarBooks,setSimilarBooks]=useState([]);
    const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
    const { id } = useParams();
    const [book, setBook]= useState(null);

    const getBook= async ()=>{
        try{
            const response= await axios.get(
                `http://localhost:8080/book/${id}`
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
            "http://localhost:8080/books"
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

    useEffect(()=> {
        getBook();
        getAllBooks();
    },[id])

    const addToCart = async () => {

    try {

        const loggedInUser = JSON.parse(localStorage.getItem("user"));

        const response = await axios.post(
            "http://localhost:8080/addtocart",
            {
                userId: loggedInUser.userId,
                bookId: book.bookId
            }
        );

        toast.success(response.data.message);

    }
    catch(error){

        console.log(error);

        toast.error("Unable to add book to cart");

    }

};
    

    if(!book){

    return <h3 className="text-center mt-5">Loading...</h3>;

        }
    
    return(


<div class="d-flex">
     <UserSideBar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="books"
    />
   <div
    className={
        isSidebarOpen
            ? "main-content flex-grow-1"
            : "main-content flex-grow-1 expanded"
    }
>
<SearchBar />



<div class="container-fluid py-4">


<nav>

<ol class="breadcrumb">

<li class="breadcrumb-item">

<a href="#">

Home

</a>

</li>

<li class="breadcrumb-item">

<a href="#">

Books

</a>

</li>

<li class="breadcrumb-item active">{book.title}</li>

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

<button class="btn wishlist-btn w-100 mt-3">

<i class="bi bi-heart"></i>

Wishlist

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

<button class="btn share-btn">

<i class="bi bi-share"></i>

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

<a href="#" class="show-more">

Show More

<i class="bi bi-chevron-down"></i>

</a>

</div>



<span className="genre-chip">
    {book.categoryName}
</span>

</div>



<div className="row g-4">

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

</div>

</div>
</div>
</div>
</div>

    )
}

export default BookDetails;