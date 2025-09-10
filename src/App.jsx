//import bootstrap css and js files
/*
import './App.css'
import { useEffect,useState } from 'react';
import { fetchEmployees } from './api.js';
import { fetchDepartments } from './api.js';
import EmployeeTable from './components/EmployeeTable.jsx';
import Navbar from "./components/Navbar";
import EmployeeForm from './components/EmployeeForm.jsx';

function App() {
  const [data, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [departments, setDepartments] = useState([]);
  useEffect(() => {
    loadEmployees();
  }, []);
  const loadEmployees = async () => {
    try{
      setLoading(true);
      setError(null);
      const data=await fetchEmployees();
      console.log(data);
      setEmployees(Array.isArray(data)?data:[]);
    }catch(err){
      setError("Failed to fetch employees");
    }finally{
      setLoading(false);
    }
  };
  const handleCreateEmployee = async(payload)=>{
    try{
      await createEmployee(payload);
      loadEmployees();
    }catch(err){
      setError("Failed to create employee");
    }
  };
  
  useEffect(() => {
    loadDepartments();
  }, []);
  const loadDepartments = async () => {
    try{
      const data=await fetchDepartments();
      console.log(data);
      setDepartments(Array.isArray(data)?data:[]);
    }catch(err){
      console.error("Failed to fetch departments");
    }
  };
  
  return (
      <>
        <Navbar />
        <div className="container mt-4">
          <h2>Add Employee</h2>
          <EmployeeForm onSubmit={handleCreateEmployee} 
          departments={departments} />
        </div>
        <div className="container my-4">
          <h2>Employees</h2>
          {loading && <div className="alert alert-info">Loading...</div>}
          {error && <div className="alert alert-danger">{String(error)}</div>}
          <EmployeeTable data={data}
            onEdit={(emp)=>alert("Edit clicked for "+emp.EmployeeName)}
            
          />
        </div>
      </>
  );
}*/

import {Routes,Route} from 'react-router-dom';
import EmployeesPage from './pages/EmployeesPage.jsx';
import DepartmentsPage from './pages/DepartmentsPage.jsx';
import Navbar from "./components/Navbar";
import SignupPage from './pages/SignupPage.jsx';
import LoginPage from './pages/LoginPage.jsx';


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<EmployeesPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </>
  );
}
