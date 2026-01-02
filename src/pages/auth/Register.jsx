
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: '',
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'https://react30.onrender.com/api/user/register',
        data
      )

      if (response.status === 200 || response.status === 201 ||response.status===204 ) {
        navigate('/login');
      } else {
        alert('Registration failed');
      }
    } catch (error) {
      console.log(error.response);
      alert(error?.response?.data?.message || 'Something went wrong');
    }
  }

  return (
    <div className="bg-white max-w-4xl flex items-center mx-auto md:min-h-screen p-4">
      <div className="grid md:grid-cols-3 items-center [box-shadow:0_2px_10px_-3px_rgba(14,14,14,0.3)] rounded-xl overflow-hidden">
        {/* Left Section */}
        <div className="max-md:order-1 flex flex-col justify-center md:space-y-16 space-y-8 max-md:mt-16 min-h-full bg-gradient-to-r from-slate-900 to-slate-700 lg:px-8 px-4 py-4">
          <div>
            <h3 className="text-white text-lg">Create Your Account</h3>
            <p className="text-[13px] text-slate-300 mt-3 leading-relaxed">
              Welcome to our registration page! Get started by creating your account.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg">Simple & Secure Registration</h3>
            <p className="text-[13px] text-slate-300 mt-3 leading-relaxed">
              Our registration process is designed to be straightforward and secure. We
              prioritize your privacy and data security.
            </p>
          </div>
        </div>

        {/* Form Section */}
        <form
          className="md:col-span-2 w-full py-6 px-6 sm:px-14 max-w-lg mx-auto"
          onSubmit={handleSubmit}
        >
          <div className="mb-8">
            <h1 className="text-slate-900 text-2xl font-bold">Register Now</h1>
          </div>

          <div className="space-y-6">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-slate-900 text-sm font-medium mb-2 block"
              >
                Email Id
              </label>
              <div className="relative flex items-center">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="text-slate-900 bg-white border border-slate-300 w-full text-sm pl-4 pr-8 py-2.5 rounded-md outline-blue-500"
                  placeholder="Enter email"
                  onChange={handleChange} 
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label
                htmlFor="name"
                className="text-slate-900 text-sm font-medium mb-2 block"
              >
                Username
              </label>
              <div className="relative flex items-center">
                <input
                  id="name"
                  name="username"
                  type="text"
                  required
                  className="text-slate-900 bg-white border border-slate-300 w-full text-sm pl-4 pr-8 py-2.5 rounded-md outline-blue-500"
                  placeholder="Enter name"
                  onChange={handleChange} 
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="text-slate-900 text-sm font-medium mb-2 block"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="text-slate-900 bg-white border border-slate-300 w-full text-sm pl-4 pr-8 py-2.5 rounded-md outline-blue-500"
                  placeholder="Enter password"
                  onChange={handleChange} 
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
              />
              <label
                htmlFor="terms"
                className="ml-3 block text-sm text-slate-600"
              >
                I accept the{' '}
                <a
                  href="#"
                  className="text-blue-600 font-medium hover:underline ml-1"
                >
                  Terms and Conditions
                </a>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <button
              className="w-full py-2.5 px-4 tracking-wider text-sm rounded-md text-white bg-slate-800 hover:bg-slate-900 focus:outline-none cursor-pointer"
            >
              Submit
            </button>
          </div>

          {/* Login Link */}
          <p className="text-slate-600 text-sm mt-6 text-center">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline ml-1"
            >
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;