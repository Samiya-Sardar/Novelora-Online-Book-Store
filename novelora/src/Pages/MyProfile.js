import { useState, useEffect, useRef } from "react";
import { API_BASE_URL } from "../config/api";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import UserSideBar from "../Components/UserSideBar";
import SearchBar from "../Components/SearchBar";
import Footer from "../Components/Footer";
import MysticalLoader from "../Components/MysticalLoader";
import "../assets/Css/MyProfile.css";
import { isValidPhoneNumber } from "libphonenumber-js";
import { COUNTRY_OPTIONS, getCountry, getStates, getCities, getDialCode } from "../data/locationData";

const DEFAULT_COUNTRY = "IN";

const emptyAddress = () => ({
    addressType: "Home", country: DEFAULT_COUNTRY, countryCode: getDialCode(DEFAULT_COUNTRY), phone: "",
    houseNo: "", street: "", city: "", state: "", pincode: "", isDefault: false
});

function MyProfile() {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");

    // ---- Profile state ----
    const [profile, setProfile] = useState({
        username: loggedInUser.username || "",
        fullName: loggedInUser.name || "",
        email: loggedInUser.email || "",
        password: "",
        confirmPassword: "",
        profilePicUrl: ""
    });
    const [originalProfile, setOriginalProfile] = useState(null);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const fileInputRef = useRef(null);
    const [uploadingPic, setUploadingPic] = useState(false);

    // ---- Address state ----
    const [addresses, setAddresses] = useState([]);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
    const [addressForm, setAddressForm] = useState(emptyAddress);

    // ---- Search bar state (passed to SearchBar) ----
    const [search, setSearch] = useState("");

    // ---- Load profile ----
    useEffect(() => {
        if (!loggedInUser?.userId) {
            navigate("/login");
            return;
        }
        setLoading(true);
        axios.get(`${API_BASE_URL}/profile/${loggedInUser.userId}`)
            .then(res => {
                const d = res.data;
                const loaded = {
                    username: d.username || "",
                    fullName: d.fullName || "",
                    email: d.email || "",
                    password: "",
                    confirmPassword: "",
                    profilePicUrl: d.profilePicUrl || ""
                };
                setProfile(loaded);
                setOriginalProfile(loaded);
            })
            .catch(() => toast.error("Failed to load profile"))
            .finally(() => setLoading(false));

        loadAddresses();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loadAddresses = () => {
        axios.get(`${API_BASE_URL}/profile/address/${loggedInUser.userId}`)
            .then(res => setAddresses(res.data || []))
            .catch(() => toast.error("Failed to load addresses"));
    };

    // ---- Save profile details ----
    const saveProfile = () => {
        if (!profile.username.trim()) {
            toast.error("Username cannot be empty");
            return;
        }
        if (profile.password || profile.confirmPassword) {
            if (profile.password !== profile.confirmPassword) {
                toast.error("New password and confirm password must match exactly");
                return;
            }
        }
        setSaving(true);
        axios.put(`${API_BASE_URL}/profile/${loggedInUser.userId}`, {
            username: profile.username,
            fullName: profile.fullName,
            email: profile.email,
            password: profile.password || null,
            profilePicUrl: profile.profilePicUrl || null
        })
        .then(res => {
            if (res.data?.success === false) {
                toast.error(res.data.message);
            } else {
                toast.success("Profile saved successfully!");
                const cleaned = { ...profile, password: "", confirmPassword: "" };
                setProfile(cleaned);
                setOriginalProfile(cleaned);
                setIsEditingProfile(false);
                // Update localStorage
                const updated = { ...loggedInUser, username: profile.username, name: profile.fullName };
                localStorage.setItem("user", JSON.stringify(updated));
            }
        })
        .catch(() => toast.error("Failed to save profile"))
        .finally(() => setSaving(false));
    };

    // ---- Profile picture upload ----
    const handlePicSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploadingPic(true);
        const formData = new FormData();
        formData.append("file", file);
        axios.post(`${API_BASE_URL}/profile/${loggedInUser.userId}/picture`, formData, {
            headers: { "Content-Type": "multipart/form-data" }
        })
        .then(res => {
            const url = res.data?.url || "";
            setProfile(prev => ({ ...prev, profilePicUrl: url }));
            toast.success("Profile picture updated!");
        })
        .catch(() => toast.error("Failed to upload picture"))
        .finally(() => setUploadingPic(false));
    };

    // ---- Address form helpers ----
    const openNewAddressForm = () => {
        setEditingAddress(null);
        setAddressForm(emptyAddress());
        setShowAddressForm(true);
    };

    const openEditAddressForm = (addr) => {
        const savedPhone = String(addr.phone || "").replace(/^undefined/i, "");
        const savedCountry = COUNTRY_OPTIONS.find(country =>
            addr.countryCode === country.code || addr.countryCode === country.dialCode || addr.country === country.name || (country.dialCode && savedPhone.startsWith(country.dialCode))
        ) || COUNTRY_OPTIONS[0];
        const phone = savedPhone.startsWith(savedCountry.dialCode)
            ? savedPhone.slice(savedCountry.dialCode.length)
            : savedPhone.replace(/\D/g, "");
        setEditingAddress(addr);
        const savedState = getStates(savedCountry.code).find(state => state.isoCode === addr.stateCode || state.name === addr.state);
        setAddressForm({
            addressType: addr.addressType || "Home",
            country: savedCountry.code,
            countryCode: savedCountry.dialCode,
            phone,
            houseNo: addr.houseNo || "",
            street: addr.street || "",
            city: addr.city || "",
            state: savedState?.isoCode || "",
            pincode: addr.pincode || "",
            isDefault: addr.isDefault || false
        });
        setShowAddressForm(true);
    };

    const updateAddressField = (field, value) => {
        setAddressForm(prev => ({ ...prev, [field]: value }));
    };

    const changeCountry = (country) => {
        setAddressForm(prev => ({ ...prev, country, countryCode: getDialCode(country), state: "", city: "", pincode: "" }));
    };

    const validateAddress = () => {
        const country = getCountry(addressForm.country);
        if (!country) return "Please select a country";
        if (!isValidPhoneNumber(addressForm.phone, addressForm.country)) return `Enter a valid ${country.name} phone number`;
        const states = getStates(addressForm.country);
        if (!addressForm.state || !states.some(state => state.isoCode === addressForm.state)) return "Please select a valid state or region";
        if (!addressForm.city || !getCities(addressForm.country, addressForm.state).some(city => city.name === addressForm.city)) return "Please select a valid city";
        if (!/^\d{1,12}$/.test(addressForm.pincode)) return "Postal / PIN code must contain numbers only";
        if (!addressForm.houseNo.trim() || !addressForm.street.trim()) return "House/flat number and street are required";
        return null;
    };

    const saveAddress = () => {
        const validationError = validateAddress();
        if (validationError) {
            toast.error(validationError);
            return;
        }
        const country = getCountry(addressForm.country);
        const selectedState = getStates(addressForm.country).find(state => state.isoCode === addressForm.state);
        const payload = {
            ...addressForm,
            country: country.name,
            countryCode: country.code,
            state: selectedState?.name || "",
            stateCode: selectedState?.isoCode || "",
            phone: `${getDialCode(addressForm.country)}${addressForm.phone}`,
            userId: loggedInUser.userId,
            addressId: editingAddress ? editingAddress.addressId : null
        };
        axios.post(`${API_BASE_URL}/profile/address`, payload)
            .then(res => {
                toast.success(res.data?.message || "Address saved!");
                setShowAddressForm(false);
                loadAddresses();
            })
            .catch(() => toast.error("Failed to save address"));
    };

    const deleteAddress = (addressId) => {
        if (!window.confirm("Delete this address?")) return;
        axios.delete(`${API_BASE_URL}/profile/address/${addressId}/user/${loggedInUser.userId}`)
            .then(() => {
                toast.success("Address deleted");
                loadAddresses();
            })
            .catch(() => toast.error("Failed to delete address"));
    };

    if (loading) {
        return <MysticalLoader fullPage text="Loading your profile..." />;
    }

    return (
        <div className="profile-page">
            <div className="d-flex">
                <UserSideBar
                    isSidebarOpen={isSidebarOpen}
                    toggleSidebar={toggleSidebar}
                    activePage="profile"
                />
                <div className={isSidebarOpen ? "main-content flex-grow-1" : "main-content flex-grow-1 expand"}>
                    <SearchBar search={search} setSearch={setSearch} />

                    <div className="profile-container">
                        {/* ---- Avatar Card ---- */}
                        <div className="profile-avatar-card">
                            <div className="avatar-wrapper" onClick={() => fileInputRef.current.click()}>
                                {profile.profilePicUrl ? (
                                    <img src={profile.profilePicUrl} alt="Avatar" className="avatar-img" />
                                ) : (
                                    <div className="avatar-placeholder">
                                        {profile.username ? profile.username.charAt(0).toUpperCase() : <i className="bi bi-person"></i>}
                                    </div>
                                )}
                                <div className="avatar-overlay">
                                    {uploadingPic
                                        ? <span className="spinner-border spinner-border-sm text-white"></span>
                                        : <i className="bi bi-camera-fill"></i>
                                    }
                                </div>
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                style={{ display: "none" }}
                                onChange={handlePicSelect}
                            />
                            <div className="profile-identity">
                                <h4 className="mb-0">{profile.fullName || profile.username}</h4>
                                <small className="text-muted">{profile.email}</small>
                                <div className="mt-2">
                                    <span className="profile-role-badge">{loggedInUser.role}</span>
                                </div>
                            </div>
                        </div>

                        {/* ---- Edit Details Card ---- */}
                        <div className="profile-details-card">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="profile-section-title mb-0">
                                    <i className="bi bi-person-circle me-2"></i>Personal Details
                                </h5>
                                {!isEditingProfile ? (
                                    <button
                                        type="button"
                                        className="btn profile-edit-btn"
                                        onClick={() => setIsEditingProfile(true)}
                                    >
                                        <i className="bi bi-pencil-square me-1"></i>Edit
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        className="btn profile-cancel-btn btn-sm"
                                        onClick={() => {
                                            if (originalProfile) setProfile(originalProfile);
                                            setIsEditingProfile(false);
                                        }}
                                    >
                                        <i className="bi bi-x-lg me-1"></i>Cancel
                                    </button>
                                )}
                            </div>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Username</label>
                                    <input
                                        className="form-control"
                                        value={profile.username}
                                        disabled={!isEditingProfile}
                                        readOnly={!isEditingProfile}
                                        onChange={e => setProfile(prev => ({ ...prev, username: e.target.value }))}
                                        placeholder="Username"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Full Name</label>
                                    <input
                                        className="form-control"
                                        value={profile.fullName}
                                        disabled={!isEditingProfile}
                                        readOnly={!isEditingProfile}
                                        onChange={e => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                                        placeholder="Full name"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={profile.email}
                                        placeholder="Email address"
                                        readOnly
                                        disabled
                                    />
                                    <small className="profile-field-hint"><i className="bi bi-lock-fill me-1"></i>Email is fixed for this account</small>
                                </div>
                                {isEditingProfile && (
                                    <>
                                        <div className="col-md-6">
                                            <label className="form-label">New Password <small className="text-muted">(leave blank to keep current)</small></label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                value={profile.password}
                                                onChange={e => setProfile(prev => ({ ...prev, password: e.target.value }))}
                                                placeholder="Enter new password"
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">Confirm New Password</label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                value={profile.confirmPassword}
                                                onChange={e => setProfile(prev => ({ ...prev, confirmPassword: e.target.value }))}
                                                placeholder="Confirm new password"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>
                            {isEditingProfile && (
                                <button
                                    className="btn profile-save-btn mt-3"
                                    onClick={saveProfile}
                                    disabled={saving}
                                >
                                    {saving
                                        ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</>
                                        : <><i className="bi bi-check-lg me-2"></i>Save Changes</>
                                    }
                                </button>
                            )}
                        </div>

                        {/* ---- Addresses Card ---- */}
                        <div className="profile-addresses-card">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="profile-section-title mb-0">
                                    <i className="bi bi-geo-alt me-2"></i>{showAddressForm ? (editingAddress ? "Edit Address" : "New Address") : "Saved Addresses"}
                                </h5>
                                <button className="btn profile-add-addr-btn" onClick={() => showAddressForm ? setShowAddressForm(false) : openNewAddressForm()}>
                                    <i className={showAddressForm ? "bi bi-x-lg me-1" : "bi bi-plus-lg me-1"}></i>{showAddressForm ? "Cancel" : "Add Address"}
                                </button>
                            </div>

                            {/* ---- Address Form ---- */}
                            {showAddressForm && (
                                <div className="address-form-card mt-3">
                                    <h6 className="mb-3">{editingAddress ? "Edit Address" : "Add New Address"}</h6>
                                    <div className="row g-3">
                                        <div className="col-md-3">
                                            <label className="form-label">Address Type</label>
                                            <select
                                                className="form-select"
                                                value={addressForm.addressType}
                                                onChange={e => updateAddressField("addressType", e.target.value)}
                                            >
                                                <option value="Home">Home</option>
                                                <option value="Work">Work</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="col-md-3">
                                            <label className="form-label">Country *</label>
                                            <select className="form-select" value={addressForm.country} onChange={e => changeCountry(e.target.value)}>
                                                {COUNTRY_OPTIONS.map(country => <option key={country.code} value={country.code}>{country.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">Phone *</label>
                                            <div className="input-group">
                                                <select className="form-select phone-code-select" value={addressForm.countryCode} onChange={e => {
                                                    const country = COUNTRY_OPTIONS.find(item => item.dialCode === e.target.value && item.code === addressForm.country) || COUNTRY_OPTIONS.find(item => item.dialCode === e.target.value);
                                                    if (country) changeCountry(country.code);
                                                }}>
                                                    {COUNTRY_OPTIONS.map(country => <option key={`${country.code}-dial`} value={country.dialCode}>{country.dialCode}</option>)}
                                                </select>
                                                <input className="form-control" inputMode="tel" value={addressForm.phone.replace(/\D/g, "")} onChange={e => updateAddressField("phone", e.target.value.replace(/\D/g, ""))} placeholder="Phone number" />
                                            </div>
                                            <small className="profile-field-hint">Validated for the selected country</small>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">House / Flat No. *</label>
                                            <input
                                                className="form-control"
                                                value={addressForm.houseNo}
                                                onChange={e => updateAddressField("houseNo", e.target.value)}
                                                placeholder="e.g. 42B"
                                            />
                                        </div>
                                        <div className="col-md-8">
                                            <label className="form-label">Street *</label>
                                            <input
                                                className="form-control"
                                                value={addressForm.street}
                                                onChange={e => updateAddressField("street", e.target.value)}
                                                placeholder="Street / Area"
                                            />
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">State / Region *</label>
                                            <select className="form-select" value={addressForm.state} onChange={e => setAddressForm(prev => ({ ...prev, state: e.target.value, city: "" }))}>
                                                <option value="">Select state / region</option>
                                                {getStates(addressForm.country).map(state => <option key={state.isoCode} value={state.isoCode}>{state.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label">City *</label>
                                            <select className="form-select" value={addressForm.city} disabled={!addressForm.state} onChange={e => updateAddressField("city", e.target.value)}>
                                                <option value="">Select city</option>
                                                {getCities(addressForm.country, addressForm.state).map(city => <option key={city.name} value={city.name}>{city.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-md-3">
                                            <label className="form-label">Postal / PIN code *</label>
                                            <input
                                                className="form-control"
                                                inputMode="numeric"
                                                maxLength={12}
                                                value={addressForm.pincode}
                                                onChange={e => updateAddressField("pincode", e.target.value.replace(/\D/g, ""))}
                                                placeholder="Numbers only"
                                            />
                                        </div>
                                        <div className="col-md-9 d-flex align-items-end">
                                            <div className="form-check">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="isDefault"
                                                    checked={addressForm.isDefault}
                                                    onChange={e => setAddressForm(prev => ({ ...prev, isDefault: e.target.checked }))}
                                                />
                                                <label className="form-check-label" htmlFor="isDefault">
                                                    Set as default address
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="d-flex gap-2 mt-3">
                                        <button className="btn profile-save-btn" onClick={saveAddress}>
                                            <i className="bi bi-check-lg me-1"></i>Save Address
                                        </button>
                                        <button className="btn profile-cancel-btn" onClick={() => setShowAddressForm(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="saved-addresses-heading">
                                <h6><i className="bi bi-bookmark-heart me-2"></i>Saved Addresses</h6>
                                <span>{addresses.length} {addresses.length === 1 ? "address" : "addresses"}</span>
                            </div>

                            {addresses.length === 0 && !showAddressForm && (
                                <div className="address-empty">
                                    <i className="bi bi-geo-alt" style={{ fontSize: "2rem" }}></i>
                                    <p className="mt-2 mb-0">No saved addresses yet</p>
                                </div>
                            )}

                            <div className="address-list">
                                {addresses.map(addr => (
                                    <div key={addr.addressId} className={`address-card ${addr.isDefault ? "address-card-default" : ""}`}>
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <span className="address-type-badge">{addr.addressType}</span>
                                                {addr.isDefault && <span className="address-default-badge ms-2">Default</span>}
                                            </div>
                                            <div className="d-flex gap-2">
                                                <button className="btn btn-sm address-edit-btn" onClick={() => openEditAddressForm(addr)} aria-label="Edit address"><i className="bi bi-pencil-square"></i></button>
                                                <button className="btn btn-sm address-delete-btn" onClick={() => deleteAddress(addr.addressId)} aria-label="Delete address"><i className="bi bi-trash3"></i></button>
                                            </div>
                                        </div>
                                        <div className="address-text mt-2">
                                            {addr.phone && <div><i className="bi bi-telephone me-1"></i>{String(addr.phone).replace(/^undefined/i, "")}</div>}
                                            <div>{addr.houseNo}, {addr.street}</div>
                                            <div>{addr.city}, {addr.state} - {addr.pincode}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <Footer />
                </div>
            </div>
        </div>
    );
}

export default MyProfile;
