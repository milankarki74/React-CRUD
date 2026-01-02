import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <> 
      <div className='h-16 w-full top-10 '>
        <nav className="bg-sky-400 fixed w-full z-20 top-0 start-0 border-b border-default h-16">
          <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
            <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
              <img src="/logo.png" className="h-7" alt="logo" />
              <span className="hover:animate-bounce transition-all duration-300              hover:text-blue-600      self-center text-xl font-bold text-dark text-heading  hover:bg-gray-500font-semibold whitespace-nowrap">Milan K</span>
            </Link>
            
            {/* Search Bar - Now in the middle */}
            <div className="flex items-center order-2 md:order-1 flex-1 max-w-xs mx-4">
              <label htmlFor="input-group-1" className="sr-only">Search</label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg className="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="20" height="24" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                  </svg>
                </div>
                <input 
                  type="text" 
                  id="input-group-1" 
                  className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body" 
                  placeholder="Search"
                />
              </div>
              
              {/* Mobile search button */}
              <button 
                type="button" 
                data-collapse-toggle="navbar-search" 
                aria-controls="navbar-search" 
                aria-expanded="false" 
                className="md:hidden flex items-center justify-center text-body hover:text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm w-10 h-10 ml-2 focus:outline-none"
              >
                <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                </svg>
                <span className="sr-only">Search</span>
              </button>
            </div>
            
            {/* Navigation Menu - Now on the right */}
            <div className="flex items-center md:order-2">
              {/* Mobile menu button */}
              <button 
                data-collapse-toggle="navbar-search" 
                type="button" 
                className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" 
                aria-controls="navbar-search" 
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14"/>
                </svg>
              </button>
              
              {/* Desktop Navigation Menu */}
              <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-2 " id="navbar-search">
                <ul className="font-medium flex flex-col p-4  md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
                  <li>
                    <Link 
                      to="/blogs/add" 
                      className="   hover:text-blue-600       hover:animate-bounce transition-all duration-300    block py-2 px-3 text-black font-bold bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0 hover:text-black-500 hover:bg-neutral-tertiary md:hover:bg-transparent md:hover:text-fg-brand transition-colors"
                      aria-current="page"
                    >
                      Create Blog
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/register" 
                      className="   hover:text-blue-600   hover:animate-bounce transition-all duration-300    block py-2 px-3 font-bold text-heading rounded hover:text-black-500 hover:bg-neutral-tertiary md:hover:bg-transparent md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent transition-colors"
                    >
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link 
                      to="/login" 
                      className="  hover:text-blue-600      hover:animate-bounce transition-all duration-300  block py-2 px-3 font-bold text-heading rounded hover:text-black-500 hover:bg-neutral-tertiary md:hover:bg-transparent md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent transition-colors"
                    >
                     Login
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Mobile search bar (hidden on desktop) */}
            <div className="relative mt-3 md:hidden w-full order-3" id="mobile-search">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg className="w-4 h-4 text-body" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="15" height="24" fill="none" viewBox="0 0 20 20">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                </svg>
              </div>
              <input 
                type="text" 
                id="mobile-search-input" 
                className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body" 
                placeholder="Search"
              />
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}

export default NavBar