import React from 'react'
import NavBar from '../../../publicAccess/navbar/NavBar'

const Layout = ({children}) => {
   
  return (
   <>
   <NavBar />

   
   { children}
   
   
   
   </>
  )
}

export default Layout