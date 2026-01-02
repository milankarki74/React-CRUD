import React from 'react';
import axios from 'axios';
import Hello from './components/forms/Hello';
import Layout from './components/Layout';
import { Link, useNavigate } from 'react-router-dom';
const Addblogs = () => {

  const navigate = useNavigate()

  const handleBlugs = async (data) => {

    try {
      const response = await axios.post(
        'https://react30.onrender.com/api/user/blog',
        data,{
          headers:{
            "Content-Type" :"multipart/form-data",
           "Authorization" :localStorage.getItem("setItem")
          }
          
        }
      )
       if (response.status === 201 ||response.status===204 ) {
        navigate('/');
      } else {
        alert('Registration failed');
      }
    } catch (error) {
      console.log(error.response);
      alert(error?.response?.data?.message || 'Something went wrong');
    }
  }
     

  return (
    <Layout>
      <Hello type="create" addblog={handleBlugs} />
    </Layout>
  );
};

export default Addblogs;
