import '../assets/Css/ManageBook.css';
import { API_BASE_URL } from "../config/api";
import Sidebar from '../Components/SideBar';
import SearchBar from '../Components/SearchBar';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

function ManageBooks () {
    const [selectedCategory, setSelectedCategory]= useState("");

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
     const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    }
    const [categories,setCategories]=useState([]);
    useEffect(()=>{
        getCategories();
        getBooks();
    },[]);

    const getCategories = async()=>{
        try{
            const response=await axios.get(`${API_BASE_URL}/categories`);
            setCategories(response.data);
        }
        catch(error){
            console.log(error);
        }
    }
    const[books,setBooks] = useState([]);
    const getBooks = async()=>{
        try{
            const response = await axios.get(`${API_BASE_URL}/books`);
            setBooks(response.data);
            console.log(response.data);
        }
        catch(error){
            console.log(error);
        }
    }

    const filterBooks = selectedCategory ===""? books : books.filter((book)=>book.categoryId===Number(selectedCategory))
    const [showEditModal,setShowEditModal]=useState(false);
    const [editbook,setEditBook]=useState({
        bookId: "",
        title: "",
        author: "",
        publicationYear: "",
        publisher: "",
        language : "",
        description: "",
        price : "",
        imageUrl : "",
        categoryId : "",
        bookTypeId : 1,
        stockQuantity: "",

    });
    const openModal =(book)=>{
        setEditBook({
            bookId : book.bookId,
            title : book.title,
            author: book.author,
            publisher: book.publisher,
            publicationYear:book.publicationYear,
            language:book.language,
            description:book.description,
            categoryId:book.categoryId,
            bookTypeId:book.bookTypeId || 1,
            imageUrl:book.imageUrl,
            price:book.price,
            stockQuantity:book.stockQuantity
        });
        setShowEditModal(true);
    }

    const updateBook = async () =>{
        try{
            const response = await axios.post(`${API_BASE_URL}/updatebook`,editbook);
            if (response.data ==="Book updates successfully"){
                await getBooks();
                setShowEditModal(false);
                toast.success("Book Updated!");
            }
            else{
                toast.error(response.data);
            }
        }
        catch(error){
            console.log(error);
            toast.error("Something Went Wrong!");
        }
    }

    const deleteBook = async (bookId) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await axios.post(
            `${API_BASE_URL}/deletebook`,
            {
                bookId: bookId
            }
        );

        if (response.data === "Book deleted successfully!") {

            toast.success(response.data);

            await getBooks();

        }

        else {

            toast.error(response.data);

        }

    }

    catch (error) {

        console.log(error);

        toast.error("Something went wrong!");

    }

}
    
    
    return(
       <div className="d-flex">

                <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="book"
    />
   <div
    className={
        isSidebarOpen
            ? "main-content flex-grow-1"
            : "main-content flex-grow-1 expanded"
    }
>
<SearchBar />

<div className="container-fluid py-4">

<div className="d-flex justify-content-between align-items-center mb-4">

<div>

<h2 className="page-title">

Manage Books

</h2>

</div>

<div className="d-flex gap-3">

<Link to="/addbook"><button className="btn add-book-btn">

<i className="bi bi-plus-lg"></i>

Add New Book

</button> </Link>

 <select className="form-select category-filter" value={selectedCategory} onChange={(e)=> setSelectedCategory(e.target.value)}>
        <option value="">All Categories</option>
        {
            categories.map((category)=>(
                <option key={category.categoryId}
                value={category.categoryId}>
                    {category.categoryName}
                </option>
            ))
        }
        </select>

</div>

</div>



<div className="row g-4">
{
    filterBooks.map((book) => (

        <div
            className="col-xl-3 col-lg-4 col-md-6"
            key={book.bookId}
        >

            <div className="book-card">

                <div className="book-image">

                    <img
                        src={book.imageUrl}
                        className="img-fluid"
                        alt={book.title}
                    />

                </div>

                <div className="book-details">

                    <h5>

                        {book.title}

                    </h5>

                    <p>

                        {book.author}

                    </p>

                    <div className="price-stock">

                        <span>

                            ₹{book.price}

                        </span>

                        <small>

                            Qty : {book.stockQuantity}

                        </small>

                    </div>

                    <div className="book-actions">

                        <button className="edit-btn" onClick={()=> openModal(book)}>

                            <i className="bi bi-pencil"></i>

                        </button>

                        <button className="delete-btn" onClick={() => deleteBook(book.bookId)}>

    <i className="bi bi-trash"></i>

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
{
                showEditModal && (
                    <div className='modal fade show'
                    style={{display:"block", backgroundColor:"rgba(243, 229, 229, 0.5)"}}>
                    <div className='modal-dialog modal-xl'>
                        <div className='modal-content'>
                            <div className='modal-header'>
                                <h3>Edit Book</h3>
                                <button className='btn-close' onClick={()=> setShowEditModal(false)}></button>
                                </div>
                                <div className='modal-body'>
                                    <div className='row'>
                                        <div className='col-md-6 mb-3'>
                                            <label>Book Title</label>
                                            <input className='form-control' value={editbook.title}
                                            onChange={(e)=> setEditBook({...editbook,title:e.target.value})}/>
                                        </div>
                                        <div className='col-md-6 mb-3'>
                                            <label>Author</label>
                                            <input className='form-control' value={editbook.author}
                                            onChange={(e)=> setEditBook({...editbook,author:e.target.value})} />
                                        </div>
                                        <div className='col-md-6 mb-3'>
                                            <label>Category</label>
                                            <select className='form-select' value={editbook.categoryId} onChange={(e)=> setEditBook({...editbook,categoryId:e.target.value})}>
                                                {
                                                    categories.map(category=>(
                                                        <option key={category.categoryId} value={category.categoryId}>{category.categoryName}</option>
                                                    ))
                                                }
                                            </select>
                                            </div>
                                        <div className='col-md-6 mb-3'>
                                            <label>Book Type</label>
                                            <select
                                                className='form-select'
                                                value={editbook.bookTypeId || 1}
                                                onChange={(e) => setEditBook({ ...editbook, bookTypeId: Number(e.target.value) })}
                                            >
                                                <option value={1}>PaperBack</option>
                                                <option value={2}>HardBack</option>
                                                <option value={3}>Limited Edition</option>
                                                <option value={4}>Sprayed Edges</option>
                                            </select>
                                        </div>
                                            <div className='col-md-6 mb-3'>
                                            <label>Publisher</label>
                                            <input className='form-control' value={editbook.publisher}
                                            onChange={(e)=> setEditBook({...editbook,publisher:e.target.value})}/>
                                            </div>

                                                <div className='col-md-6 mb-3'>
                                            <label>Year Of Publish</label>
                                            <input className='form-control' value={editbook.publicationYear}
                                            onChange={(e)=> setEditBook({...editbook,publicationYear:e.target.value})}/>
                                        </div>

                                        <div className='col-md-6 mb-3'>
                                            <label>Language</label>
                                            <input className='form-control' value={editbook.language}
                                            onChange={(e)=> setEditBook({...editbook,language:e.target.value})}/>
                                        </div>

                                        <div className='col-md-6 mb-3'>
                                            <label>Description</label>
                                            <textarea className='form-control' value={editbook.description}
                                            onChange={(e)=> setEditBook({...editbook,description:e.target.value})}/>
                                        </div>

                                        <div className='col-md-6 mb-3'>
                                            <label>Price</label>
                                            <input type="number" className='form-control' value={editbook.price}
                                            onChange={(e)=> setEditBook({...editbook,price:e.target.value})}/>
                                        </div>

                                        <div className='col-md-6 mb-3'>
                                            <label>Stock</label>
                                            <input type="number" className='form-control' value={editbook.stockQuantity}
                                            onChange={(e)=> setEditBook({...editbook,stockQuantity:e.target.value})}/>
                                        </div>

                                        <div className='col-md-6 mb-3'>
                                            <label>Image URL</label>
                                            <input className='form-control' value={editbook.imageUrl}
                                            onChange={(e)=> setEditBook({...editbook,imageUrl:e.target.value})}/>
                                        </div>

                                        </div>
                                    </div>
                                    <div className='modal-footer'>
                                        <button className='btn btn-secondary' onClick={()=>setShowEditModal(false)}>Cancel</button>
                                        <button className='btn btn-primary' onClick={updateBook}>Update</button>
                                    </div>
                                    </div>
                                    </div>
                                    </div>
                                    

                )
            }



</div>


    );
}

export default ManageBooks;