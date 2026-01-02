import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SingleBlog = () => {
   const{ id}=useParams()


    const navigate = useNavigate(); // Add navigate for redirects
    
    const [blog, setBlog] = useState({});
    console.log(blog)
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

     
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`https://react30.onrender.com/api/user/blog/${id}`);
            
            if (response.status === 200) {
                setBlog(response.data.data);
                setError(null);
            }
        } catch (error) {
            console.error('Error fetching blog:', err);
            setError('Failed to load blog post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id]);

    // Handle delete function
    const handleDelete = async () => {
       
            try {
                // Make API call to delete the post
                const response = await axios.delete(`https://react30.onrender.com/api/user/blog/${id}`,{
          headers:{
            
           "Authorization" :localStorage.getItem("setItem")
          }
        }
        )  
                if (response.status === 200) {
                    // Redirect to home page after successful deletion
                    navigate('/');
                }
            } catch (err) {
                console.error('Error deleting blog:', err);
                alert('Failed to delete blog post. Please try again.');
            }
        
    };

    // Format date function
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading blog post...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-red-600 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Something went wrong</h2>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <Link 
                        to="/" 
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Back to Blogs
                    </Link>
                </div>
            </div>
        );
    }

    // If blog doesn't exist
    if (!blog || Object.keys(blog).length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-gray-400 mb-4">
                        <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Blog not found</h2>
                    <p className="text-gray-600 mb-4">The blog post you're looking for doesn't exist.</p>
                    <Link 
                        to="/" 
                        className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Back to Blogs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header with Back Button and Action Buttons */}
                <div className="flex justify-between items-center mb-8">
                    {/* Back Button */}
                    <div>
                        <Link 
                            to="/" 
                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Blogs
                        </Link>
                    </div>

                    {/* Edit and Delete Buttons */}
                    <div className="flex items-center gap-3">
                        {/* Edit Button */}
                        <Link 
                            to={`/blogs/edit/${id}`} // Make sure to use the blog ID
                            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit
                        </Link>

                        {/* Delete Button */}
                        <button
                            onClick={handleDelete}
                            className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                        >
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>

                {/* Blog Header */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                    {/* Featured Image */}
                    <div className="aspect-[21/9] bg-gray-200">
                        {blog.imageUrl ? (
                            <img 
                                src={blog.imageUrl}
                                alt={blog.title} 
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://readymadeui.com/cardImg.webp"; // Fallback image
                                }}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-indigo-50 to-purple-50">
                                <span className="text-gray-400">No image available</span>
                            </div>
                        )}
                    </div>

                    <div className="p-8">
                        {/* Category & Meta Info */}
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            {blog.category && (
                                <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-medium">
                                    {blog.category}
                                </span>
                            )}
                            <div className="flex items-center text-gray-500 text-sm">
                                {blog.username && (
                                    <span className="flex items-center mr-4">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                        {blog.username}
                                    </span>
                                )}
                                {blog.createdAt && (
                                    <span className="flex items-center mr-4">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {formatDate(blog.userId.createdAt)}
                                    </span>
                                )}
                                {/* Optional: Add read time if available from backend */}
                                {blog.readTime && (
                                    <span className="flex items-center">
                                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {blog.readTime}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Title and Subtitle */}
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            {blog.title}
                        </h1>
                        
                        {blog.subtitle && (
                            <h2 className="text-xl text-gray-600 mb-6">
                                {blog.subtitle}
                            </h2>
                        )}
                    </div>
                </div>

                {/* Content Section */}
                <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                    {/* Description */}
                    <article className="prose prose-lg max-w-none">
                        {blog.description ? (
                            <div dangerouslySetInnerHTML={{ __html: blog.description }} />
                        ) : (
                            <p className="text-gray-500 italic">{blog.description}</p>
                        )}
                    </article>

                    {/* Tags - Optional: Add if available from backend */}
                    {blog.tags && blog.tags.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {blog.tags.map((tag, index) => (
                                    <span 
                                        key={index}
                                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Author Info */}
                <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                    <div className="flex items-center">
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                            {blog.authorImage ? (
                                <img 
                                    src={blog.authorImage} 
                                    alt={blog.userId.username}
                                    className="w-full h-full rounded-full object-cover"
                                />
                            ) : (
                                <span className="text-2xl font-bold text-indigo-600">
                                    {blog.username ? blog.username.charAt(0).toUpperCase() : 'U'}
                                </span>
                            )}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">
                                {blog.username || 'Unknown Author'}
                            </h3>
                            <p className="text-gray-600 mt-1">
                                {blog.email|| 'No biography available.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleBlog;