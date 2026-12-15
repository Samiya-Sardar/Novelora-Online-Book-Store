import "../assets/Css/Checkout.css";
import { API_BASE_URL } from "../config/api";
import { useEffect, useState } from "react";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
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
    const [savedAddresses, setSavedAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [addressMode, setAddressMode] = useState("saved");
    const [search, setSearch] = useState("");

        const getCart = async () => {

    try {

        const loggedInUser = JSON.parse(localStorage.getItem("user"));

        const response = await axios.get(
            `${API_BASE_URL}/cart/${loggedInUser.userId}`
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

            addressId: selectedAddressId,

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

            offersUsed: 0,

            offerCode: null,

            totalAmount: total

        };

        const response = await axios.post(

            `${API_BASE_URL}/placeOrder`,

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

const RAZORPAY_ORDER_URL =
    process.env.REACT_APP_RAZORPAY_ORDER_URL || `${API_BASE_URL}/createRazorpayOrder`;

const openRazorpay = async () => {

    try {

        const response = await axios.post(

            RAZORPAY_ORDER_URL,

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

                color: "#A9CDBE"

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
    // Load saved addresses and auto-fill default
    if (loggedInUser?.userId) {
        axios.get(`${API_BASE_URL}/profile/address/${loggedInUser.userId}`)
            .then(res => {
                const addrs = res.data || [];
                setSavedAddresses(addrs);
                const def = addrs.find(a => a.isDefault) || addrs[0];
                if (def) {
                    setAddressMode("saved");
                    setSelectedAddressId(def.addressId);
                    setPhone(def.phone || "");
                    setHouseNo(def.houseNo || "");
                    setStreet(def.street || "");
                    setCity(def.city || "");
                    setState(def.state || "");
                    setPincode(def.pincode || "");
                } else {
                    setAddressMode("new");
                }
            })
            .catch(() => { /* no saved addresses â€“ that's fine */ });
    }
// eslint-disable-next-line react-hooks/exhaustive-deps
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

                    <SearchBar search={search} setSearch={setSearch} />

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

                                    {/* Saved vs New Address Mode Toggle */}
                                    {savedAddresses.length > 0 && (
                                        <div className="mt-3 mb-3">
                                            <div className="address-mode-toggle mb-3">
                                                <button
                                                    type="button"
                                                    className={`address-mode-btn ${addressMode === "saved" ? "active" : ""}`}
                                                    onClick={() => {
                                                        setAddressMode("saved");
                                                        const def = savedAddresses.find(x => x.addressId === selectedAddressId) || savedAddresses[0];
                                                        if (def) {
                                                            setSelectedAddressId(def.addressId);
                                                            setPhone(def.phone || "");
                                                            setHouseNo(def.houseNo || "");
                                                            setStreet(def.street || "");
                                                            setCity(def.city || "");
                                                            setState(def.state || "");
                                                            setPincode(def.pincode || "");
                                                        }
                                                    }}
                                                >
                                                    <i className="bi bi-bookmark-check me-1"></i>
                                                    Use Saved Address
                                                </button>
                                                <button
                                                    type="button"
                                                    className={`address-mode-btn ${addressMode === "new" ? "active" : ""}`}
                                                    onClick={() => {
                                                        setAddressMode("new");
                                                        setSelectedAddressId(null);
                                                        setHouseNo("");
                                                        setStreet("");
                                                        setCity("");
                                                        setState("");
                                                        setPincode("");
                                                    }}
                                                >
                                                    <i className="bi bi-plus-circle me-1"></i>
                                                    New Address
                                                </button>
                                            </div>

                                            {addressMode === "saved" && (
                                                <div>
                                                    <label className="form-label fw-semibold">Select saved address</label>
                                                    <select
                                                        className="form-select"
                                                        value={selectedAddressId || ""}
                                                        onChange={e => {
                                                            const id = parseInt(e.target.value);
                                                            setSelectedAddressId(id);
                                                            const a = savedAddresses.find(x => x.addressId === id);
                                                            if (a) {
                                                                setPhone(a.phone || "");
                                                                setHouseNo(a.houseNo || "");
                                                                setStreet(a.street || "");
                                                                setCity(a.city || "");
                                                                setState(a.state || "");
                                                                setPincode(a.pincode || "");
                                                            }
                                                        }}
                                                    >
                                                        <option value="">-- Select a saved address --</option>
                                                        {savedAddresses.map(a => (
                                                            <option key={a.addressId} value={a.addressId}>
                                                                {a.addressType}: {a.houseNo}, {a.street}, {a.city}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            )}
                                        </div>
                                    )}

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

                    <Footer />

                </div>

            </div>

        </div>

    );

}

export default Checkout;
