import React from 'react'
import { Link } from 'react-router-dom'
const Card =({blog}) =>
  {  

  return (
    <>
     <div>
      <div className='bg-red-300 mx-2 my-2 w-3/4'>
       <h2 className="text-xl font-bold text-slate-900 mb-3">{blog.title}</h2>
        <div className="bg-blue-400 rounded-md overflow-hidden shadow hover:shadow-lg transition">
          <div className="bg-gray-50 aspect-[23/16]">
            <img
            src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">{blog.subtitle}</h3>
            <p className="text-slate-600 text-[15px] leading-relaxed line-clamp-3">
              {blog.description}
            </p>
            <Link
              to={`/blogs/${blog._id}`}
              className="mt-6 inline-block px-3 py-1.5 rounded-md tracking-wider bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium"
            >
              Read More
            </Link>
            </div>
          </div>
        </div>
    
   </div>
  
 
  


    
    
    </>
  )
}

export default Card