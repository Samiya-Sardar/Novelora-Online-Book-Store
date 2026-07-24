import { BrowserRouter , Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Protected from "./Components/Protected";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import UserHomePage from "./Pages/UserHomePage";
import AdminHomePage from "./Pages/AdminHomePage";
import ManageUsers from "./Pages/ManagaUsers";
import AddBook from "./Pages/AddBook";
import ManageBooks from "./Pages/ManageBooks";
import BookDetails from "./Pages/BookDetails";
import Cart from "./Pages/Cart";
import BookCatalog from "./Pages/BookCatalog";
import Checkout from "./Pages/Checkout";
import MyOrders from "./Pages/MyOrders";


function App(){
    return(
<BrowserRouter>
<Routes>
    <Route path="/" element={<Register /> }></Route>
    <Route path="/login" element={<Login /> }></Route>
    <Route path="/user" element={<Protected allowedRole="User"><UserHomePage /> </Protected>}></Route>
    <Route path="/admin" element={<Protected allowedRole="Admin"><AdminHomePage /> </Protected>}></Route>
    <Route path="/manageuser" element={<Protected allowedRole="Admin"><ManageUsers /> </Protected>}></Route>
    <Route path="/addbook" element={<Protected allowedRole="Admin"><AddBook /> </Protected>}></Route>
    <Route path="/managebook" element={<Protected allowedRole="Admin"><ManageBooks /> </Protected>}></Route>
    <Route path="/book/:id" element={<BookDetails />}></Route>
    <Route path="/cart" element={<Cart /> }></Route>
    <Route path="/bookcatalog" element={<BookCatalog /> }></Route>
    <Route path="/checkout" element={<Checkout />}></Route>
    <Route path="/myorders" element={<MyOrders />}></Route>

</Routes>
<ToastContainer position="bottom-right" autoClose={2000} />
</BrowserRouter>
    );
}
export default App;