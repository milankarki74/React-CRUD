import React, { useState } from 'react'
 import Layout from './components/Layout'
import Card from './components/Card'
import { useEffect } from 'react'
import axios from 'axios'


const Home = () => {
  const[blogs,setBlogs]=useState([])

  const fetchData=async()=>{
     
      const response= await axios.get('https://react30.onrender.com/api/user/blog')

    if (response.status===200)
    {
      setBlogs(response.data.data)
    }
  }
  

  useEffect (()=>{

    fetchData()

       },[])

  return (
  <>   
<Layout>
 <div className="  flex flex-wrap mx-3 my-3">
  {
  
blogs.length>0 && blogs.map(
  (blog)=>{
    console.log(blog)
  return(
    <Card blog={blog} />
  )
 }
)
}
  </div>
</Layout>
 
   </>
  )
}

export default Home