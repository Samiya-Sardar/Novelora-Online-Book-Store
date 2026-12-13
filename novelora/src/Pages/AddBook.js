import '../assets/Css/AddBook.css';
import { API_BASE_URL } from "../config/api";
import SearchBar from '../Components/SearchBar';
import Sidebar from '../Components/SideBar';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddBook (){
          const [isSidebarOpen, setIsSidebarOpen] = useState(true);
          const[categories,setCategories]= useState([]);
          const[bookTypes, setBookTypes] = useState([
            { bookTypeId: 1, bookTypeName: "PaperBack" },
            { bookTypeId: 2, bookTypeName: "HardBack" },
            { bookTypeId: 3, bookTypeName: "Limited Edition" },
            { bookTypeId: 4, bookTypeName: "Sprayed Edges" }
          ]);
          useEffect(()=>{
            getCategories();
            axios.get(`${API_BASE_URL}/book-types`)
              .then((res) => {
                if (Array.isArray(res.data) && res.data.length > 0) {
                  setBookTypes(res.data);
                }
              })
              .catch(() => {});
          },[]);
          const getCategories = async()=>{
            try{
                const response= await axios.get(`${API_BASE_URL}/categories`);
                setCategories(response.data);

            }
            catch(error){
                console.log(error);
            }
          }
          const[book,setBook]= useState({
            title: "",
            author:"",
            description:"",
            categoryId:"",
            bookTypeId: 1,
            publisher:"",
            language:"",
            publicationYear:"",
            imageUrl:"",
            price:"",
            stockQuantity:""
          });
    const addBook = async (e)=>{
        e.preventDefault();
        if(
            !book.title ||
            !book.author ||
            !book.description ||
            !book.publisher ||
            !book.publicationYear ||
            !book.price ||
            !book.stockQuantity ||
            !book.language ||
            !book.imageUrl ||
            !book.categoryId

        )
        {
            toast.warning("Please fill all the details!");
            return;
        }
        try{
            const response= await axios.post(`${API_BASE_URL}/addbook`,book);
            toast.success("Book Added Successfully!!")
            if(response.data==="Book Added Successfully"){
                
                console.log(book);
                setBook({
                    title : "",
                    author: "",
                    description : "",
                    publisher: "",
                    publishingYear: "",
                    price : "",
                    stockQuantity : "",
                    imageUrl: "",
                    language: "",
                    categoryId: "",

                });
            }
        }
        catch(error){
            console.log(error);
            toast.error("Something went wrong!");
        }
    }
                  
    const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
    return(
        

<div className="d-flex">
                <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="addbook"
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
    <div className="page-header">
        <h2>Add New Book</h2>
        <p>Fill in the details below to add a new book to your bookstore.</p>
</div>

<div className="form-card">

    <form onSubmit={addBook}>
        <div className="row">
            <div className="col-md-6 mb-4">
                <label className="form-label">Book Title</label>

                <input type="text"className="form-control"placeholder="Enter Book Title"
                value={book.title}
                onChange={(e)=> setBook({...book,title:e.target.value})} />
        </div>



        <div className="col-md-6 mb-4">
            <label className="form-label">Author</label>
                <input type="text" className="form-control"placeholder="Enter Author Name" 
                value={book.author}
                onChange={(e)=> setBook({...book,author:e.target.value})}/>
        </div>

        <div className="col-md-6 mb-4">
            <label className="form-label">Category</label>
        <select className="form-select"
        value={book.categoryId}
        onChange={(e)=> setBook({...book,categoryId:e.target.value})}>
        <option value="">Select Category</option>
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

<div className="col-md-6 mb-4">
<label className="form-label">Book Type</label>
<select
    className="form-select"
    value={book.bookTypeId}
    onChange={(e) => setBook({ ...book, bookTypeId: Number(e.target.value) })}
>
    {bookTypes.map((bt) => (
        <option key={bt.bookTypeId} value={bt.bookTypeId}>
            {bt.bookTypeName}
        </option>
    ))}
</select>
</div>



<div className="col-md-6 mb-4">
<label className="form-label">Publisher</label>
<input
type="text"
className="form-control"
placeholder="Enter Publisher Name" 
value={book.publisher}
onChange={(e)=> setBook({...book,publisher:e.target.value})}/>
</div>


<div className="col-md-6 mb-4">
    <label className="form-label">Publication Year</label>
<input
type="number"
className="form-control"
min="1900"
max="2100"
placeholder="2025" 
value={book.publicationYear}
onChange={(e)=> setBook({...book,publicationYear:e.target.value})}/>
</div>


<div className="col-md-6 mb-4">

<label className="form-label">Language</label>
        <input
        type="text"
        className="form-control"
        placeholder="English"
        value={book.language}
        onChange={(e)=> setBook({...book,language:e.target.value})} />
        </div>


<div className="col-12 mb-4">

    <label className="form-label">

        Description

    </label>

    <textarea
        className="form-control"
        rows="5"
        placeholder="Write a short description about the book..."
        value={book.description}
        onChange={(e)=> setBook({...book,description:e.target.value})}></textarea>

</div>
<div className="col-md-6 mb-4">

    <label className="form-label">

        Price (₹)

    </label>

    <input
        type="number"
        className="form-control"
        placeholder="499.00"
        min="0"
        step="0.01"
        value={book.price}
        onChange={(e)=> setBook({...book,price:e.target.value})} />

</div>



<div className="col-md-6 mb-4">

    <label className="form-label d-flex justify-content-between">

        <span>Stock Quantity</span>

        <span id="stockValue">{book.stockQuantity}</span>

    </label>

    <input
        type="range"
        className="form-range"
        id="stockRange"
        min="0"
        max="500"
        value={book.stockQuantity}
        onChange={(e)=>setBook({...book,stockQuantity:Number(e.target.value)})}/>

</div>



<div className="col-lg-4">

    <label className="form-label">

        Book Cover

    </label>

    <div className="image-preview mb-3">

        <img
            id="previewImage"
            src={
                book.imageUrl ? book.imageUrl : "https://placehold.co/260x330/121E36/A9CDBE?text=Book+Cover"
            }
            className="img-fluid rounded" />

    </div>



    <label className="upload-btn mb-3">

        <i className="bi bi-upload"></i>

        Choose Image

        {/* <input
            type="file"
            id="imageUpload"
            accept="image/*"
            hidden
            value={book.imageUrl}
            onChange={(e)=> setBook({...book,imageUrl:e.target.value})} /> */}

    </label>

    <div className="text-center mb-3">

        <span className="divider-text">

            OR

        </span>

    </div>



    <div className="input-group">

        <span className="input-group-text">

            <i className="bi bi-link-45deg"></i>

        </span>

        <input
            type="url"
            className="form-control"
            id="imageUrl"
            placeholder="Paste Image URL" 
            value={book.imageUrl}
            onChange={(e)=> setBook({...book,imageUrl:e.target.value})}/>

    </div>

    

</div>


<div className="col-12">

    <div className="d-flex justify-content-end gap-3">

        <button
            type="reset"
            className="btn btn-outline-secondary reset-btn">

            <i className="bi bi-arrow-counterclockwise"></i>

            Reset

        </button>

        <button
            type="submit"
            className="btn add-book-btn">

            <i className="bi bi-plus-circle"></i>

            Add Book

        </button>

    </div>

</div>

</div>

</form>

</div>

</div>

</div>
<ToastContainer
    position="bottom-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop={true}
    closeOnClick
    pauseOnHover
    theme="colored"
/>
</div>


    );
}

export default AddBook;
