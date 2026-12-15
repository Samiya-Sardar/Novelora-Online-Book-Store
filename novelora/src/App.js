import { BrowserRouter , Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Protected from "./Components/Protected";
import ScrollToTop from "./Components/ScrollToTop";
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
import Wishlist from "./Pages/Wishlist";
import MyProfile from "./Pages/MyProfile";
import ManageOrders from "./Pages/ManageOrders";
import OrderDetails from "./Pages/OrderDetails";
import "./assets/Css/Theme.css";


function App(){
    return(
<BrowserRouter>
<ScrollToTop />
<Routes>
    <Route path="/" element={<Register />}></Route>
    <Route path="/login" element={<Login />}></Route>
    <Route path="/user" element={<Protected allowedRole="User"><UserHomePage /> </Protected>}></Route>
    <Route path="/admin" element={<Protected allowedRole="Admin"><AdminHomePage /> </Protected>}></Route>
    <Route path="/manageuser" element={<Protected allowedRole="Admin"><ManageUsers /> </Protected>}></Route>
    <Route path="/addbook" element={<Protected allowedRole="Admin"><AddBook /> </Protected>}></Route>
    <Route path="/managebook" element={<Protected allowedRole="Admin"><ManageBooks /> </Protected>}></Route>
    <Route path="/manageorders" element={<Protected allowedRole="Admin"><ManageOrders /> </Protected>}></Route>
    <Route path="/book/:id" element={<Protected allowedRole="User"><BookDetails /></Protected>}></Route>
    <Route path="/cart" element={<Protected allowedRole="User"><Cart /></Protected>}></Route>
    <Route path="/bookcatalog" element={<Protected allowedRole="User"><BookCatalog /></Protected>}></Route>
    <Route path="/checkout" element={<Protected allowedRole="User"><Checkout /></Protected>}></Route>
    <Route path="/myorders" element={<Protected allowedRole="User"><MyOrders /></Protected>}></Route>
    <Route path="/order-success" element={<Protected allowedRole="User"><OrderDetails /></Protected>}></Route>
    <Route path="/order-details/:orderId" element={<Protected allowedRole="User"><OrderDetails /></Protected>}></Route>
    <Route path="/wishlist" element={<Protected allowedRole="User"><Wishlist /></Protected>}></Route>
    <Route path="/profile" element={<Protected allowedRole="User"><MyProfile /></Protected>}></Route>

</Routes>
<ToastContainer
    position="bottom-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    style={{ zIndex: 99999 }}
/>
</BrowserRouter>
    );
}
export default App;
