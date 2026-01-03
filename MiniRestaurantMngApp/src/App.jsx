import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AdminDashboard from './AdminDashboard'

function App() {


  <BrowserRouter>
  <Routes>
<Route path="/" element={<Login/>}></Route>
<Route path="/admin/Dashboard"  element={<ProtectedRoute role="admin">
<AdminDashboard/>
</ProtectedRoute>}></Route>

<Route path="admin/upadte/:id" element={<ProtectedRoute role="admin">
  <UpdateRestaurant/>
</ProtectedRoute>}/>

<Route path="customer/dashboard" element={<ProtectedRoute role="customer">
  <CustomerDashboard/>
</ProtectedRoute>}/>

  </Routes>
  </BrowserRouter>
}
export default App
