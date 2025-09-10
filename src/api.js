//create a centralised axios client and helper functions to backend 
import axios from "axios";
const BASE_URL = "http://127.0.0.1:8000"; //base url of the backend
//create an axios instance for accessing apis
export const api = axios.create({
    baseURL:BASE_URL,
    headers:{"Content-Type":"application/json"},
    timeout:15000});
// Attach token automatically if available
//adds an Axios request interceptor that automatically attaches a
//JWT
// token (if available in localStorage) to the Authorization header
// of every outgoing HTTP request. This is commonly used for
//authenticated API requests.
api.interceptors.request.use((config) => {
const token = localStorage.getItem("token");
if (token) {
// Standard JWT auth header
config.headers.Authorization = `Bearer ${token}`;
}
return config;
});
// ===================== Auth =====================
// Register a new user
// Payload: { username, password, group_name }
export const signupUser = async (payload) => {
const res = await api.post("/auth/signup", payload);
return res.data;
};
// Login with username + password
// Backend expects form-encoded data: { username, password }
export const loginUser = async (payload) => {
const form = new URLSearchParams();
form.append("username", payload.username);
form.append("password", payload.password);
const res = await api.post("/auth/token", form, {
headers: { "Content-Type": "application/x-www-form-urlencoded" },
});
// Save token for future requests
localStorage.setItem("token", res.data.access_token);
return res.data;
};
// Logout: clear token
export const logoutUser = () => {
localStorage.removeItem("token");
};


//CRUD operations for Employee 
export const fetchEmployees = async()=>{
    const res =await api.get("/employees");
    return res.data;
};

export const fetchEmployeeById = async(id)=>{
    const res =await api.get(`/employees/${id}`);
    return res.data;
};

export const createEmployee = async(payload)=>{
    const res =await api.post("/employees",payload);
    return res.data;
}

export const updateEmployee = async(id,payload)=>{
    const res =await api.put(`/employees/${id}`,payload);
    return res.data;
}
export const deleteEmployee = async(id)=>{
    const res =await api.delete(`/employees/${id}`);
    return res.data;
}
export const fetchDepartments = async()=>{
    const res =await api.get("/departments");
    return res.data;
};