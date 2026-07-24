import "../assets/Css/Checkout.css";
import { useEffect, useState } from "react";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Checkout() {

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate=useNavigate();
    const [cartItems, setCartItems] = useState([]);

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    const loggedInUser =JSON.parse(localStorage.getItem("user"));
    const [phone, setPhone] = useState("");
    const [houseNo, setHouseNo] = useState("");
    const [street, setStreet] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pincode, setPincode] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("COD");

        const getCart = async () => {

    try {

        const loggedInUser = JSON.parse(localStorage.getItem("user"));

        const response = await axios.get(
            `http://localhost:8080/cart/${loggedInUser.userId}`
        );

        setCartItems(response.data);

    }
    catch (error) {

        console.log(error);

    }

};

const placeOrder = async () => {

    if (phone.trim() === "") {
        toast.error("Please enter phone number");
        return;
    }

    if (houseNo.trim() === "") {
        toast.error("Please enter house / flat number");
        return;
    }

    if (street.trim() === "") {
        toast.error("Please enter street");
        return;
    }

    if (city.trim() === "") {
        toast.error("Please enter city");
        return;
    }

    if (state.trim() === "") {
        toast.error("Please enter state");
        return;
    }

    if (pincode.trim() === "") {
        toast.error("Please enter pincode");
        return;
    }

    try {

        const request = {

            userId: loggedInUser.userId,

            fullName: loggedInUser.name,

            email: loggedInUser.email,

            phone: phone,

            houseNo: houseNo,

            street: street,

            city: city,

            state: state,

            pincode: pincode,

            paymentMethod: paymentMethod,

            subtotal: subtotal,

            shippingCharge: shipping,

            totalAmount: total

        };

        const response = await axios.post(

            "http://localhost:8080/placeOrder",

            request

        );

        if(response.data.message==="SUCCESS"){

            toast.success("Order Placed Successfully");

            navigate("/order-success");

        }

    }
    catch(error){

        console.log(error);

        toast.error("Unable to place order");

    }

};

const openRazorpay = async () => {

    try {

        const response = await axios.post(

            "http://localhost:8080/createRazorpayOrder",

            {
                amount: total
            }

        );

        const data = response.data;

        const options = {

            key: data.key,

            amount: data.amount * 100,

            currency: data.currency,

            order_id: data.orderId,

            name: "Novelora",

            description: "Book Purchase",

            handler: async function (paymentResponse) {

                console.log(paymentResponse);

                toast.success("Payment Successful");

                // Verification will be added next
                placeOrder();

            },

            prefill: {

                name: loggedInUser.name,

                email: loggedInUser.email,

                contact: phone

            },

            theme: {

                color: "#8F79D9"

            }

        };

        const razorpay = new window.Razorpay(options);

        razorpay.open();

    }

    catch (error) {

        console.log(error);

        toast.error("Unable to start payment");

    }

};


const handleCheckout = () => {

    if (paymentMethod === "COD") {

        placeOrder();

    }
    else {

        openRazorpay();

    }

};

useEffect(()=>{
    getCart();
},[]);

const subtotal = cartItems.reduce(
    (sum, item) => sum + item.totalPrice,
    0
);

const shipping = cartItems.length > 0 ? 50 : 0;

