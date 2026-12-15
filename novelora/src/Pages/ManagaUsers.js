import '../assets/Css/ManageUsers.css';
import { API_BASE_URL } from "../config/api";
import { useState , useEffect} from "react";
import axios from "axios";
import SearchBar from '../Components/SearchBar';
import Sidebar from '../Components/SideBar';
import { toast } from 'react-toastify';
function ManageUsers (){
      const [isSidebarOpen, setIsSidebarOpen] = useState(true);
      const [users, setUsers] = useState([]);
      const[currentPage , setCurrentPage]=useState(1);
      const usersPerPage = 10;
      const [selectedRole, setSelectedRole] = useState("All Roles");
      const [showModal, setShowModal] = useState(false);
      const [showEditModal, setShowEditModal] = useState(false);

const [editUser, setEditUser] = useState({
    userId: "",
    fullName: "",
    userName: "",
    emailId: "",
    password: "",
    role: ""
});

const [newUser, setNewUser] = useState({
    fullName: "",
    userName: "",
    emailId: "",
    password: "",
    role: "User"
});
        const toggleSidebar = () => {
    
        setIsSidebarOpen(!isSidebarOpen);
    
    }
    const getAllUsers = async () => {

    try {

        const response = await axios.get(`${API_BASE_URL}/users`);

        setUsers(response.data);

    }

    catch (error) {

        console.log(error);

    }

}
useEffect(() => {

    getAllUsers();

}, []);
const addUser = async () => {
    if(
    !newUser.fullName ||
    !newUser.userName ||
    !newUser.emailId ||
    !newUser.password ||
    !newUser.role
){

    toast.error("Please fill all fields.");

    return;

}

    try {

        const response = await axios.post(
            `${API_BASE_URL}/adduser`,
            newUser
        );

        if (response.data === "New User Added Successfully") {
            toast.success(response.data);

            setShowModal(false);

            getAllUsers();

            setNewUser({
                fullName: "",
                userName: "",
                emailId: "",
                password: "",
                role: "User"
            });

        } else {
            toast.error(response.data || "Unable to add user.");
        }

    }

    catch (error) {

        console.log(error);

        toast.error("Something went wrong.");

    }

}
useEffect(() => {

    setCurrentPage(1);

}, [selectedRole]);
const filteredUsers =
    selectedRole === "All Roles"
        ? users
        : users.filter(user => user.role === selectedRole);

const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

const indexOfLastUser = currentPage * usersPerPage;

const indexOfFirstUser = indexOfLastUser - usersPerPage;

const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

console.log(users);
const deleteUser = async (userId) => {
    const confirmDelete =window.confirm("Are you sure you want to delete this user?")
    if (!confirmDelete){
        return;
    }
    try{
        const response = await axios.post(`${API_BASE_URL}/deleteuser`,{userId:userId});
        toast.success(response.data || "User deleted successfully!");
        getAllUsers();
    }

catch(error){
    console.log(error);
    toast.error("Something went wrong!");
}
}
const updateUserRole = async () => {

    try {

        const response = await axios.post(
            `${API_BASE_URL}/userrole`,
            {
                userId: editUser.userId,
                role: editUser.role
            }
        );

        toast.success(response.data || "User role changed successfully!");

        if(String(response.data).toLowerCase().includes("successfully")){

            setShowEditModal(false);

            await getAllUsers();

        }

    }

    catch(error){

        console.log(error);

        toast.error("Something went wrong!");

    }

}


    return(
        <div className="d-flex">
            <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        activePage="manageusers"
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

<div className="page-header d-flex justify-content-between align-items-center mb-4">

<div>

<h2 className="fw-bold">

Manage Users

</h2>

<p className="text-muted">

View, edit and manage all registered users.

</p>

</div>

<button
    className="btn btn-primary add-user-btn"
    onClick={() => setShowModal(true)}
>

    <i className="bi bi-plus-lg"></i>

    Add New User

</button>

</div>


<div className="user-toolbar mb-4">

<div className="row">

<div className="col-md-3">

<select
    className="form-select"
    value={selectedRole}
    onChange={(e) => setSelectedRole(e.target.value)}
>

    <option value="All Roles">All Roles</option>

    <option value="User">User</option>

    <option value="Admin">Admin</option>
</select>

</div>

<div className="col-md-5"></div>

<div className="col-md-4">

<div className="input-group">

<input
type="text"
className="form-control"
placeholder="Search users..." />

<span className="input-group-text">

<i className="bi bi-search"></i>

</span>

</div>

</div>

</div>

</div>



<div className="table-responsive">

<table className="table align-middle user-table">

<thead>

<tr>

<th>S.No.</th>

<th>Full Name</th>

<th>Username</th>

<th>Email</th>

<th>Password</th>

<th>Created At</th>

<th>Role</th>

<th className="text-center">

Actions

</th>

</tr>

</thead>


    <tbody>
{
    currentUsers.map((user, index) => (

        <tr key={user.userId}>

            <td>{index + 1}</td>

            <td>{user.fullName}</td>

            <td>{user.userName}</td>

            <td>{user.emailId}</td>

            <td>{"*".repeat(user.password.length)}</td>

            <td>{user.created_at}</td>

            <td>
                <span className="badge bg-primary-subtle text-primary">
                    {user.role}
                </span>
            </td>

            <td className="text-center">

                <button
            className="btn btn-sm btn-light me-2"
            onClick={() => {

            setEditUser(user);

            setShowEditModal(true);

                }}>

<i className="bi bi-pencil"></i>

</button>

                <button className="btn btn-sm btn-light text-danger" onClick={()=> deleteUser(user.userId)}>
                    <i className="bi bi-trash"></i>
                </button>

            </td>

        </tr>

    ))
}
</tbody>


</table>

</div>



<div className="d-flex justify-content-between align-items-center mt-4 flex-wrap">

    <small className="text-muted">

   Showing {filteredUsers.length === 0 ? 0 : indexOfFirstUser + 1}
to
{Math.min(indexOfLastUser, filteredUsers.length)}
of
{filteredUsers.length} users

</small>

    <nav>

        <ul className="pagination mb-0">

            <li className="page-item">

    <button
        className="page-link"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
    >

        <i className="bi bi-chevron-left"></i>

    </button>

</li>

            {
    [...Array(totalPages)].map((_, index) => (

        <li
            key={index}
            className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
        >

            <button
                className="page-link"
                onClick={() => setCurrentPage(index + 1)}
            >

                {index + 1}

            </button>

        </li>

    ))
}

           <li className="page-item">

    <button
        className="page-link"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
    >

        <i className="bi bi-chevron-right"></i>

    </button>

</li>

        </ul>

    </nav>

</div>

</div>

</div>
{
showModal && (

<div
    className="modal fade show"
    style={{display:"block",backgroundColor:"rgba(0,0,0,0.5)"}}
>

<div className="modal-dialog modal-lg">

<div className="modal-content">

<div className="modal-header">

<h4 className="modal-title">

Add New User

</h4>

<button
className="btn-close"
onClick={() => setShowModal(false)}
></button>

</div>

<div className="modal-body">

<div className="row">

<div className="col-md-6 mb-3">

<label>Full Name</label>

<input
type="text"
className="form-control"
required
value={newUser.fullName}
onChange={(e)=>
setNewUser({...newUser,fullName:e.target.value})
}
/>

</div>

<div className="col-md-6 mb-3">

<label>Username</label>

<input
type="text"
className="form-control"
required
value={newUser.userName}
onChange={(e)=>
setNewUser({...newUser,userName:e.target.value})
}
/>

</div>

<div className="col-md-6 mb-3">

<label>Email</label>

<input
type="email"
className="form-control"
required
value={newUser.emailId}
onChange={(e)=>
setNewUser({...newUser,emailId:e.target.value})
}
/>

</div>

<div className="col-md-6 mb-3">

<label>Password</label>

<input
type="password"
className="form-control"
required
value={newUser.password}
onChange={(e)=>
setNewUser({...newUser,password:e.target.value})
}
/>

</div>

<div className="col-md-6 mb-3">

<label>Role</label>

<select
className="form-select"
value={newUser.role}
onChange={(e)=>
setNewUser({...newUser,role:e.target.value})
}
>

<option>User</option>

<option>Admin</option>



</select>

</div>

</div>

</div>

<div className="modal-footer">

<button
className="btn btn-secondary"
onClick={() => setShowModal(false)}
>

Cancel

</button>

<button
className="btn btn-primary"
onClick={addUser}
>

Add User

</button>

</div>

</div>

</div>

</div>

)
}
{
showEditModal && (

<div
className="modal fade show"
style={{
display:"block",
backgroundColor:"rgba(0,0,0,.5)"
}}
>

<div className="modal-dialog">

<div className="modal-content">

<div className="modal-header">

<h4>

Update User Role

</h4>

<button
className="btn-close"
onClick={()=>setShowEditModal(false)}
></button>

</div>

<div className="modal-body">

<div className="mb-3">

<label>Full Name</label>

<input

className="form-control"

value={editUser.fullName}

disabled

/>

</div>

<div className="mb-3">

<label>Username</label>

<input

className="form-control"

value={editUser.userName}

disabled

/>

</div>

<div className="mb-3">

<label>Email</label>

<input

className="form-control"

value={editUser.emailId}

disabled

/>

</div>

<div className="mb-3">

<label>Password</label>

<input

className="form-control"

value={"********"}

disabled

/>

</div>

<div className="mb-3">

<label>Role</label>

<select

className="form-select"

value={editUser.role}

onChange={(e)=>

setEditUser({

...editUser,

role:e.target.value

})

}

>

<option>User</option>

<option>Admin</option>

</select>

</div>

</div>

<div className="modal-footer">

<button

className="btn btn-secondary"

onClick={()=>setShowEditModal(false)}

>

Cancel

</button>

<button

className="btn btn-primary"

onClick={updateUserRole}

>

Update

</button>

</div>

</div>

</div>

</div>

)
}
</div>


    );
}
export default ManageUsers;