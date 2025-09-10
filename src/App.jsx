import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Login from "./pages/Login";
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import PrivateRoute from './utils/PrivateRoute';
import RoleBaseRoutes from './utils/RoleBaseRoutes';
import AdminSummary from './components/department/dashboard/AdminSummary';
import DepartmentList from './components/department/department/DepartmentList';
import AddDepartment from './components/department/department/AddDepartment';
import EditDepartment from './components/department/department/EditDepartment';
import List from './components/department/employee/List';
import Add from './components/department/employee/Add';
import View from './components/department/employee/View';
import Edit from './components/department/employee/Edit';
function App() {

  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Navigate to="/admin-dashboard"/>}></Route>
    <Route path="/login" element={<Login />}></Route>
     <Route path="/admin-dashboard" element={
      <PrivateRoute>
        <RoleBaseRoutes requiredRole={["admin"]}>
      <AdminDashboard />
      </RoleBaseRoutes>
      </PrivateRoute>
      }>
        <Route index element={<AdminSummary/>}></Route>
        <Route path="/admin-dashboard/departments" element={<DepartmentList />}></Route>
        <Route path="/admin-dashboard/add-department" element={<AddDepartment/>}></Route>
        <Route path="/admin-dashboard/department/:id" element={<EditDepartment/>}></Route>
        <Route path="/admin-dashboard/employees" element={<List/>}></Route>
        <Route path="/admin-dashboard/add-employee" element={<Add/>}></Route>
<Route path="/admin-dashboard/employee/:id" element={<View/>}></Route>
<Route path="/admin-dashboard/employees/edit/:id" element={<Edit/>}></Route>
      </Route>
      
     <Route path="/employee-dashboard" element={<EmployeeDashboard />}></Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App;