const total = subtotal + shipping;


    return (

        <div className="checkout-page">

            <div className="d-flex">

                <UserSideBar
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={toggleSidebar}
                    activePage="cart"
                />

                <div
                    className={
                        isSidebarOpen
                            ? "main-content flex-grow-1"
                            : "main-content flex-grow-1 expand"
                    }
                >

                    <SearchBar />

                    <div className="checkout-container">

                        {/* Heading */}

                        <div className="checkout-header">

                            <div>

                                <small className="checkout-subtitle">
                                    Secure Checkout
                                </small>

                                <h2>
                                    Checkout
                                </h2>

                            </div>

                            <div className="secure-badge">

                                <i className="bi bi-shield-lock-fill"></i>

                                Secure Payment

                            </div>

                        </div>

                        <div className="row g-4">

                            {/* Left Side */}

                            <div className="col-lg-8">

                                {/* Contact Details */}

                                <div className="checkout-card">

                                    <h4>

                                        <i className="bi bi-person-circle"></i>

                                        Contact Information

                                    </h4>

                                    <div className="row mt-4">

                                        <div className="col-md-6">

                                            <label>
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                value={loggedInUser.name}
                                                readOnly
                                            />

                                        </div>

                                        <div className="col-md-6">

                                            <label>
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                className="form-control"
                                                value={loggedInUser.email}
                                                readOnly
                                            />

                                        </div>

                                    </div>

                                    <div className="row mt-3">

                                        <div className="col-md-6">

                                            <label>
                                                Phone Number
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter Phone Number"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                            />

                                        </div>

                                    </div>

                                </div>

                                {/* Shipping Address */}

                                <div className="checkout-card mt-4">

                                    <h4>

                                        <i className="bi bi-geo-alt-fill"></i>

                                        Shipping Address

                                    </h4>

                                    <div className="row mt-4">

                                        <div className="col-md-6">

                                            <label>
                                                House / Flat No.
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="House / Flat No."
                                                value={houseNo}
                                                onChange={(e) => setHouseNo(e.target.value)}
                                            />

                                        </div>

                                        <div className="col-md-6">

                                            <label>
                                                Street
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Street"
                                                value={street}
                                                onChange={(e) => setStreet(e.target.value)}
                                            />

                                        </div>

                                    </div>

                                    <div className="row mt-3">

                                        <div className="col-md-4">

                                            <label>
                                                City
                                            </label>

                                            <input type="text" className="form-control" value={city}
                                            onChange={(e) => setCity(e.target.value)}/>

                                        </div>

                                        <div className="col-md-4">

                                            <label>
                                                State
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="State"
                                                value={state}
                                                onChange={(e) => setState(e.target.value)}
                                            />

                                        </div>

                                        <div className="col-md-4">

                                            <label>
                                                Pincode
                                            </label>

                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Pincode"
                                                value={pincode}
                                                onChange={(e) => setPincode(e.target.value)}
                                            />

                                        </div>

                                    </div>

                                </div>
                               

                                <div className="checkout-card mt-4">

                                    <h4>

                                        <i className="bi bi-credit-card-fill"></i>

                                        Payment Method

                                    </h4>

                                    <div className="payment-methods mt-4">

                                        <label className="payment-option">

                                            <input
                                                type="radio"
                                                name="payment"
                                                value="COD"
                                                defaultChecked
                                                    checked={paymentMethod === "COD"}
    onChange={() => setPaymentMethod("COD")}
                                            />

                                            <div>

                                                <h6>
                                                    Cash On Delivery
                                                </h6>

                                                <small>
                                                    Pay when your order arrives.
                                                </small>

                                            </div>

                                        </label>

                                        <label className="payment-option mt-3">

                                            <input
                                                type="radio"
                                                name="payment"
                                                value="ONLINE"
                                                checked={paymentMethod === "ONLINE"}
    onChange={() => setPaymentMethod("ONLINE")}
                                            />

                                            <div>

                                                <h6>
                                                    Pay Now
                                                </h6>

                                                <small>
                                                    Pay securely using UPI, Cards
                                                    or Net Banking.
                                                </small>

                                            </div>

                                        </label>

                                    </div>

                                </div>

                            </div>

                            {/* Right Side */}

                            <div className="col-lg-4">

                                <div className="checkout-summary">

                                    <h3>
                                        Order Summary
                                    </h3>

                                    <hr />

                                    <div className="summary-row">

                                        <span>
                                            Subtotal
                                        </span>

                                        <span>
                                            {subtotal}
                                        </span>

                                    </div>

                                    <div className="summary-row">

                                        <span>
                                            Shipping
                                        </span>

                                        <span>
                                            {shipping}
                                        </span>

                                    </div>

                                    <hr />

                                    <div className="summary-total">

                                        <span>
                                            Total
                                        </span>

                                        <span>
                                            {total}
                                        </span>

                                    </div>

                                    <button
                                        className="place-order-btn mt-4"
                                        onClick={handleCheckout}
                                    >

                                        <i className="bi bi-bag-check-fill"></i>

                                        Place Order

                                    </button>

                                    <div className="secure-info mt-4">

                                        <i className="bi bi-shield-lock-fill"></i>

                                        <p>

                                            Your personal information is
                                            encrypted and protected.

                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Checkout;