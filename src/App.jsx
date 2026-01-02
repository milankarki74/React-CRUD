 import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./pages/blogs/Home"
import Login from "./pages/auth/Login"
import Register from "./pages/auth/Register"
import Addblogs from "./pages/blogs/Addblogs"
import EditBlogs from "./pages/blogs/EditBlogs"
import SingleBlogs from "./pages/blogs/components/forms/SingleBlogs"



function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Home />}/> 
     <Route path="/login" element={<Login />}/>
       <Route path="/register" element={<Register />}/>
         <Route path="/blogs/add" element={<Addblogs />}/>
          <Route path="/blogs/edit/:id" element={<EditBlogs />}/>
             <Route path="/blogs/:id" element={<SingleBlogs />}/>
            
         


    </Routes>
    
    </BrowserRouter>
  
  )
}

export default App
