import { Route, Routes } from "react-router"
import { ToastContainer } from "react-toastify"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Home from "./pages/Home"
import Dashborad from "./Pages/Admin/Dashborad"

const App = () => {
  return (
    <>  
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/login" element={<Login/>} />

        <Route path="/admin/dashboard" element={<Dashborad/>} />
      </Routes>
    </>
  )
}

export default App