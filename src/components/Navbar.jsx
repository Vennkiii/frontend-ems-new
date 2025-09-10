import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../api";
import {jwtDecode} from 'jwt-decode';

export default function Navbar() {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    let username = null;

    if (token) {
        try {
            const decoded = jwtDecode(token);
            username = decoded.sub;
        } catch (err) {
            console.error("Failed to decode token");
        }
    }

    const handleLogout = () => {
        logoutUser();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">
                    EMS System - {username ? `Hello, ${username}` : "Not logged in"}
                </a>

                <div>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        {token && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/">Employees</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/departments">Departments</Link>
                                </li>
                            </>
                        )}
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        {!token ? (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/login">Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/signup">Signup</Link>
                                </li>
                            </>
                        ) : (
                            <li className="nav-item">
                                <button className="btn btn-sm btn-outline-light" onClick={handleLogout}>Logout</button>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
