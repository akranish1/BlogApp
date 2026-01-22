import "react-toastify/dist/ReactToastify.css"; 
import "./App.css"
import { ToastContainer } from "react-toastify";
import Login from "./Components/Login"
import { Routes, Route } from "react-router-dom"
import Register from "./Components/Register"
import Layout from "./Components/Layout"
import IndexPage from "./Pages/IndexPage"
import { UserContextProvider } from "./Components/UserContext";
import CreatePost from "./Pages/CreatePost";
import PostReadingPage from "./Pages/PostReadingPage";
import EditPost from "./Pages/EditPost";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <>
    <UserContextProvider>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Layout />}> 
          <Route index element={<IndexPage />} />
          <Route path={'/login'} element={<Login />} />
          <Route path={'/register'} element={<Register />} />
          <Route path={"/post/:id"} element ={<PostReadingPage />}/>
          <Route path={"/create"} element={<ProtectedRoute><CreatePost /></ProtectedRoute>}/>
          <Route path={"/edit/:id"} element={<ProtectedRoute><EditPost /></ProtectedRoute>}/>
        </Route>
      </Routes>  
    </UserContextProvider>
      
    </>
  )
}
export default App
