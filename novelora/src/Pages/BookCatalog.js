import "../assets/Css/BookCatalog.css";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function BookCatalog() {
    const [books, setBooks] = useState([]);
    const [search,setSearch]=useState("");
    const [categories,setCategories]=useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");
    const navigate = useNavigate();
    const totalBooks=books.length;
    const getCategories = async () => {

    try {

        const response = await axios.get(
            "http://localhost:8080/categories"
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
            "http://localhost:8080/books"
        );

        setBooks(response.data);

    }
    catch(error){

        console.log(error);

    }

};

const addToCart = async (bookId) => {

    try{

        const loggedInUser = JSON.parse(
            localStorage.getItem("user")
        );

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

        toast.error("Unable to add book");

    }

};

const filteredBooks = books.filter((book) => {

    const matchesCategory =
        selectedCategory === "" ||
        book.categoryId === Number(selectedCategory);

    const keyword = search.toLowerCase();

    const matchesSearch =

        book.title.toLowerCase().includes(keyword) ||

        book.author.toLowerCase().includes(keyword) ||

        book.publisher.toLowerCase().includes(keyword) ||


        book.language.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;

});

useEffect(()=>{

    getBooks();
    getCategories();

},[]);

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

                            

                            </div>

                        </div>

                        {/* Books */}

                       <div className="row g-4 mt-2">

{

filteredBooks.map((book)=>(

<div
className="col-lg-4 col-md-6"
key={book.bookId}
>

<div className="catalog-book-card">

<div className="catalog-book-image">

<img
src={book.imageUrl}
alt={book.title}
/>

<button className="wishlist-button">

<i className="bi bi-heart"></i>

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

                </div>

            </div>

        </div>

    );

}

export default BookCatalog;