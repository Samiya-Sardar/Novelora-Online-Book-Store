import { Navigate } from "react-router-dom";

function Protected({ children, allowedRole }) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role !== allowedRole) {
        if (user.role === "User") {
            return <Navigate to="/user" replace />;
        }
        if (user.role === "Admin") {
            return <Navigate to="/admin" replace />;
        }
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default Protected;
