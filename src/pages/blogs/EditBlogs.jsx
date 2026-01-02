import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import Hello from "./components/forms/Hello"
import Layout from "./components/Layout"

const EditBlog = () => {
  const [blog, setBlog] = useState({
    title: "",
    subtitle: "",
    category: "",
    description: "",
    imageUrl: ""
  })
  const navigate = useNavigate()
  const { id } = useParams()

  const editBlog = async (formData) => {
    try {
      const response = await axios.patch(
        `https://react30.onrender.com/api/user/blog/${id}`,
        formData,
        {
          headers: {
             "Content-Type" :"multipart/form-data",
           "Authorization" :localStorage.getItem("setItem")
          }
        }
      )

      if (response.status === 200) {
        navigate(`/`)
      }
    } catch (error) {
      console.error("Update failed:", error)
    }
  }

  const handleChange = (updatedData) => {
    setBlog(updatedData)
  }

  const fetchBlog = async () => {
    try {
      const response = await axios.get(`https://react30.onrender.com/api/user/blog/${id}`)
      if (response.status === 200) {
        setBlog(response.data.data)
      }
    } catch (error) {
      console.error("Fetch failed:", error)
    }
  }
  
  useEffect(() => {
    if (id) {
      fetchBlog()
    }
  }, [id])

  return (
    <Layout>
      <Hello  type="Edit" 
        onSubmit={editBlog} 
        datas={handleChange}
        initialData={blog} />
    </Layout>
  )
}

export default EditBlog